import { useEffect, useState } from "react";
import rates from "../data/rates.json";

/** Checkout charges US dollars. Everything here only shows roughly what that is in another currency. */
const KEY = "ubyss-currency";
const PER = rates.per as Record<string, number>;
const names = new Intl.DisplayNames("en", { type: "currency" });

export const CURRENCIES = [["USD", "US Dollar"], ...Object.keys(PER).map((c) => [c, names.of(c) ?? c]).sort((a, b) => a[1]!.localeCompare(b[1]!))] as [string, string][];
export const RATE_DAY = new Date(`${rates.day}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Three figures are as exact as an "about" should look: ₹929, ¥1,620, €9.35. */
export function about(usd: number, code: string): string {
  const value = Number((usd * (PER[code] ?? 1)).toPrecision(3));
  const digits = Number.isInteger(value) ? 0 : undefined;
  return new Intl.NumberFormat(code === "INR" ? "en-IN" : "en-US", { style: "currency", currency: code, minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
}

/** The visitor's choice, kept in this browser. We never guess it from where they are. */
export function useCurrency(): [string, (code: string) => void] {
  const [code, setCode] = useState("USD");
  useEffect(() => { try { const saved = localStorage.getItem(KEY); if (saved && PER[saved]) setCode(saved); } catch { /* storage is off */ } }, []);
  return [code, (next) => { setCode(next); try { localStorage.setItem(KEY, next); } catch { /* storage is off */ } }];
}
