"use client";

// The estimate, a simulator to try each step, and where the points come from.
import { useState } from "react";
import type { Content } from "@/lib/credito/content";
import {
  ADVICE,
  bandOf,
  evaluate,
  FACTORS,
  questionsFor,
  SCALE_MAX,
  simulate,
  type AdviceId,
  type Answers,
  type QuestionId,
} from "@/lib/credito/logic";
import Climb from "./Climb";
import { useTween } from "./useTween";
import styles from "./credito.module.css";

function Share({ content, text }: { content: Content; text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const { result } = content;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      <a className={styles.primary} href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">
        {result.whatsapp}
      </a>
      <button type="button" onClick={copy} className={styles.secondary}>
        {result.copy}
      </button>
      <p role="status">{status === "copied" ? result.copied : status === "failed" ? result.copyFailed : ""}</p>
    </>
  );
}

export default function Result({
  content,
  answers,
  onEdit,
  onReports,
  onRestart,
  headingRef,
}: {
  content: Content;
  answers: Answers;
  onEdit: (id: QuestionId) => void;
  onReports: () => void;
  onRestart: () => void;
  headingRef: React.Ref<HTMLHeadingElement>;
}) {
  const { result: text, factors, quiz } = content;
  const now = evaluate(answers);
  const [tried, setTried] = useState<readonly AdviceId[]>([]);
  const shown = simulate(answers, tried);
  const moving = useTween(shown.score);
  const score = Math.round(moving);
  const added = shown.score - now.score;
  const bandNames = Object.fromEntries(Object.entries(text.bands).map(([id, band]) => [id, band.name])) as Record<
    keyof typeof text.bands,
    string
  >;

  const steps = now.steps.map((step) => ({ ...step, ...text.advice[step.id], when: text.when[ADVICE[step.id].when] }));
  const simulated = steps.filter((step) => step.gain >= 5);
  const habits = steps.filter((step) => step.gain < 5);
  const goal = answers.goal && text.goals[answers.goal];
  const copyText = [
    `${text.copyScore(now.score, now.low, now.high)}. ${bandNames[now.band]}.`,
    ...steps.map((step, index) => `${index + 1}. ${step.title} (${step.gain >= 5 ? `${step.when}, ${text.gain(step.gain)}` : step.when})\n${step.detail}`),
    ...(goal ? [`${text.goalTitle}\n${goal}`] : []),
    text.disclaimer,
  ].join("\n\n");

  const answerText = (id: QuestionId) => {
    const labels = quiz.questions[id].options as Record<string, string>;
    const value = answers[id];
    if (Array.isArray(value)) return value.map((option) => labels[option]).join(", ") || text.none;
    return labels[value as string];
  };

  return (
    <section aria-label={text.label}>
      <div className={styles.summit}>
        <div className={styles.verdict}>
          <h2 ref={headingRef} tabIndex={-1}>
            {text.title}
          </h2>
          <p className={styles.score}>
            <span aria-hidden="true">{score}</span>
            <span className="sr-only">{shown.score}</span> <small>{text.scale}</small>
          </p>
          <p className={styles.band}>{bandNames[bandOf(shown.score)]}</p>
          <p className={styles.range}>{text.range(shown.low, shown.high)}</p>
        </div>
        <Climb
          score={moving}
          low={shown.low}
          high={shown.high}
          today={added > 0 ? { score: now.score, label: text.today } : undefined}
          names={bandNames}
        />
      </div>

      <div className={styles.meaning}>
        <p>{answers.time === "none" ? text.thinFile : text.bands[now.band].meaning}</p>
        <p>{text.disclaimer}</p>
      </div>

      <div className={styles.columns}>
        <div>
          <h3 className={styles.title}>{text.plan}</h3>
          {simulated.length > 0 && (
            <>
              <p>{text.simulatorHelp}</p>
              <p role="status" className={styles.live}>
                <span>{added > 0 ? text.withChanges : text.today}</span>
                <strong>{shown.score}</strong>
                {added > 0 && <em>{text.added(added)}</em>}
              </p>
              <ul className={styles.switches}>
                {simulated.map((step) => (
                  <li key={step.id}>
                    <label>
                      <input
                        type="checkbox"
                        role="switch"
                        checked={tried.includes(step.id)}
                        onChange={(e) => setTried(e.target.checked ? [...tried, step.id] : tried.filter((id) => id !== step.id))}
                      />
                      <span>
                        <strong>{step.title}</strong>
                        <small>
                          <b>{text.gain(step.gain)}</b> · {step.when}
                        </small>
                      </span>
                    </label>
                    <p>{step.detail}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          {habits.length > 0 && (
            <>
              {simulated.length > 0 && <h4 className={styles.subtitle}>{text.habits}</h4>}
              <ul className={styles.habits}>
                {habits.map((step) => (
                  <li key={step.id}>
                    <details open={ADVICE[step.id].urgent || simulated.length === 0}>
                      <summary>
                        <span>{step.title}</span>
                        <small>{step.when}</small>
                      </summary>
                      <p>{step.detail}</p>
                    </details>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div>
          <h3 className={styles.title}>{text.factors}</h3>
          <p>{text.factorsHelp}</p>
          <ul className={styles.bars}>
            {FACTORS.map(({ id, weight }) => {
              const max = Math.round((weight / 100) * SCALE_MAX);
              const share = shown.factors[id];
              return (
                <li key={id}>
                  <p>
                    <span>{factors.items[id].name}</span>
                    <strong>{text.points(Math.round(share * max), max)}</strong>
                  </p>
                  {/* The track is as long as the factor's weight. */}
                  <div aria-hidden="true" style={{ width: `${(weight / 35) * 100}%` }}>
                    <span style={{ width: `${share * 100}%` }} data-level={share >= 0.75 ? "high" : share >= 0.45 ? "mid" : "low"} />
                  </div>
                </li>
              );
            })}
          </ul>
          {goal && (
            <div className={styles.goal}>
              <h3>{text.goalTitle}</h3>
              <p>{goal}</p>
            </div>
          )}
        </div>
      </div>

      <div className={styles.compare}>
        <div>
          <h3 className={styles.title}>{text.compare.title}</h3>
          <p>{text.compare.text}</p>
        </div>
        <button type="button" onClick={onReports} className={styles.dark}>
          {text.compare.cta}
        </button>
      </div>

      <div className={styles.review}>
        <h3 className={styles.title}>{text.answers}</h3>
        <p>{text.answersHelp}</p>
        <ul>
          {questionsFor(answers).map((id) => (
            <li key={id}>
              <button type="button" onClick={() => onEdit(id)}>
                <span>{quiz.questions[id].text}</span>
                <strong>{answerText(id)}</strong>
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <Share key={copyText} content={content} text={copyText} />
          <button type="button" onClick={onRestart} className={styles.textButton}>
            {text.restart}
          </button>
        </div>
      </div>
    </section>
  );
}
