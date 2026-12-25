"use client";

// Payoff calculator: how long a balance takes to clear with a fixed monthly
// payment, and what a one-off payment (such as a gratificación) changes.
import { useState } from "react";
import type { Content } from "@/lib/credito/content";
import { parseAmount, payoff } from "@/lib/credito/logic";
import { INPUT } from "./styles";

const EXAMPLE = { debt: "3000", rate: "80", payment: "250", extra: "800" };

export default function DebtCalculator({ content }: { content: Content }) {
  const text = content.calculator;
  const [values, setValues] = useState(EXAMPLE);

  const money = (amount: number) => Math.round(amount).toLocaleString(content.locale);
  const debt = parseAmount(values.debt);
  const rate = parseAmount(values.rate);
  const payment = parseAmount(values.payment);
  const extra = values.extra.trim() === "" ? 0 : parseAmount(values.extra);
  const valid = debt > 0 && rate >= 0 && rate <= 1000 && payment > 0 && extra >= 0;

  const base = valid ? payoff(debt, rate, payment) : null;
  const boosted = valid && extra > 0 ? payoff(debt, rate, payment, extra) : null;
  const shown = boosted ?? base;
  const monthlyInterest = valid ? Math.max(0, debt - extra) * (Math.pow(1 + rate / 100, 1 / 12) - 1) : 0;

  const fields: { key: keyof typeof EXAMPLE; label: string; help?: string }[] = [
    { key: "debt", label: text.debt },
    { key: "rate", label: text.rate, help: text.rateHelp },
    { key: "payment", label: text.payment },
    { key: "extra", label: text.extra },
  ];

  return (
    <div className="mt-10 grid gap-x-14 gap-y-8 lg:grid-cols-2">
      <div className="grid content-start gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.key} className="flex flex-col">
            <label htmlFor={`calc-${field.key}`} className="mb-1 font-semibold leading-snug">
              {field.label}
            </label>
            {field.help && (
              <p id={`calc-${field.key}-help`} className="mb-1 text-sm text-olive">
                {field.help}
              </p>
            )}
            <input
              id={`calc-${field.key}`}
              aria-describedby={field.help && `calc-${field.key}-help`}
              inputMode="decimal"
              autoComplete="off"
              value={values[field.key]}
              onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
              className={`${INPUT} mt-auto`}
            />
          </div>
        ))}
      </div>
      <div role="status" className="rounded-[24px] border-2 border-ink bg-ink p-7 text-cream sm:p-9">
        {!valid ? (
          <p className="text-lg font-semibold">{text.invalid}</p>
        ) : !shown ? (
          <p className="text-lg font-semibold">{text.never(money(Math.ceil(monthlyInterest)))}</p>
        ) : (
          <>
            <p className="font-display text-[clamp(32px,4vw,46px)] font-bold leading-none tracking-[-0.03em] text-sun">
              {text.outcome(shown.months)}
            </p>
            <p className="mt-4 text-lg font-semibold">{text.interest(money(shown.interest))}</p>
            {base && boosted && base.interest > boosted.interest && (
              <p className="mt-2 text-lg leading-[1.5]">
                {text.saved(base.months - boosted.months, money(base.interest - boosted.interest))}
              </p>
            )}
          </>
        )}
        <p className="mt-6 text-sm text-light-muted">{text.note}</p>
      </div>
    </div>
  );
}
