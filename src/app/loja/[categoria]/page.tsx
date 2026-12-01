import { notFound } from "next/navigation";
import Catalog from "@/components/Catalog";
import { PageHeader } from "@/components/ui";
import { categories } from "@/data/products";

type Props = { params: { categoria: string } };

const find = (slug: string) => categories.find((c) => c.slug === slug);

export function generateStaticParams() {
  return categories.map((c) => ({ categoria: c.slug }));
}
export const generateMetadata = ({ params }: Props) => ({ title: find(params.categoria)?.title });

export default function Categoria({ params }: Props) {
  const category = find(params.categoria);
  if (!category) notFound();
  return (
    <>
      <PageHeader eyebrow="Coleção" title={category.title} text={category.text} />
      <Catalog active={category.slug} />
    </>
  );
}
