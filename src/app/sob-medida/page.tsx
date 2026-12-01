import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, buttonClass, sectionClass } from "@/components/ui";
import { photo } from "@/data/products";

export const metadata: Metadata = { title: "Sob Medida" };

const steps = [
  { title: "Conversa", text: "Entendemos a ocasião, o seu estilo e o prazo.", image: "1507679799987-c73779587ccf" },
  { title: "Tecido", text: "Escolha cor, padronagem e acabamento.", image: "1633655442356-ab2dbc69c772" },
  { title: "Prova e ajuste", text: "Medidas e ajustes até o caimento certo.", image: "1628565931779-4f4f0b4f578a" },
];

export default function SobMedida() {
  return (
    <>
      <PageHeader eyebrow="Alfaiataria" title="Sob medida" text="Do primeiro emprego ao dia do casamento. Caimento impecável." />
      <section className={sectionClass}>
        <ol className="grid md:grid-cols-3 gap-10 md:gap-6">
          {steps.map((step, i) => (
            <li key={step.title}>
              <img src={photo(step.image, 800)} alt="" loading="lazy" className="w-full aspect-[4/3] md:aspect-[4/5] object-cover mb-5" />
              <span className="text-gold text-[11px] uppercase tracking-[3px]">Etapa {i + 1}</span>
              <h2 className="font-serif text-2xl md:text-3xl font-light my-2">{step.title}</h2>
              <p className="text-mut">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 text-center">
          <Link href="/contato" className={buttonClass}>
            Agendar prova
          </Link>
        </div>
      </section>
    </>
  );
}
