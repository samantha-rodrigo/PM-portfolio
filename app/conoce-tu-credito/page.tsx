// /conoce-tu-credito: a bilingual credit education tool centered on Peru.
// Add ?lang=en to link straight to the English version.
import type { Metadata } from "next";
import ConoceTuCredito from "@/components/credito/ConoceTuCredito";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Conoce tu crédito | Samantha Rodrigo",
  description:
    "Estima tu puntaje crediticio en Perú, de 0 a 999, y mira cómo subirlo. En español e inglés.",
  path: "/conoce-tu-credito",
  locale: "es_PE",
});

export default function ConoceTuCreditoPage() {
  return <ConoceTuCredito />;
}
