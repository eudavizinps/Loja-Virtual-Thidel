export const EMAIL = "contato@thidel.com.br";

export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const photo = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${width}&auto=format&fit=crop`;

const foto = (slug: string) => `/produtos/${slug}.jpg`;

export const categories = [
  { slug: "ternos", title: "Ternos", image: foto("terno-azul-noite"), text: "Ternos em tons de azul e bege." },
  { slug: "camisas", title: "Camisas", image: foto("camisa-verde"), text: "Para o escritório, a cerimônia e o fim de semana." },
  { slug: "esporte-fino", title: "Esporte Fino", image: foto("blazer-cinza-mescla"), text: "Blazers, polos e calças para vestir bem sem formalidade excessiva." },
  { slug: "acessorios", title: "Acessórios", image: foto("sapatenis-marrom"), text: "Sapatênis e gravatas que completam o conjunto." },
];

type Product = {
  slug: string; // também é o nome do arquivo em public/produtos/
  name: string;
  category: string; // slug de categories
  price?: number; // sem preço = "sob consulta"
  tag?: string;
  image: string;
};

const item = (category: string, slug: string, name: string, extra: { price?: number; tag?: string } = {}): Product => ({
  slug, name, category, image: foto(slug), ...extra,
});

// Os quatro primeiros são os destaques da home.
export const products: Product[] = [
  item("ternos", "terno-azul-noite", "Terno Azul Noite", { price: 499.9, tag: "Mais Vendido" }),
  item("ternos", "terno-azul-claro", "Terno Azul Claro", { price: 499.9 }),
  item("camisas", "camisa-branca-listrada", "Camisa Branca Listrada", { price: 149.9, tag: "Essencial" }),
  item("esporte-fino", "blazer-bege", "Blazer Bege", { price: 179.9, tag: "Novo" }),
  item("ternos", "terno-bege", "Terno Bege"),
  item("camisas", "camisa-cinza-linho", "Camisa Cinza Linho"),
  item("camisas", "camisa-xadrez-azul", "Camisa Xadrez Azul"),
  item("camisas", "camisa-lilas-estampada", "Camisa Lilás Estampada"),
  item("camisas", "camisa-azul-marinho", "Camisa Azul Marinho"),
  item("camisas", "camisa-verde", "Camisa Verde"),
  item("camisas", "camisa-vinho", "Camisa Vinho"),
  item("camisas", "camisa-jeans", "Camisa Jeans"),
  item("camisas", "camisa-estampada-azul", "Camisa Estampada Azul"),
  item("esporte-fino", "blazer-azul", "Blazer Azul"),
  item("esporte-fino", "blazer-vinho", "Blazer Vinho"),
  item("esporte-fino", "blazer-cinza-medio", "Blazer Cinza Médio"),
  item("esporte-fino", "blazer-cinza-mescla", "Blazer Cinza Mescla"),
  item("esporte-fino", "polo-vinho", "Polo Vinho"),
  item("esporte-fino", "polo-grafite", "Polo Grafite"),
  item("esporte-fino", "calcas-sarja", "Calças de Sarja"),
  item("esporte-fino", "calca-cargo", "Calças Cargo"),
  item("acessorios", "sapatenis-preto", "Sapatênis Preto"),
  item("acessorios", "sapatenis-marrom", "Sapatênis Marrom"),
  item("acessorios", "gravatas", "Gravatas"),
];

export const categoryTitle = (slug: string) => categories.find((c) => c.slug === slug)?.title ?? slug;

export const money = (value: number) => `R$ ${value.toFixed(2).replace(".", ",")}`;
