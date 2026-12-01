import Link from "next/link";
import { categories, photo } from "@/data/products";
import { Heading, sectionClass } from "./ui";

export default function Categories() {
  return (
    <section className={sectionClass}>
      <div className="mb-6 md:mb-8">
        <Heading eyebrow="Coleções">
          Escolha sua <em className="italic text-gold">ocasião</em>
        </Heading>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {categories.map((item) => (
          <Link
            key={item.slug}
            href={`/loja/${item.slug}`}
            className="group relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden bg-bg2 flex items-end p-3 sm:p-5"
          >
            <img
              src={photo(item.image, 800)}
              alt=""
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="relative z-10 text-white transition-transform duration-500 group-hover:-translate-y-2">
              <h3 className="font-serif text-xl md:text-2xl font-light mb-1">{item.title}</h3>
              <span className="text-gold text-[10px] uppercase tracking-[1px] sm:tracking-[3px] font-medium flex items-center gap-2">
                Ver Coleção <span className="text-lg leading-none">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
