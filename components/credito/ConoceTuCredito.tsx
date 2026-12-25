"use client";

// /conoce-tu-credito as a small app: the score (start, questions, result),
// the debt calculator and the guides. All text comes from lib/credito/es.ts
// and en.ts. Answers live in React state only, so nothing is stored or sent
// anywhere, and switching language keeps them.
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/credito/content";
import { en } from "@/lib/credito/en";
import { es } from "@/lib/credito/es";
import { firstUnanswered, LANGS, questionsFor, type Answers, type Lang, type QuestionId } from "@/lib/credito/logic";
import DebtCalculator from "./DebtCalculator";
import Learn from "./Learn";
import Quiz from "./Quiz";
import Result from "./Result";
import Street from "./Street";
import { goTo, setLang, useLang, useView } from "./useUrl";
import styles from "./credito.module.css";

const CONTENT: Record<Lang, Content> = { es, en };
const LANG_NAMES: Record<Lang, string> = { es: "Español", en: "English" };

const RESULT = "resultado";
const CALCULATOR = "calculadora";
const LEARN = "aprende";
const REPORTS = "reportes";

export default function ConoceTuCredito() {
  const lang = useLang();
  const content = CONTENT[lang];
  const [answers, setAnswers] = useState<Answers>({});
  const appRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reportsRef = useRef<HTMLHeadingElement>(null);

  // A link or the back button can ask for a question that can't be answered
  // yet, or for a result with answers missing. Those fall back to the start.
  const asked = useView();
  const questions = questionsFor(answers);
  const pending = firstUnanswered(answers);
  const reachable = pending ? questions.slice(0, questions.indexOf(pending) + 1) : questions;
  const question = reachable.find((id) => id === asked);
  const view = question || [CALCULATOR, LEARN, REPORTS].includes(asked) || (asked === RESULT && !pending) ? asked : "";
  const started = answers.time !== undefined;

  // After the visitor moves to another screen, start it from the top and tell
  // screen readers where they are. Never on load.
  const previous = useRef(view);
  useEffect(() => {
    if (previous.current === view) return;
    previous.current = view;
    const target = view === REPORTS ? reportsRef.current : headingRef.current;
    target?.focus({ preventScroll: true });
    (view === REPORTS ? target : appRef.current)?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [view]);

  const onAnswer = (id: QuestionId, change: Partial<Answers>) => {
    const next = { ...answers, ...change };
    setAnswers(next);
    const missing = firstUnanswered(next);
    const order = questionsFor(next);
    goTo(missing ? (order[order.indexOf(id) + 1] ?? missing) : RESULT);
  };

  const onBack = () => goTo(questions[questions.indexOf(question!) - 1] ?? "");

  const tabs = [
    { label: content.tabs.score, active: !!question || view === "" || view === RESULT, go: () => goTo(started ? (pending ?? RESULT) : "") },
    { label: content.tabs.calculator, active: view === CALCULATOR, go: () => goTo(CALCULATOR) },
    { label: content.tabs.learn, active: view === LEARN || view === REPORTS, go: () => goTo(LEARN) },
  ];

  return (
    <div ref={appRef} lang={content.locale} data-cursor="link" className={styles.app}>
      <div className={styles.bar}>
        <nav aria-label={content.tabs.label}>
          {tabs.map((tab) => (
            <button key={tab.label} type="button" aria-current={tab.active ? "page" : undefined} onClick={tab.go}>
              {tab.label}
            </button>
          ))}
        </nav>
        <div role="group" aria-label={content.switchLabel} className={styles.langs}>
          {LANGS.map((option) => (
            <button key={option} type="button" lang={option} aria-pressed={lang === option} onClick={() => setLang(option)}>
              {LANG_NAMES[option]}
            </button>
          ))}
        </div>
      </div>

      {view !== "" && <h1 className="sr-only">{content.title}</h1>}
      {view === CALCULATOR ? (
        <DebtCalculator content={content} headingRef={headingRef} />
      ) : view === LEARN || view === REPORTS ? (
        <Learn content={content} headingRef={headingRef} reportsRef={reportsRef} />
      ) : view === RESULT ? (
        <Result
          key={JSON.stringify(answers)}
          content={content}
          answers={answers}
          headingRef={headingRef}
          onEdit={goTo}
          onReports={() => goTo(REPORTS)}
          onRestart={() => {
            setAnswers({});
            goTo("");
          }}
        />
      ) : (
        <div className={styles.stage}>
          <Street stop={question ? questions.indexOf(question) + 1 : 0} shout={content.quiz.shouts[question ?? "time"]} tall={!question}>
            {!question && (
              <div className={styles.start}>
                <h1 ref={headingRef} tabIndex={-1}>
                  {content.title}
                </h1>
                <p>{content.intro}</p>
                <button type="button" className={styles.primary} onClick={() => goTo(started ? (pending ?? RESULT) : "time")}>
                  {started ? (pending ? content.start.resume : content.start.result) : content.start.begin}
                </button>
                <p className={styles.privacy}>{content.privacy}</p>
              </div>
            )}
          </Street>
          {question && (
            <Quiz
              id={question}
              content={content}
              answers={answers}
              onAnswer={(change) => onAnswer(question, change)}
              onBack={onBack}
              headingRef={headingRef}
            />
          )}
        </div>
      )}
    </div>
  );
}
