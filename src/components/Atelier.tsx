import Link from "next/link";
import { photo } from "@/data/products";
import { Heading, buttonClass, sectionClass } from "./ui";

export default function Atelier() {
  return (
    <section className="bg-bg2">
      <div className={`${sectionClass} grid md:grid-cols-2 gap-10 lg:gap-20 items-center`}>
        <img
          src={photo("1584184924103-e310d9dc82fc", 900)}
          alt="Alfaiate trabalhando um tecido sobre a bancada"
          loading="lazy"
          className="w-full aspect-[4/3] md:aspect-[4/5] object-cover"
        />
        <div>
          <Heading eyebrow="Sob Medida">
            Feito para <em className="italic text-gold">você</em>
          </Heading>
          <p className="mt-6 mb-8 max-w-md text-mut leading-relaxed">
            Do primeiro emprego ao dia do casamento: escolha o tecido, ajuste o corte e vista uma peça com caimento impecável.
          </p>
          <Link href="/sob-medida" className={buttonClass}>
            Conhecer o atendimento
          </Link>
        </div>
      </div>
    </section>
  );
}
