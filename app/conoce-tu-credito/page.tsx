// /conoce-tu-credito: a bilingual credit education tool centered on Peru.
// Add ?lang=en to link straight to the English version.
import type { Metadata } from "next";
import { Barlow, Shrikhand } from "next/font/google";
import ConoceTuCredito from "@/components/credito/ConoceTuCredito";
import { pageMetadata } from "@/lib/metadata";

// Shrikhand echoes the hand-painted lettering on Lima's minibuses; Barlow comes
// from road signs. Only this page loads them.
const shrikhand = Shrikhand({ variable: "--font-painted", weight: "400", subsets: ["latin"] });
const barlow = Barlow({ variable: "--font-road", weight: ["500", "700"], subsets: ["latin"] });

export const metadata: Metadata = pageMetadata({
  title: "Conoce tu crédito | Samantha Rodrigo",
  description:
    "Estima tu puntaje crediticio en Perú, de 0 a 999, y mira cómo subirlo. En español e inglés.",
  path: "/conoce-tu-credito",
  locale: "es_PE",
});

export default function ConoceTuCreditoPage() {
  return (
    <div className={`${shrikhand.variable} ${barlow.variable}`}>
      <ConoceTuCredito />
    </div>
  );
}
