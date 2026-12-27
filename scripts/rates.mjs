/** Saves the European Central Bank's latest daily rates, as units per US dollar, for "Show prices in" on the pricing page.
    Runs before every build. If the bank can't be reached the last saved rates stay, with their own date. */
import { writeFile } from "node:fs/promises";

const FILE = new URL("../src/data/rates.json", import.meta.url);
const SOURCE = "https://data-api.ecb.europa.eu/service/data/EXR/D..EUR.SP00.A?format=csvdata&detail=dataonly&lastNObservations=1";

try {
  const ask = () => fetch(SOURCE, { signal: AbortSignal.timeout(20_000) });
  const res = await ask().catch(ask).catch(ask);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const [head, ...lines] = (await res.text()).trim().split(/\r?\n/);
  const names = head.split(",");
  const [code, day, value] = ["CURRENCY", "TIME_PERIOD", "OBS_VALUE"].map((n) => names.indexOf(n));
  const rows = lines.map((l) => l.split(",")).map((c) => ({ code: c[code], day: c[day], value: Number(c[value]) })).filter((r) => r.code && r.value > 0);
  const usd = rows.find((r) => r.code === "USD");
  if (!usd) throw new Error("no dollar rate");
  // Currencies the bank stopped quoting come back with an old day, so only the dollar's day counts.
  const per = Object.fromEntries([["EUR", 1 / usd.value], ...rows.filter((r) => r.day === usd.day && r.code !== "USD").map((r) => [r.code, r.value / usd.value])]
    .sort(([a], [b]) => (a < b ? -1 : 1)).map(([c, v]) => [c, Number(v.toPrecision(6))]));
  if (Object.keys(per).length < 20) throw new Error("too few currencies");
  await writeFile(FILE, `${JSON.stringify({ day: usd.day, per }, null, 2)}\n`);
  console.log(`Rates of ${usd.day}: ${Object.keys(per).length} currencies`);
} catch (err) {
  console.warn(`Kept the saved exchange rates (${err.message})`);
}
