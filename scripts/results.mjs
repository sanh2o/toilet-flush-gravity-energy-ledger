import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { flushAnnual } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.systems.map(s=>({ ...s, ...flushAnnual(s.litres, 4, 5, 0.85) }));
const leg = rows[4], dual = rows[1];
fs.writeFileSync(path.join(root, 'results/results.csv'), ['system,litres,annual_m3,annual_kwh', ...rows.map(r=>`${r.id},${r.litres},${r.m3.toFixed(1)},${r.kwh.toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Toilet Flush Gravity Energy Ledger', '',
  `A 4-person household with a **legacy 13 L cistern** flushes **${leg.m3.toFixed(1)} m³/year** (**${leg.kwh.toFixed(1)} kWh/yr** of municipal supply + sewage treatment). Switching to a **4.0 L dual-flush** saves **${(leg.m3-dual.m3).toFixed(1)} m³** and **${(leg.kwh-dual.kwh).toFixed(1)} kWh/year** — and **${((leg.m3-dual.m3)*3.5).toFixed(0)} kWh/yr** in desalinated coastal cities.`, '',
  '## What This Calculation Cannot Say',
  '- Ultra-low flushes in shallow legacy sewer pipes can reduce scouring velocity and trigger fatberg clogs.',
  '- Vacuum toilets require electricity at the suction station and are cost-effective mainly on ships, trains, and dense developments.', ''
].join('\n'));
console.log('Wrote toilet flush energy results');
