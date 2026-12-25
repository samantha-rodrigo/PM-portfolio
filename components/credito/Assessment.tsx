"use client";

// The quiz and its result. Answers live in React state only, so nothing is
// stored or sent anywhere, and switching language keeps them.
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/credito/content";
import {
  ADVICE,
  evaluate,
  FACTORS,
  MULTI,
  optionsFor,
  questionsFor,
  SCALE_MAX,
  type Answers,
  type MultiQuestionId,
} from "@/lib/credito/logic";
import ScoreGauge from "./ScoreGauge";
import { PRIMARY_BUTTON, TEXT_BUTTON } from "./styles";

function MultiStep({
  id,
  content,
  answers,
  onAnswer,
}: {
  id: MultiQuestionId;
  content: Content;
  answers: Answers;
  onAnswer: (change: Partial<Answers>) => void;
}) {
  const { quiz } = content;
  const [picked, setPicked] = useState<readonly string[]>(answers[id] ?? []);
  const options = optionsFor(id, answers);
  const labels: Record<string, string> = quiz.questions[id].options;
  const chosen = picked.filter((option) => options.includes(option));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onAnswer({ [id]: chosen });
      }}
    >
      <div className="grid gap-2.5 md:grid-cols-2">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 border-ink px-4 py-2.5 font-semibold leading-snug transition-colors hover:bg-cream has-checked:bg-sun"
          >
            <input
              type="checkbox"
              checked={chosen.includes(option)}
              onChange={(e) => setPicked(e.target.checked ? [...chosen, option] : chosen.filter((x) => x !== option))}
              className="h-5 w-5 flex-none accent-ink"
            />
            {labels[option]}
          </label>
        ))}
      </div>
      <button type="submit" className={`${PRIMARY_BUTTON} mt-5`}>
        {chosen.length ? quiz.next : quiz.nothing}
      </button>
    </form>
  );
}

function CopyButton({ content, text }: { content: Content; text: string }) {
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
      <button type="button" onClick={copy} className={PRIMARY_BUTTON}>
        {result.copy}
      </button>
      <p role="status" className="order-last basis-full font-semibold empty:hidden">
        {status === "copied" ? result.copied : status === "failed" ? result.copyFailed : ""}
      </p>
    </>
  );
}

