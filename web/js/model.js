export function flushAnnual(litresPerFlush = 6, people = 4, flushesPerDay = 5, kwhPerM3 = 0.85) {
  const m3 = (litresPerFlush * people * flushesPerDay * 365) / 1000;
  return { m3, kwh: m3 * kwhPerM3 };
}
export function pumpHeadKwhPerM3(headM, eff = 0.65) {
  return (1000 * 9.80665 * headM) / (3.6e6 * eff);
}
