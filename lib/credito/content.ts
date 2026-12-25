// The shape every language of /conoce-tu-credito must fill in. TypeScript
// flags a missing question, option or advice in either language.
import type { AdviceId, BandId, Choice, FactorId, QuestionId, Timing } from "./logic";

type Options<K extends QuestionId> = Record<Choice<K>, string>;
export type Card = { name: string; tag: string; text: string; tip: string };

export type Content = {
  locale: string;
  switchLabel: string;
  title: string;
  intro: string;
  privacy: string;
  tabs: { label: string; score: string; calculator: string; learn: string };
  start: { begin: string; resume: string; result: string };
  quiz: {
    label: string;
    counts: (factor: string, percent: number) => string;
    slide: string;
    less: string;
    more: string;
    // What the combi's fare collector calls out along the way.
    shouts: Partial<Record<QuestionId, string>>;
    // Short labels for the number tiles.
    short: { cards: Options<"cards">; lenders: Options<"lenders">; applications: Options<"applications"> };
    progress: (step: number, total: number) => string;
    back: string;
    next: string;
    nothing: string;
    questions: { [K in QuestionId]: { text: string; help?: string; options: Options<K> } };
  };
  result: {
    label: string;
    title: string;
    scale: string;
    range: (low: number, high: number) => string;
    bands: Record<BandId, { name: string; meaning: string }>;
    thinFile: string;
    factors: string;
    factorsHelp: string;
    points: (points: number, max: number) => string;
    plan: string;
    gain: (points: number) => string;
    when: Record<Timing, string>;
    advice: Record<AdviceId, { title: string; detail: string }>;
    goalTitle: string;
    goals: Record<Choice<"goal">, string>;
    disclaimer: string;
    simulatorHelp: string;
    today: string;
    withChanges: string;
    added: (points: number) => string;
    habits: string;
    answers: string;
    answersHelp: string;
    none: string;
    compare: { title: string; text: string; cta: string };
    whatsapp: string;
    copy: string;
    copyScore: (score: number, low: number, high: number) => string;
    copied: string;
    copyFailed: string;
    restart: string;
  };
  factors: {
    title: string;
    lead: string;
    weight: (percent: number) => string;
    items: Record<FactorId, { name: string; why: string; tip: string }>;
    method: { title: string; text: string };
  };
  record: {
    title: string;
    lead: string;
    question: string;
    yes: string;
    no: string;
    right: string;
    wrong: string;
    tally: (hits: number, total: number) => string;
    next: string;
    finish: string;
    again: string;
    seeAll: string;
    inside: { title: string; items: string[] };
    outside: { title: string; items: string[] };
  };
  life: { title: string; lead: string; cards: Card[] };
  calculator: {
    title: string;
    lead: string;
    debt: string;
    rate: string;
    rateHelp: string;
    payment: string;
    extra: string;
    invalid: string;
    never: (minimum: string) => string;
    outcome: (months: number) => string;
    interest: (amount: string) => string;
    saved: (months: number, amount: string) => string;
    note: string;
    chart: string;
    plain: string;
    boosted: string;
    months: (months: number) => string;
  };
  sbs: { title: string; lead: string; slider: string; days: (days: number) => string; categories: { name: string; days: string }[] };
  reports: { title: string; items: { name: string; text: string; cta: string }[]; error: { question: string; answer: string } };
  glossary: { title: string; items: { term: string; meaning: string }[] };
  disclaimer: string;
  sources: string;
};

export const REPORT_LINKS = ["https://www.equifax.pe", "https://www.sbs.gob.pe/usuarios/reporte-de-deudas"];

