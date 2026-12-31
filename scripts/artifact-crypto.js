#!/usr/bin/env node
"use strict";

/**
 * Blueprint Earth — Streaming AES-256-GCM Artifact Encryption & Decryption CLI.
 *
 * Zero external dependencies. Uses constant ~1 MB memory via Node streams so
 * 250-400 MB mastered MP4s encrypt/decrypt safely on 1.9 GB RAM VPS, GitHub
 * Actions runners, and Windows laptops identically.
 *
 * Binary container format (*.mp4.enc):
 *   [0..7]        8-byte magic header: "BEENC01\0"
 *   [8..23]       16-byte random scrypt salt
 *   [24..35]      12-byte random AES-256-GCM IV
 *   [36..N-17]    AES-256-GCM ciphertext
 *   [N-16..N-1]   16-byte GCM authTag
 */

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { Transform } = require("node:stream");
const { pipeline } = require("node:stream/promises");

const MAGIC = Buffer.from("BEENC01\0", "ascii");
const SALT_LEN = 16;
const IV_LEN = 12;
const TAG_LEN = 16;
const HEADER_LEN = MAGIC.length + SALT_LEN + IV_LEN; // 36 bytes
const SCRYPT_OPTS = { N: 16384, r: 8, p: 1 };

function loadDotEnvInto(envObj, rootDir) {
  const envPath = path.join(rootDir || process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return envObj;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!envObj[key]) envObj[key] = val;
  }
  return envObj;
}

function resolvePassphrase(explicitPass, rootDir) {
  if (explicitPass && explicitPass.length >= 12) return explicitPass;
  const envCopy = { ...process.env };
  loadDotEnvInto(envCopy, rootDir);
  const pass = (envCopy.ARTIFACT_PASSPHRASE || "").trim();
  if (!pass || pass.length < 12) {
    throw new Error("ARTIFACT_PASSPHRASE is missing or too short (min 12 chars). Set env var or .env.");
  }
  return pass;
}

function deriveKey(passphrase, salt) {
  return crypto.scryptSync(passphrase, salt, 32, SCRYPT_OPTS);
}

async function sha256File(filePath) {
  const hash = crypto.createHash("sha256");
  const rs = fs.createReadStream(filePath);
  for await (const chunk of rs) {
    hash.update(chunk);
  }
  return hash.digest("hex");
}

