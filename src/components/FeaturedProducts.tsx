import Link from "next/link";
import { products } from "@/data/products";
import ProductGrid from "./ProductCard";
import { Heading, outlineButtonClass, sectionClass } from "./ui";

export default function FeaturedProducts() {
  return (
    <section className={sectionClass}>
      <div className="mb-6 md:mb-8">
        <Heading eyebrow="A Loja">
          Peças de <em className="italic text-gold">assinatura</em>
        </Heading>
      </div>
      <ProductGrid items={products.slice(0, 4)} />
      <div className="mt-8 md:mt-10 text-center">
        <Link href="/loja" className={outlineButtonClass}>
          Ver todos os produtos
        </Link>
      </div>
    </section>
  );
}
