"use client";

// Payoff calculator: how long a balance takes to clear with a fixed monthly
// payment, and what a one-off payment (such as a gratificación) changes.
import { useState } from "react";
import type { Content } from "@/lib/credito/content";
import { parseAmount, payoff } from "@/lib/credito/logic";
import styles from "./credito.module.css";

const EXAMPLE = { debt: "3000", rate: "80", payment: "250", extra: "800" };
// Sliders cover common amounts; larger ones can still be typed.
const SLIDERS = {
  debt: { max: 20000, step: 100 },
  rate: { max: 120, step: 1 },
  payment: { max: 2000, step: 10 },
  extra: { max: 5000, step: 50 },
};
const CHART = { width: 600, height: 240 };

function area(balances: number[], months: number, top: number) {
  const points = balances.map((b, m) => `${((m / months) * CHART.width).toFixed(1)} ${(CHART.height * (1 - b / top)).toFixed(1)}`);
  return `M0 ${CHART.height}L${points.join("L")}V${CHART.height}Z`;
}

export default function DebtCalculator({ content, headingRef }: { content: Content; headingRef: React.Ref<HTMLHeadingElement> }) {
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
  const months = Math.max(base?.months ?? 0, boosted?.months ?? 0);

  const fields: { key: keyof typeof EXAMPLE; label: string; help?: string }[] = [
    { key: "debt", label: text.debt },
    { key: "rate", label: text.rate, help: text.rateHelp },
    { key: "payment", label: text.payment },
    { key: "extra", label: text.extra },
  ];

  return (
    <div className={`${styles.block} ${styles.yellow}`}>
      <h2 ref={headingRef} tabIndex={-1} className={styles.title}>
        {text.title}
      </h2>
      <p className={styles.lead}>{text.lead}</p>
      <div className={styles.calculator}>
        <div>
          {fields.map(({ key, label, help }) => {
            const { max, step } = SLIDERS[key];
            const amount = Math.min(max, Math.max(0, parseAmount(values[key]) || 0));
            const set = (value: string) => setValues({ ...values, [key]: value });
            return (
              <div key={key} className={styles.field}>
                <label htmlFor={`calc-${key}`}>{label}</label>
                <input
                  id={`calc-${key}`}
                  aria-describedby={help && `calc-${key}-help`}
                  inputMode="decimal"
                  autoComplete="off"
                  value={values[key]}
                  onChange={(e) => set(e.target.value)}
                />
                <input
                  type="range"
                  aria-label={label}
                  min={0}
                  max={max}
                  step={step}
                  value={amount}
                  onChange={(e) => set(e.target.value)}
                  style={{ "--fill": `${(amount / max) * 100}%` } as React.CSSProperties}
                />
                {help && <small id={`calc-${key}-help`}>{help}</small>}
              </div>
            );
          })}
        </div>
        <div className={styles.outcome}>
          <div role="status">
            {!valid ? (
              <p>{text.invalid}</p>
            ) : !shown ? (
              <p>{text.never(money(Math.ceil(monthlyInterest)))}</p>
            ) : (
              <>
                <p className={styles.headline}>{text.outcome(shown.months)}</p>
                <p>{text.interest(money(shown.interest))}</p>
                {base && boosted && base.interest > boosted.interest && (
                  <p>{text.saved(base.months - boosted.months, money(base.interest - boosted.interest))}</p>
                )}
              </>
            )}
          </div>
          {shown && months > 0 && (
            <figure>
              <figcaption>{text.chart}</figcaption>
              <svg viewBox={`0 0 ${CHART.width} ${CHART.height}`} preserveAspectRatio="none" aria-hidden="true">
                {base && <path d={area(base.balances, months, debt)} fill="#8f7fc0" />}
                {boosted && <path d={area(boosted.balances, months, debt)} fill="#ffd21f" />}
              </svg>
              <p className={styles.axis} aria-hidden="true">
                <span>{`S/\u00a0${money(debt)}`}</span>
                <span>{text.months(months)}</span>
              </p>
              <ul>
                {base && <li data-line="plain">{text.plain}</li>}
                {boosted && <li data-line="boosted">{text.boosted}</li>}
              </ul>
            </figure>
          )}
          <p>
            <small>{text.note}</small>
          </p>
        </div>
      </div>
    </div>
  );
}
