import Link from "next/link";
import { Plus } from "lucide-react";
import { categoryTitle, money, photo, products } from "@/data/products";

function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <Link href={`/produto/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] bg-bg2 overflow-hidden mb-3">
        {product.tag && (
          <span className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-bg text-ink text-[9px] font-medium uppercase tracking-[2px] px-2 py-1 sm:px-3 sm:py-1.5 z-10">
            {product.tag}
          </span>
        )}
        <img
          src={photo(product.image, 600)}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-grn text-white py-3 text-[11px] uppercase tracking-[2px] translate-y-full opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 z-10 flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> Ver Detalhes
        </div>
      </div>
      <span className="text-mut text-[10px] uppercase tracking-[2px] block mb-1">{categoryTitle(product.category)}</span>
      <h3 className="text-ink text-sm sm:text-base font-normal mb-1">{product.name}</h3>
      {product.price ? (
        <div className="flex flex-wrap items-center gap-x-2">
          <b className="font-medium">{money(product.price)}</b>
          <small className="text-mut text-xs">6x de {money(product.price / 6)}</small>
        </div>
      ) : (
        <span className="text-mut text-sm">Preço sob consulta</span>
      )}
    </Link>
  );
}

export default function ProductGrid({ items }: { items: typeof products }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10">
      {items.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
