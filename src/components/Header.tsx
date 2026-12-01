"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, Mail, X } from "lucide-react";

const links = [
  { href: "/loja/ternos", label: "Alfaiataria" },
  { href: "/loja/esporte-fino", label: "Casual" },
  { href: "/sob-medida", label: "Sob Medida" },
];

const menuLinks = [
  { href: "/", label: "Início" },
  { href: "/loja", label: "Loja" },
  ...links,
  { href: "/guia-de-medidas", label: "Guia de Medidas" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [pathname]);

  const solid = isScrolled || isOpen;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-500 border-b ${
        solid ? "bg-bg/95 backdrop-blur-md border-line text-ink" : "bg-transparent border-transparent text-white"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 flex justify-between items-center relative transition-all duration-500 ${
          isScrolled ? "py-3" : "py-4 lg:py-6"
        }`}
      >
        <button
          className="lg:hidden p-2 -ml-2"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          aria-controls="menu-mobile"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <nav className="hidden lg:flex gap-8 text-xs font-medium uppercase tracking-[2px]">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-gold transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="inline-block">
            <img
              src="/logo.png"
              alt="Thidel Alfaiataria"
              className={`h-14 md:h-16 w-auto max-w-none transition-all duration-500 ${
                solid ? "opacity-100" : "brightness-0 invert opacity-90"
              }`}
            />
          </Link>
        </div>

        <div className="flex gap-1 sm:gap-4 items-center">
          <Link href="/loja" aria-label="Ver a loja" className="p-2 hidden sm:block hover:text-gold transition-colors">
            <Search className="w-5 h-5" />
          </Link>
          <Link href="/contato" aria-label="Contato" className="p-2 -mr-2 hover:text-gold transition-colors">
            <Mail className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {isOpen && (
        <nav id="menu-mobile" className="lg:hidden border-t border-line bg-bg max-h-[calc(100dvh-5rem)] overflow-y-auto">
          {menuLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-6 py-4 border-b border-line text-xs font-medium uppercase tracking-[2px]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
