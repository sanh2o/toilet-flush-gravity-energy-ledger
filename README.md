# Toilet Flush Gravity Energy Ledger

**Question:** How much electricity does a city spend pumping drinking-grade water just to flush toilets?

> Hydraulic pumping head (E = ρgQH/η) across 1.6 L vacuum, 4.5 L dual-flush, 6 L standard, and 13 L legacy cisterns.

Part of the open-calculation Tier 3 series (`#310`, `Everyday physics & domestic math`). Parent scaffold: `HydroAuditSeries`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/toilet-flush-gravity-energy-ledger/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Assumes potable municipal supply rather than greywater or rainwater flushing loops.
- Very low flush volumes in flat legacy sewers require periodic line maintenance.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
