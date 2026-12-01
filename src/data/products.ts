export const EMAIL = "contato@thidel.com.br";

export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const photo = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${width}&auto=format&fit=crop`;

export const categories = [
  { slug: "ternos", title: "Ternos", image: "1592878904946-b3cd8ae243d0", text: "Do clássico marinho ao jaquetão claro." },
  { slug: "camisas", title: "Camisas", image: "1602810318383-e386cc2a3ccf", text: "Para o escritório, a cerimônia e o fim de semana." },
  { slug: "esporte-fino", title: "Esporte Fino", image: "1617137968427-85924c800a22", text: "Blazers para vestir bem sem formalidade excessiva." },
  { slug: "acessorios", title: "Acessórios", image: "1777987601431-8d27d2039cc4", text: "Gravatas e calçados que completam o conjunto." },
];

type Product = {
  slug: string;
  name: string;
  category: string; // slug de categories
  image: string;
  price?: number; // sem preço = "sob consulta"
  tag?: string;
};

// Os quatro primeiros são os destaques da home.
export const products: Product[] = [
  { slug: "terno-azul-noite", name: "Terno Azul Noite", category: "ternos", price: 499.9, tag: "Mais Vendido", image: "1594938298603-c8148c4dae35" },
  { slug: "terno-cinza-chumbo", name: "Terno Cinza Chumbo", category: "ternos", price: 499.9, image: "1598808503746-f34c53b9323e" },
  { slug: "camisa-egipcia-branca", name: "Camisa Egípcia Branca", category: "camisas", price: 149.9, tag: "Essencial", image: "1598033129183-c4f50c736f10" },
  { slug: "blazer-caramelo", name: "Blazer Caramelo", category: "esporte-fino", price: 179.9, tag: "Novo", image: "1697319501786-8f5dc64326ad" },
  { slug: "terno-verde-musgo", name: "Terno Verde Musgo", category: "ternos", image: "1593032465175-481ac7f401a0" },
  { slug: "terno-azul-royal", name: "Terno Azul Royal", category: "ternos", image: "1617137984095-74e4e5e3613f" },
  { slug: "terno-preto-slim", name: "Terno Preto Slim", category: "ternos", image: "1619533394727-57d522857f89" },
  { slug: "jaquetao-risca-de-giz", name: "Jaquetão Claro Risca de Giz", category: "ternos", image: "1480429370139-e0132c086e2a" },
  { slug: "camisa-azul-claro", name: "Camisa Azul Claro", category: "camisas", image: "1604695573706-53170668f6a6" },
  { slug: "camisa-lilas", name: "Camisa Social Lilás", category: "camisas", image: "1598032895455-526c9e347a87" },
  { slug: "camisa-branca-casual", name: "Camisa Branca Casual", category: "camisas", image: "1621072156002-e2fccdc0b176" },
  { slug: "blazer-cinza", name: "Blazer Cinza", category: "esporte-fino", image: "1630667208073-82d53b1db540" },
  { slug: "blazer-xadrez", name: "Blazer Xadrez Claro", category: "esporte-fino", image: "1621335829175-95f437384d7c" },
  { slug: "blazer-xadrez-marinho", name: "Blazer Xadrez Marinho", category: "esporte-fino", image: "1592878904946-b3cd8ae243d0" },
  { slug: "sapato-brogue-marrom", name: "Sapato Brogue Marrom", category: "acessorios", image: "1777987601431-8d27d2039cc4" },
  { slug: "gravata-estampada", name: "Gravata Estampada", category: "acessorios", image: "1589756823695-278bc923f962" },
];

export const categoryTitle = (slug: string) => categories.find((c) => c.slug === slug)?.title ?? slug;

export const money = (value: number) => `R$ ${value.toFixed(2).replace(".", ",")}`;
