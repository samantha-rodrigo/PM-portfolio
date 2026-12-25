// Questions, the score estimate and the payoff calculator for
// /conoce-tu-credito. No visible text lives here: rules return ids, and
// es.ts / en.ts hold the words for each id, so both languages always get the
// same result.
//
// About the estimate: Peruvian bureaus don't publish their formula. We use
//  - their public 0 to 999 scale;
//  - the only published factor weights for a major score, FICO's
//    (35 / 30 / 15 / 10 / 10);
//  - the direction of each effect found in Peruvian data: card use and past
//    delays raise default risk and larger limits lower it (BCRP, Nov 2024);
//    recent delays, more lenders and cash withdrawals raise it and longer
//    tenure lowers it (ESAN thesis on banked customers, 2019).
// The points inside each factor and the caps are our own judgment.

export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];

// Options go from least to most (or best to worst) within each question.
export const QUESTION_OPTIONS = {
  time: ["none", "m6", "m12", "y3", "y7", "more"],
  cards: ["0", "1", "2", "3", "5"],
  line: ["1k", "5k", "15k", "40k", "more"],
  use: ["zero", "p10", "p30", "p50", "p80", "max"],
  loans: ["personal", "device", "car", "home", "business"],
  lenders: ["0", "1", "2", "3", "4", "5"],
  overdue: ["no", "d8", "d30", "d60", "d120", "more"],
  lates: ["never", "d8", "d30", "d60", "more"],
  applications: ["0", "1", "2", "4"],
  bill: ["no", "unsure", "yes"],
  situations: ["payroll", "independent", "minimum", "cashOut", "lentName", "guarantor", "junta", "gota", "dollars"],
  goal: ["first", "home", "business", "debtFree"],
} as const;

export type QuestionId = keyof typeof QUESTION_OPTIONS;
export type Choice<K extends QuestionId> = (typeof QUESTION_OPTIONS)[K][number];
export type MultiQuestionId = "loans" | "situations";
export const MULTI: readonly QuestionId[] = ["loans", "situations"] satisfies MultiQuestionId[];

export type Answers = {
  [K in Exclude<QuestionId, MultiQuestionId>]?: Choice<K>;
} & { [K in MultiQuestionId]?: Choice<K>[] };

const WITHOUT_CREDIT: QuestionId[] = ["time", "applications", "bill", "situations", "goal"];

export function questionsFor(answers: Answers): QuestionId[] {
  if (answers.time === "none") return WITHOUT_CREDIT;
  const all = Object.keys(QUESTION_OPTIONS) as QuestionId[];
  return answers.cards === "0" ? all.filter((id) => id !== "line" && id !== "use") : all;
}

export function optionsFor(id: QuestionId, answers: Answers): readonly string[] {
  if (id !== "situations") return QUESTION_OPTIONS[id];
  const noCredit = answers.time === "none";
  const noCard = noCredit || answers.cards === "0";
  return QUESTION_OPTIONS.situations.filter(
    (s) => !(noCard && (s === "minimum" || s === "cashOut")) && !(noCredit && s === "dollars"),
  );
}

// Answers to skipped questions linger when someone goes back and changes an
// earlier one, so only the questions and options still on screen count.
function relevant(answers: Answers): Answers {
  const kept: Record<string, unknown> = {};
  for (const id of questionsFor(answers)) kept[id] = answers[id];
  const visible = optionsFor("situations", answers);
  return { ...kept, situations: answers.situations?.filter((s) => visible.includes(s)) };
}

export const FACTORS = [
  { id: "payments", weight: 35 },
  { id: "debt", weight: 30 },
  { id: "history", weight: 15 },
  { id: "mix", weight: 10 },
  { id: "applications", weight: 10 },
] as const;
export type FactorId = (typeof FACTORS)[number]["id"];

export const SCALE_MAX = 999;
const MIN_SCORE = 100;
const MAX_SCORE = 980;

// Reference bands. No bureau publishes official cut-offs, and the Peruvian
// guides we found disagree, so these follow the most common ones.
export const BANDS = [
  { id: "veryLow", from: 0 },
  { id: "low", from: 450 },
  { id: "fair", from: 600 },
  { id: "good", from: 700 },
  { id: "excellent", from: 800 },
] as const;
export type BandId = (typeof BANDS)[number]["id"];

