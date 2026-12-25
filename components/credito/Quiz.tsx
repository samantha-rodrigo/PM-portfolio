"use client";

// One question at a time. Choices move on with a tap; sliders and lists where
// several answers fit wait for the Continue button.
import { useState } from "react";
import type { Content } from "@/lib/credito/content";
import {
  FACTORS,
  MULTI,
  optionsFor,
  QUESTION_FACTOR,
  questionsFor,
  type Answers,
  type MultiQuestionId,
  type QuestionId,
} from "@/lib/credito/logic";
import Icon, { isIcon } from "./Icon";
import styles from "./credito.module.css";

type ControlProps = {
  options: readonly string[];
  labels: Record<string, string>;
  onAnswer: (value: string) => void;
  value?: string;
};

function Choices({ options, labels, value, onAnswer }: ControlProps) {
  const pictures = options.every(isIcon);
  return (
    <div className={pictures ? styles.pictures : styles.choices}>
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={value === option} onClick={() => onAnswer(option)}>
          {isIcon(option) && <Icon name={option} />}
          <span>{labels[option]}</span>
        </button>
      ))}
    </div>
  );
}

function Numbers({ options, value, onAnswer, short }: Omit<ControlProps, "labels"> & { short: Record<string, string> }) {
  return (
    <div className={styles.numbers}>
      {options.map((option) => {
        const [number, ...rest] = short[option].split(" ");
        return (
          <button key={option} type="button" aria-pressed={value === option} onClick={() => onAnswer(option)}>
            <strong>{number}</strong>{" "}
            {rest.length > 0 && <span>{rest.join(" ")}</span>}
          </button>
        );
      })}
    </div>
  );
}

const COINS = [1, 2, 4, 6, 8];
const FILLS = [0, 8, 28, 48, 78, 97];

// How large the card limit is, or how much of it is in use.
function Picture({ id, index }: { id: "line" | "use"; index: number }) {
  if (id === "use") {
    return (
      <div aria-hidden="true" className={styles.bigCard}>
        <span className={styles.fill} style={{ height: `${FILLS[index]}%` }} />
        <span className={styles.chip} />
        <span className={styles.digits}>•••• 0999</span>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className={styles.coins}>
      {COINS.map((count, stack) => (
        <span key={count} className={stack <= index ? styles.stackOn : undefined}>
          {Array.from({ length: count }, (_, coin) => (
            <i key={coin} />
          ))}
        </span>
      ))}
    </div>
  );
}

function Slider({ id, options, labels, value, onAnswer, content }: ControlProps & { id: "line" | "use"; content: Content }) {
  const { quiz } = content;
  const saved = value === undefined ? -1 : options.indexOf(value);
  const [index, setIndex] = useState(Math.max(0, saved));
  // Nothing counts as chosen until the visitor touches the control.
  const [touched, setTouched] = useState(saved >= 0);
  const move = (next: number) => {
    setIndex(Math.min(options.length - 1, Math.max(0, next)));
    setTouched(true);
  };
  const label = touched ? labels[options[index]] : quiz.slide;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (touched) onAnswer(options[index]);
      }}
    >
      <Picture id={id} index={index} />
      <output className={styles.readout}>{label}</output>
      <div className={styles.slider}>
        <button type="button" aria-label={quiz.less} onClick={() => move(index - 1)} disabled={touched && index === 0}>
          −
        </button>
        <input
          type="range"
          min={0}
          max={options.length - 1}
          value={index}
          aria-label={quiz.questions[id].text}
          aria-valuetext={label}
          onChange={(e) => move(Number(e.target.value))}
          onPointerUp={() => setTouched(true)}
          onKeyDown={(e) => e.key.startsWith("Arrow") && setTouched(true)}
          style={{ "--fill": `${(index / (options.length - 1)) * 100}%` } as React.CSSProperties}
        />
        <button type="button" aria-label={quiz.more} onClick={() => move(index + 1)} disabled={index === options.length - 1}>
          +
        </button>
      </div>
      <button type="submit" className={styles.primary} disabled={!touched}>
        {quiz.next}
      </button>
    </form>
  );
}

function Several({
  options,
  labels,
  value,
  onAnswer,
  content,
}: Omit<ControlProps, "value" | "onAnswer"> & { value: readonly string[]; onAnswer: (value: string[]) => void; content: Content }) {
  const [picked, setPicked] = useState(value);
  const chosen = options.filter((option) => picked.includes(option));
  const pictures = options.every(isIcon);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onAnswer(chosen);
      }}
    >
      <div className={pictures ? styles.pictures : styles.checks}>
        {options.map((option) => (
          <label key={option}>
            <input
              type="checkbox"
              checked={chosen.includes(option)}
              onChange={(e) => setPicked(e.target.checked ? [...chosen, option] : chosen.filter((x) => x !== option))}
            />
            {isIcon(option) && <Icon name={option} />}
            <span>{labels[option]}</span>
          </label>
        ))}
      </div>
      <button type="submit" className={styles.primary}>
        {chosen.length ? content.quiz.next : content.quiz.nothing}
      </button>
    </form>
  );
}

export default function Quiz({
  id,
  content,
  answers,
  onAnswer,
  onBack,
  headingRef,
}: {
  id: QuestionId;
  content: Content;
  answers: Answers;
  onAnswer: (change: Partial<Answers>) => void;
  onBack: () => void;
  headingRef: React.Ref<HTMLHeadingElement>;
}) {
  const { quiz } = content;
  const questions = questionsFor(answers);
  const position = questions.indexOf(id) + 1;
  const question = quiz.questions[id];
  const factor = FACTORS.find((f) => f.id === QUESTION_FACTOR[id]);
  const control = {
    options: optionsFor(id, answers),
    labels: question.options as Record<string, string>,
    onAnswer: (value: string | string[]) => onAnswer({ [id]: value }),
  };
  const value = answers[id] as string | undefined;

  return (
    <section aria-label={quiz.label} className={styles.quiz}>
      <div className={styles.route}>
        <button type="button" onClick={onBack}>
          <span aria-hidden="true">←</span> {quiz.back}
        </button>
        <div aria-hidden="true" className={styles.stops}>
          {questions.map((q, index) => (
            <span key={q} className={index < position ? styles.passed : undefined} />
          ))}
        </div>
        <p>{quiz.progress(position, questions.length)}</p>
      </div>
      <div key={id} className={styles.question}>
        <div>
          <h2 ref={headingRef} tabIndex={-1}>
            {question.text}
          </h2>
          {question.help && <p>{question.help}</p>}
          {factor && <p className={styles.counts}>{quiz.counts(content.factors.items[factor.id].name, factor.weight)}</p>}
        </div>
        {MULTI.includes(id) ? (
          <Several {...control} value={answers[id as MultiQuestionId] ?? []} content={content} />
        ) : id === "line" || id === "use" ? (
          <Slider {...control} id={id} value={value} content={content} />
        ) : id === "cards" || id === "lenders" || id === "applications" ? (
          <Numbers options={control.options} onAnswer={control.onAnswer} value={value} short={quiz.short[id]} />
        ) : (
          <Choices {...control} value={value} />
        )}
      </div>
    </section>
  );
}
