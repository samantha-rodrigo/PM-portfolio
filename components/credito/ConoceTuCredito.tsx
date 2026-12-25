"use client";

// The whole /conoce-tu-credito page in the chosen language: the assessment,
// then the guides. All text comes from lib/credito/es.ts and en.ts.
import { REPORT_LINKS, SOURCES, type Content } from "@/lib/credito/content";
import { en } from "@/lib/credito/en";
import { es } from "@/lib/credito/es";
import { FACTORS, LANGS, type Lang } from "@/lib/credito/logic";
import Assessment from "./Assessment";
import DebtCalculator from "./DebtCalculator";
import { H2, H3, LEAD, WRAP } from "./styles";
import { setLang, useLang } from "./useLang";

const CONTENT: Record<Lang, Content> = { es, en };
const LANG_NAMES: Record<Lang, string> = { es: "Español", en: "English" };

export default function ConoceTuCredito() {
  const lang = useLang();
  const content = CONTENT[lang];
  const { factors, record, life, calculator, sbs, reports, glossary } = content;

  return (
    <div lang={content.locale} className="selection-ink font-display text-ink">
      {/* Sits right under the site header so the language can be changed from
          anywhere on the page. */}
      <div className="sticky top-[76px] z-40 border-b-2 border-ink bg-paper">
        <div className={`${WRAP} flex items-center justify-between gap-4 py-2`}>
          <p className="font-bold leading-tight">{content.title}</p>
          <div role="group" aria-label={content.switchLabel} className="flex flex-none rounded-full border-2 border-ink">
            {LANGS.map((option) => (
              <button
                key={option}
                type="button"
                lang={option}
                aria-pressed={lang === option}
                onClick={() => setLang(option)}
                className="min-h-11 rounded-full px-4 text-[15px] font-bold aria-pressed:bg-ink aria-pressed:text-sun"
              >
                {LANG_NAMES[option]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b-2 border-ink bg-sun">
        <div className={`${WRAP} py-14 sm:py-20`}>
          <div className="mb-10 max-w-[800px]">
            <h1 className="text-balance font-display text-[clamp(42px,6vw,72px)] font-bold leading-[0.96] tracking-[-0.04em]">
              {content.title}
            </h1>
            <p className="mt-5 max-w-[60ch] text-pretty text-lg font-medium leading-[1.55]">{content.intro}</p>
            <p className="mt-3 font-semibold">{content.privacy}</p>
          </div>
          <Assessment content={content} />
        </div>
      </div>

      <div className="border-b-2 border-ink bg-cream">
        <div className={`${WRAP} py-20`}>
          <h2 className={H2}>{factors.title}</h2>
          <p className={LEAD}>{factors.lead}</p>
          <ul className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-6">
            {FACTORS.map(({ id, weight }, index) => (
              <li key={id} className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
                <h3 className={H3}>{factors.items[id].name}</h3>
                <p className="mt-2 inline-block rounded-full border-[1.5px] border-ink bg-sun px-3 py-1 text-sm font-semibold">
                  {factors.weight(weight)}
                </p>
                <p className="mt-3 leading-[1.6] text-olive">{factors.items[id].why}</p>
                <p className="mt-2 font-semibold leading-[1.5]">{factors.items[id].tip}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 max-w-[80ch] border-t-[1.5px] border-dashed border-ink pt-6">
            <h3 className={H3}>{factors.method.title}</h3>
            <p className="mt-2 leading-[1.6] text-olive">{factors.method.text}</p>
          </div>
        </div>
      </div>

      <div className="border-b-2 border-ink bg-sun">
        <div className={`${WRAP} py-20`}>
          <h2 className={H2}>{record.title}</h2>
          <p className={LEAD}>{record.lead}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[record.inside, record.outside].map((list) => (
              <div key={list.title} className="rounded-[20px] border-2 border-ink bg-paper p-6 sm:p-8">
                <h3 className={H3}>{list.title}</h3>
                <ul className="mt-3">
                  {list.items.map((item) => (
                    <li key={item} className="border-b-[1.5px] border-dashed border-ink py-3 leading-[1.5] last:border-0">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b-2 border-ink bg-paper">
        <div className={`${WRAP} py-20`}>
          <h2 className={H2}>{life.title}</h2>
          <p className={LEAD}>{life.lead}</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {life.cards.map((card) => (
              <li key={card.name} className="flex flex-col rounded-[20px] border-2 border-ink bg-cream p-6">
                <h3 className={H3}>{card.name}</h3>
                <p className="mt-3 self-start rounded-full border-[1.5px] border-ink bg-sun px-3 py-1 text-sm font-semibold">
                  {card.tag}
                </p>
                <p className="mb-4 mt-4 leading-[1.6] text-olive">{card.text}</p>
                <p className="mt-auto border-t-[1.5px] border-dashed border-ink pt-4 font-semibold leading-[1.5]">{card.tip}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-b-2 border-ink bg-sun">
        <div className={`${WRAP} py-20`}>
          <h2 className={H2}>{calculator.title}</h2>
          <p className={LEAD}>{calculator.lead}</p>
          <DebtCalculator content={content} />
        </div>
      </div>

      <div className="border-b-2 border-ink bg-paper">
        <div className={`${WRAP} py-20`}>
          <h2 className={H2}>{sbs.title}</h2>
          <p className={LEAD}>{sbs.lead}</p>
          <ol className="mt-10 grid gap-2.5">
            {sbs.categories.map((category, index) => (
              <li
                key={category.name}
                style={{ width: `${60 + index * 10}%` }}
                className="flex flex-wrap justify-between gap-x-4 rounded-xl border-2 border-ink bg-sun px-4 py-3 font-semibold"
              >
                <span>{category.name}</span>
                <span>{category.days}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="border-b-2 border-ink bg-sun">
        <div className={`${WRAP} py-20`}>
          <h2 className={H2}>{reports.title}</h2>
          <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {reports.items.map((report, index) => (
              <div key={report.name}>
                <h3 className={H3}>{report.name}</h3>
                <p className="mb-5 mt-2 max-w-[60ch] leading-[1.6]">{report.text}</p>
                <a
                  href={REPORT_LINKS[index]}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-full bg-ink px-6 py-3 font-bold text-sun"
                >
                  {report.cta} ↗
                </a>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-[66ch] leading-[1.6]">
            <strong>{reports.error.question}</strong> {reports.error.answer}
          </p>
        </div>
      </div>

      <div className="bg-cream">
        <div className={`${WRAP} py-20`}>
          <h2 className={H2}>{glossary.title}</h2>
          <dl className="mt-10 grid gap-x-14 gap-y-7 md:grid-cols-2">
            {glossary.items.map((entry) => (
              <div key={entry.term}>
                <dt className="text-lg font-bold">{entry.term}</dt>
                <dd className="mt-1 max-w-[60ch] leading-[1.6] text-olive">{entry.meaning}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 border-t-[1.5px] border-dashed border-ink pt-6 text-sm leading-[1.7] text-olive">
            <p className="max-w-[80ch]">{content.disclaimer}</p>
            <details className="mt-3">
              <summary className="cursor-pointer py-2 font-semibold">{content.sources}</summary>
              <ul className="grid gap-x-14 md:grid-cols-2">
                {SOURCES.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noreferrer"
                      lang="es"
                      className="inline-block py-1 underline underline-offset-4"
                    >
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
