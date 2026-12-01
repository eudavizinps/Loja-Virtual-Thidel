import type { Metadata } from "next";
import Catalog from "@/components/Catalog";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Loja" };

export default function Loja() {
  return (
    <>
      <PageHeader eyebrow="A Loja" title="Todas as peças" text="Ternos, camisas, esporte fino e acessórios." />
      <Catalog />
    </>
  );
}
