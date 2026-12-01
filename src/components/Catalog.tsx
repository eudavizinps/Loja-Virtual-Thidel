import Link from "next/link";
import { categories, products } from "@/data/products";
import ProductGrid from "./ProductCard";
import { sectionClass } from "./ui";

export default function Catalog({ active }: { active?: string }) {
  const tabs = [{ slug: undefined as string | undefined, title: "Todos" }, ...categories];
  const items = active ? products.filter((p) => p.category === active) : products;

  return (
    <section className={sectionClass}>
      <nav aria-label="Categorias" className="flex flex-wrap justify-center gap-2 mb-10 md:mb-14">
        {tabs.map((tab) => (
          <Link
            key={tab.title}
            href={tab.slug ? `/loja/${tab.slug}` : "/loja"}
            aria-current={tab.slug === active ? "page" : undefined}
            className={`px-4 sm:px-5 py-2.5 rounded-full text-[11px] uppercase tracking-[2px] whitespace-nowrap transition-colors border ${
              tab.slug === active ? "bg-ink text-bg border-ink" : "text-ink border-line hover:bg-ink hover:text-bg"
            }`}
          >
            {tab.title}
          </Link>
        ))}
      </nav>
      <ProductGrid items={items} />
    </section>
  );
}