export function bandOf(score: number): BandId {
  return [...BANDS].reverse().find((band) => score >= band.from)!.id;
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const LATES = { never: 1, d8: 0.85, d30: 0.6, d60: 0.35, more: 0.12 };
const OVERDUE = { no: 1, d8: 0.8, d30: 0.4, d60: 0.2, d120: 0.08, more: 0 };
const USE = { zero: 0.95, p10: 1, p30: 0.88, p50: 0.62, p80: 0.35, max: 0.1 };
const LINE = { "1k": -0.06, "5k": -0.02, "15k": 0, "40k": 0.03, more: 0.05 };
const TIME = { none: 0, m6: 0.15, m12: 0.3, y3: 0.55, y7: 0.8, more: 1 };
const LENDERS = { "0": 0.8, "1": 1, "2": 0.85, "3": 0.6, "4": 0.3, "5": 0.1 };
const APPLICATIONS = { "0": 1, "1": 0.8, "2": 0.45, "4": 0.1 };

// A serious delay outweighs everything else, so it limits the total.
const LATES_CAP = { never: MAX_SCORE, d8: MAX_SCORE, d30: 760, d60: 690, more: 580 };
const OVERDUE_CAP = { no: MAX_SCORE, d8: MAX_SCORE, d30: 620, d60: 480, d120: 350, more: 230 };

export type Estimate = {
  score: number;
  low: number;
  high: number;
  band: BandId;
  // Share of each factor's points, 0 to 1.
  factors: Record<FactorId, number>;
};

export function estimate(answers: Answers): Estimate {
  const a = relevant(answers);
  const noCredit = a.time === "none";
  const has = (s: Choice<"situations">) => a.situations?.includes(s) ?? false;

  // A clean record says less when it is only a few months long.
  let payments = noCredit ? 0.5 : Math.min(LATES[a.lates ?? "never"], OVERDUE[a.overdue ?? "no"]);
  if (a.time === "m6") payments *= 0.8;
  if (a.time === "m12") payments *= 0.9;
  if (a.bill === "yes") payments -= 0.2;

  let debt: number;
  if (noCredit) debt = 0.6;
  else if (a.cards === "0") debt = 0.7;
  else debt = USE[a.use ?? "p30"] + LINE[a.line ?? "15k"] - (has("minimum") ? 0.08 : 0);

  let mix = 0.4;
  if (!noCredit) {
    const products = (a.cards === "0" ? 0 : 1) + (a.loans?.length ?? 0);
    const variety = products === 0 ? 0.4 : products === 1 ? 0.75 : 1;
    mix = (LENDERS[a.lenders ?? "1"] + variety) / 2;
    if (a.cards === "5") mix -= 0.2;
    if (has("cashOut")) mix -= 0.25;
  }

  const factors = {
    payments: clamp(payments),
    debt: clamp(debt),
    history: TIME[a.time ?? "none"],
    mix: clamp(mix),
    applications: APPLICATIONS[a.applications ?? "0"],
  };

  const points = FACTORS.reduce((sum, { id, weight }) => sum + factors[id] * weight, 0);
  const cap = Math.min(LATES_CAP[a.lates ?? "never"], OVERDUE_CAP[a.overdue ?? "no"]);
  const score = Math.round(clamp((points / 100) * SCALE_MAX, MIN_SCORE, cap));

  // The less there is to go on, the wider the range.
  const margin = noCredit ? 100 : a.time === "m6" || a.time === "m12" ? 75 : cap < 700 ? 65 : 50;
  return {
    score,
    low: Math.max(0, score - margin),
    high: Math.min(SCALE_MAX, score + margin),
    band: bandOf(score),
    factors,
  };
}

export type Timing = "week" | "month" | "quarter";

// `priority` orders steps that move the estimate by a similar amount, and
// `urgent` steps always go first.
export const ADVICE = {
  gota: { priority: 110, when: "week", urgent: true },
  overdue: { priority: 100, when: "week", urgent: true },
  bill: { priority: 90, when: "week", urgent: false },
  usage: { priority: 80, when: "month", urgent: false },
  streak: { priority: 70, when: "week", urgent: false },
  applications: { priority: 68, when: "quarter", urgent: false },
  lentName: { priority: 66, when: "week", urgent: false },
  startSmall: { priority: 60, when: "quarter", urgent: false },
  minimum: { priority: 58, when: "month", urgent: false },
  guarantor: { priority: 52, when: "month", urgent: false },
  cashOut: { priority: 51, when: "month", urgent: false },
  fewerLenders: { priority: 50, when: "quarter", urgent: false },
  dollars: { priority: 47, when: "month", urgent: false },
  oldBills: { priority: 42, when: "month", urgent: false },
  grati: { priority: 41, when: "quarter", urgent: false },
  proveIncome: { priority: 40, when: "quarter", urgent: false },
  patience: { priority: 38, when: "quarter", urgent: false },
  junta: { priority: 30, when: "quarter", urgent: false },
  keepGoing: { priority: 10, when: "quarter", urgent: false },
} as const satisfies Record<string, { priority: number; when: Timing; urgent: boolean }>;

export type AdviceId = keyof typeof ADVICE;
export type Step = { id: AdviceId; gain: number };
export type Result = Estimate & { steps: Step[] };

export function evaluate(answers: Answers): Result {
  const now = estimate(answers);
  const a = relevant(answers);
  const has = (s: Choice<"situations">) => a.situations?.includes(s) ?? false;
  const without = (s: Choice<"situations">) => ({ ...a, situations: a.situations?.filter((x) => x !== s) });
  // Points the estimate would gain if the answers changed.
  const gain = (change: Answers) => Math.max(0, estimate({ ...a, ...change }).score - now.score);

  const steps: Step[] = [];
  const add = (id: AdviceId, applies: boolean, change?: Answers) => {
    if (applies) steps.push({ id, gain: change ? gain(change) : 0 });
  };

  const overdue = a.overdue !== undefined && a.overdue !== "no";
  const highUse = a.use === "p50" || a.use === "p80" || a.use === "max";
  // Catching up leaves the delay on record, so it moves to the past.
  const record = { no: "never", d8: "d8", d30: "d30", d60: "d60", d120: "more", more: "more" } as const;
  const order = QUESTION_OPTIONS.lates;
  const worst = order[Math.max(order.indexOf(a.lates ?? "never"), order.indexOf(record[a.overdue ?? "no"]))];

  add("gota", has("gota"));
  add("overdue", overdue, { overdue: "no", lates: worst });
  add("bill", a.bill === "yes", { bill: "no" });
  add("usage", highUse, { use: "p30" });
  add("streak", !overdue && a.lates !== undefined && a.lates !== "never");
  add("applications", a.applications === "2" || a.applications === "4", { applications: "0" });
  add("lentName", has("lentName"));
  add("startSmall", a.time === "none");
  add("minimum", has("minimum"), without("minimum"));
  add("guarantor", has("guarantor"));
  add("cashOut", has("cashOut"), without("cashOut"));
  add("fewerLenders", ["3", "4", "5"].includes(a.lenders ?? ""), { lenders: "2" });
  add("dollars", has("dollars"));
  add("oldBills", a.bill === "unsure");
  add("grati", has("payroll") && (highUse || overdue || has("minimum")));
  add("proveIncome", has("independent"));
  add("patience", a.time === "m6" || a.time === "m12");
  add("junta", has("junta"));
  add("keepGoing", a.time !== "none" && steps.length < 2);

  steps.sort(
    (x, y) =>
      Number(ADVICE[y.id].urgent) - Number(ADVICE[x.id].urgent) ||
      (ADVICE[x.id].urgent ? 0 : y.gain - x.gain) ||
      ADVICE[y.id].priority - ADVICE[x.id].priority,
  );
  return { ...now, steps };
}

export type Payoff = { months: number; interest: number };

// Months and total interest to clear a balance with a fixed monthly payment.
// `extra` is a one-off payment made today, such as a gratificación. Returns
// null when the payment doesn't cover the monthly interest.
export function payoff(debt: number, annualRate: number, payment: number, extra = 0): Payoff | null {
  const rate = Math.pow(1 + annualRate / 100, 1 / 12) - 1;
  let balance = Math.max(0, debt - extra);
  if (balance > 0 && payment <= balance * rate) return null;
  let months = 0;
  let interest = 0;
  while (balance > 0.005 && months < 1200) {
    const charge = balance * rate;
    interest += charge;
    balance = Math.max(0, balance + charge - payment);
    months++;
  }
  return balance > 0.005 ? null : { months, interest };
}

export function parseAmount(text: string): number {
  return text.trim() === "" ? NaN : Number(text.replace(/[\s,]/g, ""));
}
