// /conoce-tu-credito: a bilingual credit education tool centered on Peru.
// Add ?lang=en to link straight to the English version.
import type { Metadata } from "next";
import ConoceTuCredito from "@/components/credito/ConoceTuCredito";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Conoce tu crédito | Samantha Rodrigo",
  description:
    "Responde unas preguntas cortas y recibe un plan para mejorar tu crédito en Perú. En español e inglés.",
  path: "/conoce-tu-credito",
  locale: "es_PE",
});

export default function ConoceTuCreditoPage() {
  return <ConoceTuCredito />;
}
