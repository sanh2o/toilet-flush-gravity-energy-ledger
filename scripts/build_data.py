#!/usr/bin/env python3
"""Generate web/data/study.json for toilet-flush-gravity-energy-ledger."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "toilet-flush-v1",
  "systems": [
    {
      "id": "vacuum",
      "label": "Vacuum / aircraft (1.6 L)",
      "litres": 1.6,
      "note": "Uses air pressure instead of gravity"
    },
    {
      "id": "dual_avg",
      "label": "Dual-flush avg (4.0 L)",
      "litres": 4.0,
      "note": "3 L liquid / 6 L solid blend"
    },
    {
      "id": "modern_us",
      "label": "EPA WaterSense (4.8 L)",
      "litres": 4.8,
      "note": "1.28 gpf US standard"
    },
    {
      "id": "std_6l",
      "label": "1990s standard (6.0 L)",
      "litres": 6.0,
      "note": "Still dominant globally"
    },
    {
      "id": "legacy_13l",
      "label": "Legacy pre-1992 (13.0 L)",
      "litres": 13.0,
      "note": "8× vacuum flush water"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
