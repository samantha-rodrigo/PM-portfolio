// Questions, factor levels, advice rules and the payoff calculator for
// /conoce-tu-credito. No visible text lives here: rules return ids, and
// es.ts / en.ts hold the words for each id, so both languages always get the
// same result.
//
// The advice order (each weight) is our own editorial judgment: Peruvian
// credit bureaus don't publish how much each factor counts.

export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const QUESTION_OPTIONS = {
  time: ["none", "new", "mid", "old"],
  income: ["payroll", "receipts", "cash", "student"],
  situations: ["junta", "gota", "lentName", "guarantor", "minimum", "cashOut", "dollars"],
  late: ["now", "past", "never"],
  use: [],
  load: ["low", "mid", "high"],
  lenders: ["0", "1", "2", "4"],
  bill: ["yes", "unsure", "no"],
  report: ["yes", "error", "no"],
  goal: ["first", "home", "business", "debtFree"],
} as const;

export type QuestionId = keyof typeof QUESTION_OPTIONS;
export type Situation = (typeof QUESTION_OPTIONS.situations)[number];
export type CardUse = { line: number; debt: number };

type Choice<K extends QuestionId> = (typeof QUESTION_OPTIONS)[K][number];

export type Answers = {
  time?: Choice<"time">;
  income?: Choice<"income">;
  situations?: Situation[];
  late?: Choice<"late">;
  use?: CardUse | "nocard";
  load?: Choice<"load">;
  lenders?: Choice<"lenders">;
  bill?: Choice<"bill">;
  report?: Choice<"report">;
  goal?: Choice<"goal">;
};

const NEEDS_CREDIT: QuestionId[] = ["late", "use", "load", "lenders"];
// Situations that only make sense for someone with a card or loan of their own.
const CREDIT_SITUATIONS: Situation[] = ["minimum", "cashOut", "dollars"];

export function questionsFor(answers: Answers): QuestionId[] {
  const all = Object.keys(QUESTION_OPTIONS) as QuestionId[];
  return answers.time === "none" ? all.filter((id) => !NEEDS_CREDIT.includes(id)) : all;
}

export function optionsFor(id: QuestionId, answers: Answers): readonly string[] {
  if (id === "situations" && answers.time === "none")
    return QUESTION_OPTIONS.situations.filter((s) => !CREDIT_SITUATIONS.includes(s));
  return QUESTION_OPTIONS[id];
}

export function usagePercent(use: Answers["use"]): number | null {
  if (!use || use === "nocard" || use.line <= 0) return null;
  return Math.round((use.debt / use.line) * 100);
}

export const FACTOR_IDS = ["payments", "usage", "history", "load", "outside"] as const;
export type FactorId = (typeof FACTOR_IDS)[number];
export type Level = "good" | "watch" | "urgent" | "none";
export type FactorLabel =
  | "good"
  | "overdue"
  | "recovering"
  | "noHistory"
  | "noCard"
  | "percent"
  | "starting"
  | "short"
  | "building"
  | "noDebt"
  | "heavy"
  | "watch"
  | "unpaidBill"
  | "illegalLender"
  | "toConfirm";

// weight sets the order and the impact tag; when sets the timing tag.
export const ADVICE = {
  gota: { weight: 110, when: "week" },
  overdue: { weight: 100, when: "week" },
  bill: { weight: 90, when: "week" },
  reportError: { weight: 85, when: "week" },
  noNewDebt: { weight: 80, when: "month" },
  usageHigh: { weight: 75, when: "month" },
  streak: { weight: 70, when: "week" },
  lentName: { weight: 66, when: "week" },
  startSmall: { weight: 60, when: "quarter" },
  minimum: { weight: 58, when: "month" },
  usage: { weight: 55, when: "month" },
  guarantor: { weight: 52, when: "month" },
  cashOut: { weight: 51, when: "month" },
  fewerDebts: { weight: 50, when: "quarter" },
  budget: { weight: 48, when: "month" },
  dollars: { weight: 47, when: "month" },
  checkReport: { weight: 45, when: "week" },
  oldBills: { weight: 42, when: "month" },
  grati: { weight: 41, when: "quarter" },
  proveIncome: { weight: 40, when: "quarter" },
  patience: { weight: 38, when: "quarter" },
  junta: { weight: 30, when: "quarter" },
  keepGoing: { weight: 10, when: "quarter" },
} as const;

