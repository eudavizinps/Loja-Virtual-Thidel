import Link from "next/link";
import { categories } from "@/data/products";

const columns = [
  { title: "Loja", links: categories.map((c) => [c.title, `/loja/${c.slug}`]) },
  {
    title: "Ajuda",
    links: [
      ["Sob Medida", "/sob-medida"],
      ["Guia de Medidas", "/guia-de-medidas"],
      ["Contato", "/contato"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-grn text-[#cfd6cc] pt-16 md:pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mb-16">
          <div className="col-span-2">
            <img 
              src="/logo.png" 
              alt="Thidel Alfaiataria" 
              className="h-28 md:h-32 w-auto mb-6 brightness-0 invert opacity-90" 
            />
            <p className="text-sm opacity-80 leading-relaxed mb-6">
              Alta alfaiataria masculina.<br />
              Ternos e moda esporte fino cortados com precisão.
            </p>
            <p className="text-sm opacity-80">
              contato@thidel.com.br<br />
              Shopping Jardim Guadalupe - 1º piso.<br />
              Rio de Janeiro/RJ
            </p>
          </div>
          
          {columns.map((column) => (
            <div key={column.title}>
              <h4 className="text-gold text-[11px] font-medium uppercase tracking-[3px] mb-6">{column.title}</h4>
              <ul className="space-y-3 text-sm opacity-85">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="hover:text-gold transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-center opacity-60">
          <p>© 2026 Thidel Men's Wear. Todos os direitos reservados.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Pix</span>
            <span>Boleto</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
