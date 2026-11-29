"""Fit the abstention threshold on the calibration split (D14, target risk 5%).

usage: python3 eval/calibrate.py eval/out/results.jsonl [packages/core/calibrator.json]

A case Bankai linked to a unit is "answered" at threshold t when its confidence is at least t.
Each case is re-scored as if answered (status from its own checks), so the threshold the run
used does not hide what a lower one would have said. The fitted t is the lowest one whose
answered cases satisfy (wrong + 1) / (answered + 1) <= 0.05, a conservative bound that holds
only while test inputs resemble the calibration set.
"""

import json
import sys
from datetime import date

RISK = 0.05


def answered_correct(row: dict) -> bool:
    exp, act = row["expected"], row["actual"]
    failing = sorted(c["name"] for c in act["checks"] if c["result"] == "fail")
    status = "flagged" if failing else "confirmed"
    cands = exp.get("candidates")
    return (
        status == exp["status"]
        and act["subject_tag"] == exp["subject_tag"]
        and failing == sorted(exp["failing_checks"])
        and (cands is None or sorted(act["candidates"]) == sorted(cands))
    )


def fit(rows: list[dict]) -> tuple[float | None, int, int]:
    """Lowest threshold meeting the bound, with its answered and wrong counts."""
    linked = [r for r in rows if r["actual"]["subject_tag"] is not None]
    for t in sorted({r["actual"]["confidence"] for r in linked}):
        answered = [r for r in linked if r["actual"]["confidence"] >= t]
        wrong = sum(not answered_correct(r) for r in answered)
        if (wrong + 1) / (len(answered) + 1) <= RISK:
            return t, len(answered), wrong
    return None, 0, 0


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    out = sys.argv[2] if len(sys.argv) > 2 else "packages/core/calibrator.json"
    rows = [json.loads(line) for line in open(sys.argv[1]) if line.strip()]
    cal = [r for r in rows if r.get("type") == "case" and r.get("split") == "calibration"]
    t, n, wrong = fit(cal)
    if t is None:
        sys.exit(f"no threshold meets risk {RISK} on {len(cal)} calibration cases; calibrator unchanged")
    json.dump(
        {
            "threshold": t,
            "source": f"eval/calibrate.py on {len(cal)} calibration cases ({n} answered, {wrong} wrong), {date.today()}",
        },
        open(out, "w"),
        indent=2,
    )
    print(f"threshold {t}: {n} of {len(cal)} calibration cases answered, {wrong} wrong")


if __name__ == "__main__":
    main()
