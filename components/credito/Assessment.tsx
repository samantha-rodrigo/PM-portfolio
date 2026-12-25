"use client";

// The quiz and its result. Answers live in React state only, so nothing is
// stored or sent anywhere, and switching language keeps them.
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Content } from "@/lib/credito/content";
import {
  ADVICE,
  evaluate,
  impactOf,
  optionsFor,
  parseAmount,
  questionsFor,
  usagePercent,
  type Answers,
  type Level,
  type Situation,
} from "@/lib/credito/logic";
import { INPUT, PRIMARY_BUTTON, TEXT_BUTTON } from "./styles";

const LEVEL_STYLES: Record<Level, string> = {
  good: "bg-live-green text-ink",
  watch: "bg-sun text-ink",
  urgent: "bg-ink text-sun",
  none: "bg-paper text-ink",
};

type StepProps = { content: Content; answers: Answers; onAnswer: (change: Partial<Answers>) => void };

function CardUseStep({ content, answers, onAnswer }: StepProps) {
  const { quiz } = content;
  const previous = answers.use && answers.use !== "nocard" ? answers.use : undefined;
  const [line, setLine] = useState(previous ? String(previous.line) : "");
  const [debt, setDebt] = useState(previous ? String(previous.debt) : "");
  const [showError, setShowError] = useState(false);

  const use = { line: parseAmount(line), debt: parseAmount(debt) };
  const valid = use.line > 0 && use.debt >= 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (valid) onAnswer({ use });
    else setShowError(true);
  };

  const fields = [
    { id: "credito-line", label: quiz.line, value: line, set: setLine },
    { id: "credito-debt", label: quiz.debt, value: debt, set: setDebt },
  ];

  return (
    <form onSubmit={submit} noValidate>
      {fields.map((field) => (
        <div key={field.id} className="mb-3 max-w-[420px]">
          <label htmlFor={field.id} className="mb-1 block font-semibold">
            {field.label}
          </label>
          <input
            id={field.id}
            inputMode="decimal"
            autoComplete="off"
            value={field.value}
            onChange={(e) => field.set(e.target.value)}
            className={INPUT}
          />
        </div>
      ))}
      <p role="status" className="min-h-7 font-semibold">
        {valid ? quiz.usage(usagePercent(use)!) : showError && quiz.invalid}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-5">
        <button type="submit" className={PRIMARY_BUTTON}>
          {quiz.next}
        </button>
        <button type="button" onClick={() => onAnswer({ use: "nocard" })} className={TEXT_BUTTON}>
          {quiz.noCard}
        </button>
      </div>
    </form>
  );
}

function SituationsStep({ content, answers, onAnswer }: StepProps) {
  const { quiz } = content;
  const [picked, setPicked] = useState<Situation[]>(answers.situations ?? []);
  const options = optionsFor("situations", answers) as Situation[];
  const chosen = picked.filter((s) => options.includes(s));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onAnswer({ situations: chosen });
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
              onChange={(e) => setPicked(e.target.checked ? [...chosen, option] : chosen.filter((s) => s !== option))}
              className="h-5 w-5 flex-none accent-ink"
            />
            {quiz.questions.situations.options[option]}
          </label>
        ))}
      </div>
      <button type="submit" className={`${PRIMARY_BUTTON} mt-5`}>
        {chosen.length ? quiz.next : quiz.nothing}
      </button>
    </form>
  );
}

function CopyPlanButton({ content, text }: { content: Content; text: string }) {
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
  const result = evaluate(answers);
  const numbers = { percent: result.percent ?? 0, excess: result.excess.toLocaleString(content.locale) };
  const plan = result.advice.map((id) => ({
    id,
    tag: `${text.when[ADVICE[id].when]} · ${text.impact[impactOf(id)]}`,
    title: text.advice[id].title,
    detail: text.advice[id].detail(numbers),
  }));
  const goal = answers.goal && text.goals[answers.goal];
  const copyText = [
    `${content.title}: ${text.titles[result.title]}`,
    ...plan.map((item, index) => `${index + 1}. ${item.title} (${item.tag})\n${item.detail}`),
    ...(goal ? [`${text.goalTitle}\n${goal}`] : []),
    text.disclaimer,
  ].join("\n\n");

  return (
    <>
      <div className="mt-8 grid gap-x-14 gap-y-10 lg:grid-cols-[5fr_7fr]">
        <div>
          <h3 className="mb-2 font-display text-xl font-bold">{text.factors}</h3>
          <ul>
            {result.factors.map((factor) => (
              <li
                key={factor.id}
                className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b-[1.5px] border-dashed border-ink py-3.5 font-semibold"
              >
                {factors.items[factor.id].name}
                <span className={`rounded-full border-[1.5px] border-ink px-3 py-1 text-sm ${LEVEL_STYLES[factor.level]}`}>
                  {factor.label === "percent" ? text.levels.percent(numbers.percent) : text.levels[factor.label]}
                </span>
              </li>
            ))}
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
                <p className="text-sm font-semibold text-muted-label">{item.tag}</p>
                <h4 className="font-display text-lg font-bold">{item.title}</h4>
                <p className="max-w-[62ch] leading-[1.6] text-olive">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="mt-9 max-w-[70ch] text-sm leading-[1.6] text-olive">{text.disclaimer}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <CopyPlanButton key={copyText} content={content} text={copyText} />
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

  const onAnswer = (change: Partial<Answers>) => {
    const next = { ...answers, ...change };
    setAnswers(next);
    if (step + 1 < questionsFor(next).length) goTo(step + 1);
    else goTo(step, true);
  };

  const heading =
    "text-balance font-display font-bold leading-[1.08] tracking-[-0.03em] outline-none " +
    (done ? "text-[clamp(30px,4vw,44px)]" : "mb-3 mt-5 text-[clamp(26px,3vw,34px)]");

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
        {done ? result.titles[evaluate(answers).title] : question.text}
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
          {question.help && <p className="mb-4 text-olive">{question.help}</p>}
          {id === "use" ? (
            <CardUseStep content={content} answers={answers} onAnswer={onAnswer} />
          ) : id === "situations" ? (
            <SituationsStep content={content} answers={answers} onAnswer={onAnswer} />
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
                  {(question.options as Record<string, string>)[option]}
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
