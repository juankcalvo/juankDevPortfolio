/** Simplified version of the ContaOS rule: a model reads, deterministic code decides. */
export interface Amounts {
  subtotal: number;
  tax: number;
  total: number;
}

export interface Invoice {
  number: string;
  printed: Amounts;
}

export type CheckId = "printed" | "sum" | "unique";
export interface CheckResult {
  id: CheckId;
  state: "pass" | "fail" | "skipped";
}

export function checkInvoice(invoice: Invoice, read: Amounts, book: readonly string[]) {
  const printed = Object.values(invoice.printed);
  const tests: [CheckId, boolean][] = [
    ["printed", Object.values(read).every((amount) => printed.includes(amount))],
    ["sum", read.subtotal + read.tax === read.total],
    ["unique", !book.includes(invoice.number)],
  ];
  const firstFailure = tests.findIndex(([, ok]) => !ok);
  const checks: CheckResult[] = tests.map(([id, ok], i) => ({
    id,
    state: firstFailure !== -1 && i > firstFailure ? "skipped" : ok ? "pass" : "fail",
  }));
  return { checks, failed: firstFailure === -1 ? null : tests[firstFailure][0] };
}

export type ScenarioId = "clean" | "corrected" | "wrong" | "twice";

const good: Amounts = { subtotal: 48000, tax: 6240, total: 54240 };
const misprinted: Amounts = { ...good, total: 54420 };

export const scenarios: Record<ScenarioId, { invoice: Invoice; read: Amounts; book: string[] }> = {
  clean: { invoice: { number: "A-104", printed: good }, read: good, book: [] },
  corrected: { invoice: { number: "A-105", printed: misprinted }, read: good, book: ["A-104"] },
  wrong: { invoice: { number: "A-105", printed: misprinted }, read: misprinted, book: ["A-104"] },
  twice: { invoice: { number: "A-104", printed: good }, read: good, book: ["A-104"] },
};

export const scenarioOrder: ScenarioId[] = ["clean", "corrected", "wrong", "twice"];
