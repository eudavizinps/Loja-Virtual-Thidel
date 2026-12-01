import type { Metadata } from "next";
import { PageHeader, buttonClass, outlineButtonClass, sectionClass } from "@/components/ui";
import { EMAIL, mailto } from "@/data/products";

export const metadata: Metadata = { title: "Contato" };

const MAP = "https://www.google.com/maps/search/?api=1&query=Shopping+Jardim+Guadalupe+Rio+de+Janeiro";

export default function Contato() {
  return (
    <>
      <PageHeader eyebrow="Fale conosco" title="Contato" text="Agende sua prova ou tire dúvidas sobre as peças." />
      <section className={`${sectionClass} grid md:grid-cols-2 gap-6`}>
        <div className="bg-card border border-line p-6 md:p-8 flex flex-col items-start">
          <h2 className="font-serif text-2xl font-light mb-2">E-mail</h2>
          <p className="text-mut mb-6 break-all">{EMAIL}</p>
          <a href={mailto("Agendamento de prova")} className={`${buttonClass} mt-auto`}>
            Agendar prova
          </a>
        </div>
        <div className="bg-card border border-line p-6 md:p-8 flex flex-col items-start">
          <h2 className="font-serif text-2xl font-light mb-2">Loja física</h2>
          <p className="text-mut mb-6">
            Shopping Jardim Guadalupe - 1º piso.
            <br />
            Rio de Janeiro/RJ
          </p>
          <a href={MAP} target="_blank" rel="noopener noreferrer" className={`${outlineButtonClass} mt-auto`}>
            Ver no mapa
          </a>
        </div>
      </section>
    </>
  );
}