async function encryptFile(inputPath, outputPath, passphrase) {
  const pass = resolvePassphrase(passphrase);
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Input file not found: ${inputPath}`);
  }
  const stat = fs.statSync(inputPath);
  const salt = crypto.randomBytes(SALT_LEN);
  const iv = crypto.randomBytes(IV_LEN);
  const key = deriveKey(pass, salt);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);

  fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
  const partPath = `${outputPath}.part`;
  const plainHash = crypto.createHash("sha256");
  const encHash = crypto.createHash("sha256");

  const header = Buffer.concat([MAGIC, salt, iv]);
  encHash.update(header);

  const plainHasher = new Transform({
    transform(chunk, _enc, cb) {
      plainHash.update(chunk);
      cb(null, chunk);
    },
  });
  const encHasher = new Transform({
    transform(chunk, _enc, cb) {
      encHash.update(chunk);
      cb(null, chunk);
    },
  });

  const ws = fs.createWriteStream(partPath);
  try {
    await new Promise((resolve, reject) => {
      ws.write(header, (err) => (err ? reject(err) : resolve()));
    });
    await pipeline(fs.createReadStream(inputPath), plainHasher, cipher, encHasher, ws, { end: false });
    const authTag = cipher.getAuthTag();
    encHash.update(authTag);
    await new Promise((resolve, reject) => {
      ws.end(authTag, (err) => (err ? reject(err) : resolve()));
    });
    fs.renameSync(partPath, outputPath);
  } catch (err) {
    ws.destroy();
    fs.rmSync(partPath, { force: true });
    throw err;
  }

  const outStat = fs.statSync(outputPath);
  return {
    cipher: "AES-256-GCM",
    plainBytes: stat.size,
    encryptedBytes: outStat.size,
    plainSha256: plainHash.digest("hex"),
    encryptedSha256: encHash.digest("hex"),
  };
}

async function decryptFile(inputPath, outputPath, passphrase, options = {}) {
  const pass = resolvePassphrase(passphrase);
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Encrypted file not found: ${inputPath}`);
  }
  const stat = fs.statSync(inputPath);
  if (stat.size < HEADER_LEN + TAG_LEN) {
    throw new Error(`Encrypted container too small (${stat.size} bytes): ${inputPath}`);
  }

  const fd = fs.openSync(inputPath, "r");
  const header = Buffer.alloc(HEADER_LEN);
  const authTag = Buffer.alloc(TAG_LEN);
  try {
    fs.readSync(fd, header, 0, HEADER_LEN, 0);
    fs.readSync(fd, authTag, 0, TAG_LEN, stat.size - TAG_LEN);
  } finally {
    fs.closeSync(fd);
  }

  const magic = header.subarray(0, MAGIC.length);
  if (!magic.equals(MAGIC)) {
    throw new Error(`Invalid encrypted container magic header in ${inputPath}`);
  }
  const salt = header.subarray(MAGIC.length, MAGIC.length + SALT_LEN);
  const iv = header.subarray(MAGIC.length + SALT_LEN, HEADER_LEN);
  const key = deriveKey(pass, salt);
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(authTag);

  fs.mkdirSync(path.dirname(path.resolve(outputPath)), { recursive: true });
  const partPath = `${outputPath}.part`;
  const plainHash = crypto.createHash("sha256");
  const plainHasher = new Transform({
    transform(chunk, _enc, cb) {
      plainHash.update(chunk);
      cb(null, chunk);
    },
  });

  const cipherEnd = stat.size - TAG_LEN - 1;
  try {
    if (cipherEnd < HEADER_LEN) {
      // Empty plaintext payload
      const emptyOut = decipher.final();
      plainHash.update(emptyOut);
      fs.writeFileSync(partPath, emptyOut);
    } else {
      await pipeline(
        fs.createReadStream(inputPath, { start: HEADER_LEN, end: cipherEnd }),
        decipher,
        plainHasher,
        fs.createWriteStream(partPath),
      );
    }

    const digest = plainHash.digest("hex");
    if (options.expectedSha256 && digest.toLowerCase() !== options.expectedSha256.toLowerCase()) {
      throw new Error(`SHA-256 mismatch after decrypt: expected ${options.expectedSha256}, got ${digest}`);
    }
    fs.renameSync(partPath, outputPath);
    const outStat = fs.statSync(outputPath);
    return {
      plainBytes: outStat.size,
      plainSha256: digest,
    };
  } catch (err) {
    fs.rmSync(partPath, { force: true });
    throw err;
  }
}

function parseArgs(argv) {
  const cmd = argv[2];
  const flags = {};
  for (let i = 3; i < argv.length; i += 1) {
    const tok = argv[i];
    if (tok.startsWith("--")) {
      const key = tok.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i += 1;
      }
    }
  }
  return { cmd, flags };
}

async function main() {
  const { cmd, flags } = parseArgs(process.argv);
  if (cmd === "encrypt") {
    if (!flags.in || !flags.out) {
      throw new Error("Usage: node scripts/artifact-crypto.js encrypt --in <file> --out <file.enc>");
    }
    const res = await encryptFile(flags.in, flags.out);
    console.log(JSON.stringify(res));
    return;
  }
  if (cmd === "decrypt") {
    if (!flags.in || !flags.out) {
      throw new Error("Usage: node scripts/artifact-crypto.js decrypt --in <file.enc> --out <file> [--expected-sha256 <hex>]");
    }
    const res = await decryptFile(flags.in, flags.out, undefined, {
      expectedSha256: flags["expected-sha256"],
    });
    console.log(JSON.stringify(res));
    return;
  }
  if (cmd === "sha256") {
    if (!flags.in) throw new Error("Usage: node scripts/artifact-crypto.js sha256 --in <file>");
    console.log(await sha256File(flags.in));
    return;
  }
  throw new Error("Usage: node scripts/artifact-crypto.js <encrypt|decrypt|sha256> --in <path> [--out <path>]");
}

if (require.main === module) {
  main().catch((err) => {
    console.error(`[artifact-crypto] ERROR: ${err.message}`);
    process.exit(1);
  });
}

module.exports = {
  MAGIC,
  HEADER_LEN,
  TAG_LEN,
  loadDotEnvInto,
  resolvePassphrase,
  sha256File,
  encryptFile,
  decryptFile,
};
