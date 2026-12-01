import Link from "next/link";
import { products } from "@/data/products";
import ProductGrid from "./ProductCard";
import { Heading, outlineButtonClass, sectionClass } from "./ui";

export default function FeaturedProducts() {
  return (
    <section className={sectionClass}>
      <div className="mb-10 md:mb-14">
        <Heading eyebrow="A Loja">
          Peças de <em className="italic text-gold">assinatura</em>
        </Heading>
      </div>
      <ProductGrid items={products.slice(0, 4)} />
      <div className="mt-12 md:mt-16 text-center">
        <Link href="/loja" className={outlineButtonClass}>
          Ver todos os produtos
        </Link>
      </div>
    </section>
  );
}