function ResultView({
  content,
  answers,
  onEdit,
  onRestart,
}: {
  content: Content;
  answers: Answers;
  onEdit: () => void;
  onRestart: () => void;
}) {
  const { result: text, factors } = content;
  const { score, low, high, band, factors: shares, steps } = evaluate(answers);
  const plan = steps.map(({ id, gain }) => ({
    id,
    when: text.when[ADVICE[id].when],
    gain: gain >= 5 ? text.gain(gain) : null,
    ...text.advice[id],
  }));
  const goal = answers.goal && text.goals[answers.goal];
  const copyText = [
    `${text.copyScore(score, low, high)}. ${text.bands[band].name}.`,
    ...plan.map((item, index) => {
      const tag = [item.when, item.gain].filter(Boolean).join(", ");
      return `${index + 1}. ${item.title} (${tag})\n${item.detail}`;
    }),
    ...(goal ? [`${text.goalTitle}\n${goal}`] : []),
    text.disclaimer,
  ].join("\n\n");

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-6">
        <div className="flex-[0_1_360px]">
          <ScoreGauge score={score} low={low} high={high} />
        </div>
        <div className="flex-[1_1_300px]">
          <p className="flex flex-wrap items-baseline gap-x-3">
            <span className="text-[clamp(76px,11vw,128px)] font-bold leading-[0.9] tracking-[-0.05em]">{score}</span>
            <span className="text-xl font-semibold">{text.scale}</span>
          </p>
          <p className="mt-3 inline-block rounded-full border-2 border-ink bg-ink px-4 py-1.5 text-lg font-bold text-sun">
            {text.bands[band].name}
          </p>
          <p className="mt-4 max-w-[52ch] text-lg font-semibold leading-[1.45]">{text.range(low, high)}</p>
          <p className="mt-1 max-w-[56ch] leading-[1.6] text-olive">
            {answers.time === "none" ? text.thinFile : text.bands[band].meaning}
          </p>
        </div>
      </div>
      <p className="mt-7 max-w-[80ch] border-t-[1.5px] border-dashed border-ink pt-5 text-sm leading-[1.6] text-olive">
        {text.disclaimer}
      </p>

      <div className="mt-9 grid gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr]">
        <div>
          <h3 className="font-display text-xl font-bold">{text.factors}</h3>
          <p className="mb-4 text-olive">{text.factorsHelp}</p>
          <ul className="space-y-5">
            {FACTORS.map(({ id, weight }) => {
              const max = Math.round((weight / 100) * SCALE_MAX);
              const share = shares[id];
              return (
                <li key={id}>
                  <p className="mb-1.5 flex flex-wrap justify-between gap-x-4 font-semibold">
                    <span>{factors.items[id].name}</span>
                    <span>{text.points(Math.round(share * max), max)}</span>
                  </p>
                  <div aria-hidden="true" className="h-3.5 overflow-hidden rounded-full border-[1.5px] border-ink bg-cream">
                    <div
                      className={`h-full ${share >= 0.75 ? "bg-live-green" : share >= 0.45 ? "bg-sun" : "bg-ink"}`}
                      style={{ width: `${share * 100}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          {goal && (
            <div className="mt-8 rounded-[20px] border-2 border-ink bg-sun p-6">
              <h3 className="mb-2 font-display text-xl font-bold">{text.goalTitle}</h3>
              <p className="leading-[1.6]">{goal}</p>
            </div>
          )}
        </div>
        <div>
          <h3 className="font-display text-xl font-bold">{text.plan}</h3>
          <p className="mb-5 text-olive">{text.planHelp}</p>
          <ol className="space-y-6">
            {plan.map((item) => (
              <li key={item.id}>
                <p className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-muted-label">
                  {item.gain && (
                    <span className="rounded-full border-[1.5px] border-ink bg-live-green px-3 py-0.5 text-ink">{item.gain}</span>
                  )}
                  {item.when}
                </p>
                <h4 className="font-display text-lg font-bold">{item.title}</h4>
                <p className="max-w-[62ch] leading-[1.6] text-olive">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <CopyButton key={copyText} content={content} text={copyText} />
        <button type="button" onClick={onEdit} className={TEXT_BUTTON}>
          {text.edit}
        </button>
        <button type="button" onClick={onRestart} className={TEXT_BUTTON}>
          {text.restart}
        </button>
      </div>
    </>
  );
}

export default function Assessment({ content }: { content: Content }) {
  const { quiz, result } = content;
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Focus moves to the new heading after the visitor acts, never on load.
  const acted = useRef(false);

  useEffect(() => {
    if (!acted.current) return;
    headingRef.current?.focus({ preventScroll: true });
    sectionRef.current?.scrollIntoView({ block: "start" });
  }, [step, done]);

  const goTo = (nextStep: number, nextDone = false) => {
    acted.current = true;
    setStep(nextStep);
    setDone(nextDone);
  };

  const questions = questionsFor(answers);
  const id = questions[step];
  const question = quiz.questions[id];
  const labels: Record<string, string> = question.options;

  const onAnswer = (change: Partial<Answers>) => {
    const next = { ...answers, ...change };
    setAnswers(next);
    if (step + 1 < questionsFor(next).length) goTo(step + 1);
    else goTo(step, true);
  };

  const heading =
    "text-balance font-display font-bold leading-[1.08] tracking-[-0.03em] outline-none " +
    (done ? "text-[clamp(26px,3vw,34px)]" : "mb-3 mt-5 text-[clamp(26px,3vw,34px)]");

  return (
    <section
      ref={sectionRef}
      aria-label={done ? result.label : quiz.label}
      className="flex min-h-[440px] scroll-mt-[150px] flex-col rounded-[24px] border-2 border-ink bg-paper p-6 shadow-[6px_8px_0_#0E0E0C] sm:p-10"
    >
      {!done && (
        <>
          <p className="mb-2 text-sm font-semibold text-muted-label">{quiz.progress(step + 1, questions.length)}</p>
          <div className="h-3 overflow-hidden rounded-full border-[1.5px] border-ink bg-cream">
            <div className="h-full bg-ink" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
          </div>
        </>
      )}
      <h2 ref={headingRef} tabIndex={-1} className={heading}>
        {done ? result.title : question.text}
      </h2>
      {done ? (
        <ResultView
          content={content}
          answers={answers}
          onEdit={() => goTo(0)}
          onRestart={() => {
            setAnswers({});
            goTo(0);
          }}
        />
      ) : (
        <>
          {question.help && <p className="mb-4 max-w-[70ch] text-olive">{question.help}</p>}
          {MULTI.includes(id) ? (
            <MultiStep key={id} id={id as MultiQuestionId} content={content} answers={answers} onAnswer={onAnswer} />
          ) : (
            <div className="grid gap-2.5">
              {optionsFor(id, answers).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={answers[id] === option}
                  onClick={() => onAnswer({ [id]: option })}
                  className="min-h-12 rounded-xl border-2 border-ink px-4 py-2.5 text-left font-semibold transition-colors hover:bg-sun aria-pressed:bg-sun"
                >
                  {labels[option]}
                </button>
              ))}
            </div>
          )}
          {step > 0 && (
            <button type="button" onClick={() => goTo(step - 1)} className={`${TEXT_BUTTON} mt-auto self-start pt-4`}>
              {quiz.back}
            </button>
          )}
        </>
      )}
    </section>
  );
}