// Source pages are in Spanish, so their names stay the same in both languages.
export const SOURCES = [
  { label: "BCRP: qué aumenta el riesgo de incumplimiento con tarjetas", href: "https://www.bcrp.gob.pe/docs/Publicaciones/Reporte-Estabilidad-Financiera/2024/noviembre/ref-noviembre-2024-recuadro-1.pdf" },
  { label: "Universidad ESAN: modelos de riesgo con clientes bancarizados", href: "https://repositorio.esan.edu.pe/server/api/core/bitstreams/e666a452-e5e0-4d7e-889c-6cc1d866f11d/content" },
  { label: "myFICO: pesos de los cinco factores (en inglés)", href: "https://www.myfico.com/crediteducation/whatsinyourscore.aspx" },
  { label: "BBVA: qué mejora tu score", href: "https://www.bbva.pe/blog/mis-finanzas/financiamiento/mejora-tu-score-mejores-prestamos.html" },
  { label: "Reevalúa: rangos de puntaje de referencia", href: "https://reevalua.com/blog/que-score-necesito-para-prestamo-tarjeta-hipoteca-peru" },
  { label: "CréditoLab: rangos orientativos del mercado", href: "https://creditolab.com/pe/guias/consultar-reporte-infocorp-gratis-peru-2026" },
  { label: "Perú Derecho: qué contiene cada reporte", href: "https://peruderecho.org/creditos/como-ver-mi-historial-crediticio-en-peru-reporte-sbs-equifax-y-score-gratis/" },
  { label: "Andina: qué muestra el reporte de Infocorp", href: "https://andina.pe/agencia/noticia-infocorp-factores-determinan-tu-acceso-al-credito-1009767.aspx" },
  { label: "Correo: factores del score según Equifax", href: "https://diariocorreo.pe/miscelanea/nunca-te-atrasaste-y-tu-score-no-es-alto-estas-pueden-ser-las-razones-noticia/" },
  { label: "Correo: categorías de la SBS y días de atraso", href: "https://diariocorreo.pe/economia/la-importancia-de-conocer-la-calificacion-crediticia-para-acceder-a-un-credito-noticia/" },
  { label: "BCP: reportes gratuitos y uso de la línea", href: "https://www.viabcp.com/blog-bcp/como-saber-si-estoy-infocorp" },
  { label: "BCP: disposición de efectivo", href: "https://www.viabcp.com/blog-bcp/disposicion-de-efectivo-tarjeta-de-credito" },
  { label: "Gestión: efecto del pago mínimo en tu perfil", href: "https://gestion.pe/tu-dinero/finanzas-personales/lado-a-y-b-del-pago-minimo-de-la-tarjeta-de-credito-beneficios-y-riesgos-para-tu-perfil-crediticio-noticia/" },
  { label: "Gestión: tarjetas sin membresía", href: "https://gestion.pe/economia/comision-de-membresia-de-tarjetas-de-credito-que-pasara-a-bancos-que-no-ofrezcan-una-sin-este-cobro-noticia/" },
  { label: "El Peruano: reprogramar sin afectar tu calificación", href: "https://elperuano.pe/noticia/303334-tienes-dificultades-para-pagar-un-credito-conoce-cuando-puedes-reprogramarlo-sin-afectar-tu-calificacion" },
  { label: "El Peruano: qué implica ser garante", href: "https://www.elperuano.pe/noticia/214637-sera-garante-de-un-prestamo-mire-aqui-las-implicancias-antes-de-comprometer-sus-finanzas" },
  { label: "El Peruano: cómo denunciar un gota a gota", href: "https://www.elperuano.pe/noticia/210961-eres-victima-de-extorsion-por-prestamo-gota-a-gota-conoce-como-denunciarlo" },
  { label: "El Peruano: líneas 1818 y 105", href: "https://elperuano.pe/noticia/310599-a-que-numero-llamar-en-una-emergencia-conoce-las-lineas-gratuitas-del-mininter-para-fin-de-ano" },
  { label: "La República: señales de un préstamo gota a gota", href: "https://larepublica.pe/sociedad/2025/10/10/conoce-las-7-formas-de-identificar-apps-de-prestamos-usadas-por-gota-a-gota-2000-empresas-operan-bajo-esta-modalidad-evat-ntpe-865310" },
  { label: "Comparabien: cómo funcionan las juntas", href: "https://comparabien.com.pe/blog-consejos/que-son-juntas-dinero" },
  { label: "Comparabien: cómo sustentar ingresos independientes", href: "https://comparabien.com.pe/blog-consejos/quieres-departamento-y-no-puedes-sustentar-tus-ingresos" },
  { label: "BBVA: cuándo se paga la gratificación", href: "https://www.bbva.pe/blog/mis-finanzas/ahorro/gratificacion-que-es-como-se-calcula.html" },
];