export type AdviceId = keyof typeof ADVICE;
export type Timing = (typeof ADVICE)[AdviceId]["when"];
export type Impact = "high" | "medium" | "gradual";
export type ResultTitle = "urgent" | "starting" | "improving" | "solid";

export type Result = {
  title: ResultTitle;
  factors: { id: FactorId; level: Level; label: FactorLabel }[];
  advice: AdviceId[];
  // Numbers used inside the advice text.
  percent: number | null;
  excess: number;
};

export function impactOf(id: AdviceId): Impact {
  const { weight } = ADVICE[id];
  return weight >= 70 ? "high" : weight >= 45 ? "medium" : "gradual";
}

export function evaluate(raw: Answers): Result {
  const noCredit = raw.time === "none";
  // Answers to skipped questions linger when someone goes back and changes the
  // first one, so they are dropped for people without credit.
  const a: Answers = noCredit
    ? {
        ...raw,
        late: undefined,
        use: undefined,
        load: undefined,
        lenders: undefined,
        situations: raw.situations?.filter((s) => !CREDIT_SITUATIONS.includes(s)),
      }
    : raw;
  const has = (s: Situation) => a.situations?.includes(s) ?? false;
  const percent = usagePercent(a.use);
  const excess = a.use && a.use !== "nocard" ? Math.max(0, Math.ceil(a.use.debt - a.use.line * 0.3)) : 0;

  const payments: [Level, FactorLabel] =
    a.late === "now"
      ? ["urgent", "overdue"]
      : a.late === "past"
        ? ["watch", "recovering"]
        : a.late === "never"
          ? ["good", "good"]
          : ["none", "noHistory"];

  const usage: [Level, FactorLabel] =
    percent === null
      ? ["none", "noCard"]
      : [percent <= 30 ? "good" : percent <= 70 ? "watch" : "urgent", "percent"];

  const history: [Level, FactorLabel] =
    a.time === "old"
      ? ["good", "good"]
      : a.time === "mid"
        ? ["good", "building"]
        : a.time === "new"
          ? ["watch", "short"]
          : ["none", "starting"];

  const load: [Level, FactorLabel] =
    a.load === "high"
      ? ["urgent", "heavy"]
      : a.load === "mid" || a.lenders === "4" || has("lentName") || has("guarantor")
        ? ["watch", "watch"]
        : noCredit
          ? ["none", "noDebt"]
          : ["good", "good"];

  const outside: [Level, FactorLabel] = has("gota")
    ? ["urgent", "illegalLender"]
    : a.bill === "yes"
      ? ["urgent", "unpaidBill"]
      : a.bill === "unsure"
        ? ["watch", "toConfirm"]
        : ["good", "good"];

  const levels = { payments, usage, history, load, outside };
  const factors = FACTOR_IDS.map((id) => ({ id, level: levels[id][0], label: levels[id][1] }));

  const inDebt = percent !== null && percent > 30;
  const rules: Record<Exclude<AdviceId, "keepGoing">, boolean> = {
    gota: has("gota"),
    overdue: a.late === "now",
    bill: a.bill === "yes",
    reportError: a.report === "error",
    noNewDebt: a.load === "high",
    usageHigh: percent !== null && percent > 70,
    streak: a.late === "past",
    lentName: has("lentName"),
    startSmall: noCredit,
    minimum: has("minimum"),
    usage: percent !== null && percent > 30 && percent <= 70,
    guarantor: has("guarantor"),
    cashOut: has("cashOut"),
    fewerDebts: a.lenders === "4",
    budget: a.load === "mid",
    dollars: has("dollars"),
    checkReport: a.report === "no",
    oldBills: a.bill === "unsure",
    grati: a.income === "payroll" && (inDebt || a.load === "high" || a.load === "mid" || has("minimum")),
    proveIncome: a.income === "receipts" || a.income === "cash",
    patience: a.time === "new",
    junta: has("junta"),
  };
  const advice = (Object.keys(rules) as (keyof typeof rules)[]).filter((id) => rules[id]) as AdviceId[];
  if (advice.length < 2) advice.push("keepGoing");
  advice.sort((x, y) => ADVICE[y].weight - ADVICE[x].weight);

  const urgent = factors.some((f) => f.level === "urgent") || a.report === "error";
  const watch = factors.some((f) => f.level === "watch") || advice.some((id) => impactOf(id) === "medium");
  const title = urgent ? "urgent" : noCredit ? "starting" : watch ? "improving" : "solid";

  return { title, factors, advice, percent, excess };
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
