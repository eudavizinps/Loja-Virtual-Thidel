import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, buttonClass, sectionClass } from "@/components/ui";

export const metadata: Metadata = { title: "Guia de Medidas" };

const measures = [
  ["Colarinho", "Contorne a base do pescoço, deixando um dedo de folga."],
  ["Tórax", "Passe a fita sob os braços, na parte mais larga do peito."],
  ["Cintura", "Meça na altura em que você costuma usar a calça, sem apertar."],
  ["Quadril", "Contorne a parte mais larga, com os pés juntos."],
  ["Ombros", "Meça pelas costas, de uma ponta do ombro à outra."],
  ["Manga", "Da ponta do ombro até o osso do punho, com o braço relaxado."],
  ["Entreperna", "Da virilha até a altura desejada da barra."],
];

export default function GuiaDeMedidas() {
  return (
    <>
      <PageHeader eyebrow="Ajuda" title="Guia de medidas" text="Use uma fita métrica e, se possível, peça ajuda a alguém." />
      <section className={sectionClass}>
        <dl className="max-w-3xl mx-auto border-t border-line">
          {measures.map(([name, how]) => (
            <div key={name} className="grid sm:grid-cols-[12rem_1fr] gap-1 sm:gap-6 py-5 border-b border-line">
              <dt className="font-serif text-2xl">{name}</dt>
              <dd className="text-mut self-center">{how}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 text-center">
          <Link href="/contato" className={buttonClass}>
            Tirar dúvidas
          </Link>
        </div>
      </section>
    </>
  );
}
