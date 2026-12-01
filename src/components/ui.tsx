import type { ReactNode } from "react";

export const buttonClass =
  "inline-block text-center border border-ink bg-ink text-bg hover:bg-gold hover:border-gold hover:text-white transition-colors duration-300 px-8 py-4 text-xs font-medium tracking-[2.5px] uppercase";

export const outlineButtonClass =
  "inline-block text-center border border-ink text-ink hover:bg-ink hover:text-white transition-colors duration-300 px-8 py-4 text-xs font-medium tracking-[2.5px] uppercase";

export const sectionClass = "py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8";

export function Heading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div>
      <span className="text-gold text-[11px] font-medium uppercase tracking-[5px] block mb-4">{eyebrow}</span>
      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-balance">{children}</h2>
    </div>
  );
}

// Faixa escura no topo das páginas internas: mantém legível o cabeçalho transparente.
export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="bg-grn text-white text-center px-5 pt-32 pb-14 md:pt-44 md:pb-20">
      <span className="text-gold text-[11px] font-medium uppercase tracking-[5px] block mb-4">{eyebrow}</span>
      <h1 className="font-serif text-4xl md:text-6xl font-light text-balance">{title}</h1>
      {text && <p className="max-w-xl mx-auto mt-5 text-sm md:text-base text-white/80">{text}</p>}
    </section>
  );
}
