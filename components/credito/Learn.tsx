"use client";

// The guides as things to try: a sorting game, the factor bar, a slider of
// days late and real-life situations to open.
import { useState } from "react";
import { REPORT_LINKS, SOURCES, type Content } from "@/lib/credito/content";
import { FACTORS, type FactorId } from "@/lib/credito/logic";
import styles from "./credito.module.css";

// Fixed order that mixes what goes on the record with what doesn't.
const DECK = [
  ["inside", 0],
  ["outside", 3],
  ["outside", 4],
  ["inside", 4],
  ["outside", 2],
  ["inside", 3],
  ["outside", 1],
  ["inside", 5],
] as const;

function RecordGame({ content }: { content: Content }) {
  const { record } = content;
  const [turn, setTurn] = useState(0);
  const [guess, setGuess] = useState<"inside" | "outside">();
  const [hits, setHits] = useState(0);
  const over = turn === DECK.length;
  const [side, index] = DECK[Math.min(turn, DECK.length - 1)];
  const right = guess === side;

  return (
    <div className={styles.game}>
      {over ? (
        <div className={styles.gameCard}>
          <p className={styles.tally}>{record.tally(hits, DECK.length)}</p>
          <button
            type="button"
            className={styles.dark}
            onClick={() => {
              setTurn(0);
              setHits(0);
            }}
          >
            {record.again}
          </button>
        </div>
      ) : (
        <div key={turn} className={styles.gameCard}>
          <p>{record.question}</p>
          <p className={styles.item}>{record[side].items[index]}</p>
          <div className={styles.guesses}>
            {(["inside", "outside"] as const).map((option) => (
              <button
                key={option}
                type="button"
                disabled={guess !== undefined}
                data-state={guess && (option === side ? "right" : option === guess ? "wrong" : "idle")}
                onClick={() => {
                  setGuess(option);
                  if (option === side) setHits(hits + 1);
                }}
              >
                {option === "inside" ? record.yes : record.no}
              </button>
            ))}
          </div>
          <div className={styles.feedback}>
            <p role="status">{guess && (right ? record.right : record.wrong)}</p>
            {guess && (
              <button
                type="button"
                className={styles.dark}
                onClick={() => {
                  setGuess(undefined);
                  setTurn(turn + 1);
                }}
              >
                {turn + 1 === DECK.length ? record.finish : record.next}
              </button>
            )}
          </div>
        </div>
      )}
      <details className={styles.lists}>
        <summary>{record.seeAll}</summary>
        <div>
          {[record.inside, record.outside].map((list) => (
            <div key={list.title}>
              <h3>{list.title}</h3>
              <ul>
                {list.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

function FactorBar({ content }: { content: Content }) {
  const { factors } = content;
  const [open, setOpen] = useState<FactorId>("payments");
  const { weight } = FACTORS.find(({ id }) => id === open)!;

  return (
    <div className={styles.factorBar}>
      <div role="group" aria-label={factors.title}>
        {FACTORS.map((factor) => (
          <button
            key={factor.id}
            type="button"
            aria-pressed={open === factor.id}
            onClick={() => setOpen(factor.id)}
            data-factor={factor.id}
            style={{ "--weight": factor.weight } as React.CSSProperties}
          >
            <strong>{factor.weight}%</strong>
            <span>{factors.items[factor.id].name}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className={styles.factorText}>
        <h3>{factors.items[open].name}</h3>
        <p>{factors.weight(weight)}</p>
        <p>{factors.items[open].why}</p>
        <p>
          <strong>{factors.items[open].tip}</strong>
        </p>
      </div>
    </div>
  );
}

const SBS_LIMITS = [8, 30, 60, 120, Infinity];

function DaysLate({ content }: { content: Content }) {
  const { sbs } = content;
  const [days, setDays] = useState(5);
  const current = SBS_LIMITS.findIndex((limit) => days <= limit);

  return (
    <div className={styles.daysLate}>
      <label htmlFor="days-late">
        {sbs.slider}: <strong>{sbs.days(days)}</strong>
      </label>
      <input
        id="days-late"
        type="range"
        min={0}
        max={121}
        value={days}
        aria-valuetext={`${sbs.days(days)}, ${sbs.categories[current].name}`}
        onChange={(e) => setDays(Number(e.target.value))}
        style={{ "--fill": `${(days / 121) * 100}%` } as React.CSSProperties}
      />
      <ol>
        {sbs.categories.map((category, index) => (
          <li key={category.name} aria-current={index === current ? "true" : undefined}>
            <strong>{category.name}</strong>
            <span>{category.days}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function RealLife({ content }: { content: Content }) {
  const { cards } = content.life;
  const [open, setOpen] = useState(0);
  const card = cards[open];

  return (
    <div className={styles.life}>
      <div role="group" aria-label={content.life.title}>
        {cards.map((option, index) => (
          <button key={option.name} type="button" aria-pressed={open === index} onClick={() => setOpen(index)}>
            {option.name}
          </button>
        ))}
      </div>
      <div key={open} aria-live="polite" className={styles.story}>
        <p>{card.tag}</p>
        <h3>{card.name}</h3>
        <p>{card.text}</p>
        <p>
          <strong>{card.tip}</strong>
        </p>
      </div>
    </div>
  );
}

export default function Learn({
  content,
  headingRef,
  reportsRef,
}: {
  content: Content;
  headingRef: React.Ref<HTMLHeadingElement>;
  reportsRef: React.Ref<HTMLHeadingElement>;
}) {
  const { factors, record, life, sbs, reports, glossary } = content;

  return (
    <>
      <div className={`${styles.block} ${styles.pink}`}>
        <h2 ref={headingRef} tabIndex={-1} className={styles.title}>
          {record.title}
        </h2>
        <p className={styles.lead}>{record.lead}</p>
        <RecordGame content={content} />
      </div>
      <div className={styles.block}>
        <h2 className={styles.title}>{factors.title}</h2>
        <p className={styles.lead}>{factors.lead}</p>
        <FactorBar content={content} />
        <details className={styles.method}>
          <summary>{factors.method.title}</summary>
          <p>{factors.method.text}</p>
        </details>
      </div>
      <div className={`${styles.block} ${styles.yellow}`}>
        <h2 className={styles.title}>{life.title}</h2>
        <p className={styles.lead}>{life.lead}</p>
        <RealLife content={content} />
      </div>
      <div className={styles.block}>
        <h2 className={styles.title}>{sbs.title}</h2>
        <p className={styles.lead}>{sbs.lead}</p>
        <DaysLate content={content} />
      </div>
      <div className={`${styles.block} ${styles.sky}`}>
        <h2 ref={reportsRef} tabIndex={-1} className={styles.title}>
          {reports.title}
        </h2>
        <div className={styles.reports}>
          {reports.items.map((report, index) => (
            <div key={report.name}>
              <h3>{report.name}</h3>
              <p>{report.text}</p>
              <a href={REPORT_LINKS[index]} target="_blank" rel="noreferrer" className={styles.dark}>
                {report.cta} ↗
              </a>
            </div>
          ))}
        </div>
        <p className={styles.lead}>
          <strong>{reports.error.question}</strong> {reports.error.answer}
        </p>
      </div>
      <div className={styles.block}>
        <h2 className={styles.title}>{glossary.title}</h2>
        <div className={styles.glossary}>
          {glossary.items.map((entry) => (
            <details key={entry.term}>
              <summary>{entry.term}</summary>
              <p>{entry.meaning}</p>
            </details>
          ))}
        </div>
        <p className={styles.fine}>{content.disclaimer}</p>
        <details className={styles.method}>
          <summary>{content.sources}</summary>
          <ul>
            {SOURCES.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noreferrer" lang="es">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </>
  );
}
