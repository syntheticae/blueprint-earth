"""Unit & contract tests for Blueprint Earth v12.4 Cloud Dispatch Ghost-Queue Guard & CI Speedups."""

from __future__ import annotations

import datetime
import pathlib
import sys
import unittest
from unittest import mock

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import cloud_dispatch  # noqa: E402
import pull_cloud_artifacts  # noqa: E402


class TestV124CloudDispatchAndCI(unittest.TestCase):
    def test_default_episode_comps(self) -> None:
        ch, ts = cloud_dispatch.default_episode_comps("ep23")
        self.assertEqual(ch, "Ep23Ch01,Ep23Ch02,Ep23Ch03,Ep23Ch04,Ep23Ch05,Ep23Ch06")
        self.assertEqual(ts, "Ep23Short1Vertical,Ep23Short2Vertical")

    def test_dispatch_expands_on_first_try_without_cancel(self) -> None:
        now = datetime.datetime(2026, 12, 29, 5, 0, 0, tzinfo=datetime.timezone.utc)
        api_calls: list[tuple[str, str]] = []

        def fake_gh_api(endpoint: str, *, method: str = "GET", paginate: bool = False):
            api_calls.append((method, endpoint))
            if "workflows/render-episode.yml/runs" in endpoint:
                return {
                    "workflow_runs": [
                        {"id": 999001, "head_sha": "abc1234", "created_at": "2026-12-29T05:00:02Z"}
                    ]
                }
            if endpoint.endswith("/runs/999001/jobs?per_page=30"):
                return {"jobs": [{"id": 1, "name": "prepare-matrix"}]}
            return {}

        clock = {"t": 100.0}

        def fake_clock() -> float:
            return clock["t"]

        def fake_sleep(sec: float) -> None:
            clock["t"] += sec

        with (
            mock.patch.object(cloud_dispatch, "utc_now", return_value=now),
            mock.patch.object(cloud_dispatch, "dispatch_workflow") as m_disp,
            mock.patch.object(cloud_dispatch, "_gh_api_json", side_effect=fake_gh_api),
            mock.patch.object(
                cloud_dispatch,
                "watch_run",
                return_value={"runId": 999001, "status": "completed", "conclusion": "success", "activeSec": 780.0, "jobCount": 14},
            ) as m_watch,
            mock.patch.object(cloud_dispatch, "_mark_timer_phase") as m_mark,
            mock.patch.object(cloud_dispatch, "_record_timer_span") as m_span,
        ):
            res = cloud_dispatch.dispatch_and_guard(
                episode="ep23",
                chapters="Ep23Ch01,Ep23Ch02",
                teasers="Ep23Short1Vertical",
                head_sha="abc1234",
                ghost_timeout_sec=180,
                poll_interval_sec=15,
                max_retries=2,
                watch=True,
                sleep_fn=fake_sleep,
                clock_fn=fake_clock,
            )

        self.assertEqual(res["runId"], "999001")
        self.assertEqual(res["attempts"], 1)
        self.assertEqual(res["ghostCancelledRunIds"], [])
        self.assertEqual(res["conclusion"], "success")
        self.assertEqual(res["activeSec"], 780.0)
        m_disp.assert_called_once()
        m_watch.assert_called_once_with(cloud_dispatch.DEFAULT_REPO, 999001)
        self.assertEqual([c.args for c in m_mark.call_args_list], [("ep23", "cloud_dispatch"), ("ep23", "cloud_done")])
        self.assertEqual(m_span.call_count, 1)
        self.assertEqual(m_span.call_args.args[1], "cloud_render")

    def test_ghost_queue_cancels_with_force_fallback_redispatches_and_cleans_orphans(self) -> None:
        now = datetime.datetime(2026, 12, 29, 5, 0, 0, tzinfo=datetime.timezone.utc)
        clock = {"t": 0.0}
        dispatches = {"n": 0}
        deleted_endpoints: list[str] = []
        force_cancelled: list[str] = []

        def fake_clock() -> float:
            return clock["t"]

        def fake_sleep(sec: float) -> None:
            clock["t"] += sec

        def fake_dispatch(*args, **kwargs) -> None:
            dispatches["n"] += 1

        def fake_gh_api(endpoint: str, *, method: str = "GET", paginate: bool = False):
            if "workflows/render-episode.yml/runs" in endpoint:
                runs = [{"id": 52444058020, "head_sha": "f92b90e", "created_at": "2026-12-29T05:00:01Z"}]
                if dispatches["n"] >= 2:
                    runs.insert(0, {"id": 52447173878, "head_sha": "f92b90e", "created_at": "2026-12-29T05:03:20Z"})
                return {"workflow_runs": runs}
            if endpoint.endswith("/runs/52444058020/jobs?per_page=30"):
                return {"jobs": []}
            if endpoint.endswith("/runs/52447173878/jobs?per_page=30"):
                return {"jobs": [{"id": 10, "name": "bundle"}, {"id": 11, "name": "prepare-matrix"}]}
            if endpoint.endswith("/runs/52444058020") and method == "GET":
                # Simulate stubborn queued run requiring /force-cancel
                if force_cancelled:
                    return {"id": 52444058020, "status": "completed", "conclusion": "cancelled"}
                return {"id": 52444058020, "status": "queued", "conclusion": None}
            if endpoint.endswith("/runs/52444058020/cancel") and method == "POST":
                return {}
            if endpoint.endswith("/runs/52444058020/force-cancel") and method == "POST":
                force_cancelled.append(endpoint)
                return {}
            if endpoint.endswith("/runs/52444058020/artifacts"):
                # First cleanup before watch: none yet; second sweep after watch: late orphaned artifact!
                if len(deleted_endpoints) == 0 and clock["t"] >= 200:
                    return {"artifacts": [{"id": 777, "name": "blueprint-ep22-final-16x9-52444058020", "expired": False}]}
                return {"artifacts": []}
            if method == "DELETE" and "/actions/artifacts/" in endpoint:
                deleted_endpoints.append(endpoint)
                return {}
            return {}

        def fake_watch(repo: str, run_id: int):
            clock["t"] += 50.0
            return {"runId": run_id, "status": "completed", "conclusion": "success", "activeSec": 798.0, "jobCount": 14}

        with (
            mock.patch.object(cloud_dispatch, "utc_now", return_value=now),
            mock.patch.object(cloud_dispatch, "dispatch_workflow", side_effect=fake_dispatch),
            mock.patch.object(cloud_dispatch, "_gh_api_json", side_effect=fake_gh_api),
            mock.patch.object(cloud_dispatch, "watch_run", side_effect=fake_watch),
            mock.patch.object(cloud_dispatch, "_mark_timer_phase") as m_mark,
            mock.patch.object(cloud_dispatch, "_record_timer_span") as m_span,
        ):
            res = cloud_dispatch.dispatch_and_guard(
                episode="ep22",
                chapters="Ep22Ch01,Ep22Ch02",
                teasers="Ep22Short1Vertical",
                head_sha="f92b90e",
                ghost_timeout_sec=180,
                poll_interval_sec=30,
                max_retries=2,
                watch=True,
                sleep_fn=fake_sleep,
                clock_fn=fake_clock,
            )

        self.assertEqual(res["runId"], "52447173878")
        self.assertEqual(res["attempts"], 2)
        self.assertEqual(res["ghostCancelledRunIds"], ["52444058020"])
        self.assertTrue(res["ghostCancelDetails"][0]["forceCancelUsed"])
        self.assertEqual(len(force_cancelled), 1)
        self.assertEqual(res["cleanedArtifacts"], ["blueprint-ep22-final-16x9-52444058020"])
        self.assertEqual(deleted_endpoints, ["repos/syntheticae/blueprint-earth/actions/artifacts/777"])
        # cloud_dispatch only marked ONCE so dispatchedUtc is never overwritten!
        self.assertEqual([c.args for c in m_mark.call_args_list], [("ep22", "cloud_dispatch"), ("ep22", "cloud_done")])
        span_names = [c.args[1] for c in m_span.call_args_list]
        self.assertEqual(span_names, ["cloud_queue_retry", "cloud_render"])

    def test_all_attempts_ghost_timeout_raises(self) -> None:
        now = datetime.datetime(2026, 12, 29, 5, 0, 0, tzinfo=datetime.timezone.utc)
        clock = {"t": 0.0}
        seq = {"id": 100}

        def fake_clock() -> float:
            return clock["t"]

        def fake_sleep(sec: float) -> None:
            clock["t"] += sec

        def fake_dispatch(*args, **kwargs) -> None:
            seq["id"] += 1

        def fake_gh_api(endpoint: str, *, method: str = "GET", paginate: bool = False):
            if "workflows/render-episode.yml/runs" in endpoint:
                return {"workflow_runs": [{"id": seq["id"], "head_sha": "deadbeef", "created_at": "2026-12-29T05:00:01Z"}]}
            if "/jobs" in endpoint:
                return {"jobs": []}
            if "/artifacts" in endpoint:
                return {"artifacts": []}
            if method == "POST":
                return {}
            return {"status": "completed", "conclusion": "cancelled"}

        with (
            mock.patch.object(cloud_dispatch, "utc_now", return_value=now),
            mock.patch.object(cloud_dispatch, "dispatch_workflow", side_effect=fake_dispatch),
            mock.patch.object(cloud_dispatch, "_gh_api_json", side_effect=fake_gh_api),
            mock.patch.object(cloud_dispatch, "_mark_timer_phase"),
            mock.patch.object(cloud_dispatch, "_record_timer_span"),
        ):
            with self.assertRaises(RuntimeError) as ctx:
                cloud_dispatch.dispatch_and_guard(
                    episode="ep23",
                    chapters="Ep23Ch01",
                    teasers="",
                    head_sha="deadbeef",
                    ghost_timeout_sec=60,
                    poll_interval_sec=30,
                    max_retries=1,
                    watch=False,
                    sleep_fn=fake_sleep,
                    clock_fn=fake_clock,
                )
        self.assertIn("ghost-queued", str(ctx.exception))

    def test_render_episode_workflow_v124_yaml_and_speedups(self) -> None:
        wf_path = ROOT / ".github" / "workflows" / "render-episode.yml"
        raw = wf_path.read_text(encoding="utf-8")
        doc = yaml.safe_load(raw)

        # Concurrency cancels superseded runs of the same episode
        self.assertEqual(doc["concurrency"]["group"], "render-${{ inputs.episode }}")
        self.assertTrue(doc["concurrency"]["cancel-in-progress"])

        jobs = doc["jobs"]
        # Parallel typecheck job moved out of serial bundle and gated into master-16x9
        self.assertIn("typecheck", jobs)
        self.assertIn("typecheck", jobs["master-16x9"]["needs"])
        bundle_runs = "\n".join(str(s.get("run", "")) for s in jobs["bundle"]["steps"])
        self.assertNotIn("tsc --noEmit", bundle_runs)
        self.assertIn("--no-audit --no-fund --prefer-offline", bundle_runs)

        # Chromium libs step must guard with dpkg -s and --no-upgrade --no-install-recommends
        rm_runs = "\n".join(str(s.get("run", "")) for s in jobs["render-matrix"]["steps"])
        self.assertIn("dpkg -s", rm_runs)
        self.assertIn("--no-upgrade --no-install-recommends", rm_runs)
        self.assertIn("--no-audit --no-fund --prefer-offline", rm_runs)

        # Both mastering jobs cache static GPL FFmpeg verifying all 5 required filters + timeout-guarded apt fallback
        for mjob in ("master-16x9", "master-teasers"):
            steps = jobs[mjob]["steps"]
            joined = "\n".join(str(s.get("run", "")) for s in steps)
            cache_steps = [s for s in steps if str(s.get("uses", "")).startswith("actions/cache@v6")]
            self.assertTrue(cache_steps, f"{mjob} must cache static GPL FFmpeg via actions/cache@v6")
            for token in ("bpe-ffmpeg-static", "acrossfade", "alimiter", "ebur128", "tile", "loudnorm", "Acquire::http::Timeout=15", "--no-install-recommends"):
                self.assertIn(token, joined, f"{mjob} missing FFmpeg guard token: {token}")

    def test_pull_cloud_artifacts_caches_gh_token_and_paginates(self) -> None:
        pull_cloud_artifacts._GH_TOKEN_CACHE = None
        with mock.patch.object(pull_cloud_artifacts.subprocess, "check_output", return_value="tok_123\n") as m_co:
            self.assertEqual(pull_cloud_artifacts._get_gh_token(), "tok_123")
            self.assertEqual(pull_cloud_artifacts._get_gh_token(), "tok_123")
            m_co.assert_called_once()
        pull_cloud_artifacts._GH_TOKEN_CACHE = None

        multi_page = '{"artifacts":[{"id":1,"name":"a"}]}\n{"artifacts":[{"id":2,"name":"b"}]}\n'
        with mock.patch.object(pull_cloud_artifacts.subprocess, "check_output", return_value=multi_page) as m_list:
            arts = pull_cloud_artifacts._list_run_artifacts("555")
            self.assertEqual([a["id"] for a in arts], [1, 2])
            self.assertIn("--paginate", m_list.call_args.args[0])


if __name__ == "__main__":
    unittest.main()
