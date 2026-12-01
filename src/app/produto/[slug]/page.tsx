import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductCard";
import { Heading, PageHeader, buttonClass, outlineButtonClass, sectionClass } from "@/components/ui";
import { categoryTitle, mailto, money, photo, products } from "@/data/products";

type Props = { params: { slug: string } };

const find = (slug: string) => products.find((p) => p.slug === slug);

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export const generateMetadata = ({ params }: Props) => ({ title: find(params.slug)?.name });

export default function Produto({ params }: Props) {
  const product = find(params.slug);
  if (!product) notFound();
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <PageHeader eyebrow={categoryTitle(product.category)} title={product.name} />
      <section className={`${sectionClass} md:!pt-8 grid md:grid-cols-2 gap-8 lg:gap-12 items-start`}>
        <img src={photo(product.image, 1200)} alt={product.name} className="w-full max-w-xs mx-auto md:mr-0 aspect-[4/5] object-cover bg-bg2" />
        <div className="md:sticky md:top-24">
          {product.price ? (
            <>
              <p className="font-serif text-3xl">{money(product.price)}</p>
              <p className="text-mut mt-1">6x de {money(product.price / 6)}</p>
            </>
          ) : (
            <p className="font-serif text-2xl">Preço sob consulta</p>
          )}
          <p className="my-5 max-w-md text-mut leading-relaxed">
            Consulte tamanhos, cores e disponibilidade com a nossa equipe, por e-mail ou na loja. Imagem ilustrativa.
          </p>
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3">
            <a href={mailto(`Disponibilidade: ${product.name}`)} className={buttonClass}>
              Consultar disponibilidade
            </a>
            <Link href="/guia-de-medidas" className={outlineButtonClass}>
              Guia de medidas
            </Link>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className={sectionClass}>
          <div className="mb-6">
            <Heading eyebrow="Veja também">Da mesma coleção</Heading>
          </div>
          <ProductGrid items={related} />
        </section>
      )}
    </>
  );
}
