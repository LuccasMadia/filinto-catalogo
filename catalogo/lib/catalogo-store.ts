export type Categoria = {
  id: string;
  nome: string;
  oculta?: boolean;
};

export type Produto = {
  id: string;
  categoriaId: string;
  nome: string;
  imagem?: string;
  esgotado?: boolean;
};

export type CatalogoState = {
  categorias: Categoria[];
  produtos: Produto[];
};

const CATALOGO_BASE: CatalogoState = {
  categorias: [
    { id: "pote-1-8l", nome: "Pote 1,8L" },
    { id: "pote-premium-1-8l", nome: "Pote Premium 1,8L" },
    { id: "caixa", nome: "Caixa 10L" },
    { id: "sundaes", nome: "Sundaes" },
    { id: "picoles", nome: "Picolés" },
    { id: "picoles-especiais", nome: "Picolés Especiais" },
    { id: "paleta-mexicana", nome: "Paleta Mexicana" },
    { id: "acai", nome: "Açaí" },
  ],
  produtos: [
    { id: "pote18-abacaxi", categoriaId: "pote-1-8l", nome: "Abacaxi 1,8L", imagem: "/produtos/pote18-abacaxi.webp" },
    { id: "pote18-morango", categoriaId: "pote-1-8l", nome: "Morango 1,8L", imagem: "/produtos/pote18-morango.webp" },
    { id: "pote18-creme", categoriaId: "pote-1-8l", nome: "Creme 1,8L", imagem: "/produtos/pote18-creme.webp" },
    { id: "pote18-flocos", categoriaId: "pote-1-8l", nome: "Flocos 1,8L", imagem: "/produtos/pote18-flocos.webp" },
    { id: "pote18-milho", categoriaId: "pote-1-8l", nome: "Milho Verde 1,8L", imagem: "/produtos/pote18-milho-verde.webp" },
    { id: "pote18-chocomenta", categoriaId: "pote-1-8l", nome: "Chocomenta 1,8L", imagem: "/produtos/pote18-chocomenta.webp" },
    { id: "pote18-napolitano", categoriaId: "pote-1-8l", nome: "Napolitano 1,8L", imagem: "/produtos/pote18-napolitano.webp" },
    { id: "pote18-coco-branco", categoriaId: "pote-1-8l", nome: "Coco Branco 1,8L", imagem: "/produtos/pote18-coco-branco.webp" },
    { id: "pote18-chocolate", categoriaId: "pote-1-8l", nome: "Chocolate 1,8L", imagem: "/produtos/pote18-chocolate-2l.webp" },
    { id: "potepremium18-ninho-morango", categoriaId: "pote-premium-1-8l", nome: "Pote Premium Ninho com Morango 1,8L" },
    { id: "potepremium18-ninho-trufado", categoriaId: "pote-premium-1-8l", nome: "Pote Premium Ninho Trufado 1,8L" },
    { id: "potepremium18-leitinho-especial", categoriaId: "pote-premium-1-8l", nome: "Pote Premium Leitinho Especial 1,8L" },
    { id: "potepremium18-rafaello", categoriaId: "pote-premium-1-8l", nome: "Pote Premium Rafaello 1,8L" },
    { id: "potepremium18-crocante", categoriaId: "pote-premium-1-8l", nome: "Pote Premium Crocante 1,8L" },
    { id: "potepremium18-iogurte-amarena", categoriaId: "pote-premium-1-8l", nome: "Pote Premium Iogurte com Amarena 1,8L" },
    { id: "potepremium18-iogurte-maracuja", categoriaId: "pote-premium-1-8l", nome: "Pote Premium Iogurte com Maracujá 1,8L" },
    { id: "caixa-10l-chocolate", categoriaId: "caixa", nome: "Chocolate" },
    { id: "caixa-10l-flocos", categoriaId: "caixa", nome: "Flocos" },
    { id: "caixa-10l-milho-verde", categoriaId: "caixa", nome: "Milho Verde" },
    { id: "caixa-10l-abacaxi", categoriaId: "caixa", nome: "Abacaxi" },
    { id: "caixa-10l-charge", categoriaId: "caixa", nome: "Charge" },
    { id: "caixa-10l-gianduia", categoriaId: "caixa", nome: "Gianduia" },
    { id: "caixa-10l-rafaello", categoriaId: "caixa", nome: "Rafaello" },
    { id: "caixa-10l-cereja", categoriaId: "caixa", nome: "Cereja" },
    { id: "caixa-10l-cafe-trufado", categoriaId: "caixa", nome: "Café Trufado" },
    { id: "caixa-10l-ninho", categoriaId: "caixa", nome: "Ninho" },
    { id: "caixa-10l-ninho-trufado", categoriaId: "caixa", nome: "Ninho Trufado" },
    { id: "caixa-10l-ninho-especial", categoriaId: "caixa", nome: "Ninho Especial" },
    { id: "caixa-10l-ninho-com-morango", categoriaId: "caixa", nome: "Ninho com Morango" },
    { id: "caixa-10l-iogurte-com-maracuja", categoriaId: "caixa", nome: "Iogurte com Maracujá" },
    { id: "caixa-10l-iogurte-com-amarena", categoriaId: "caixa", nome: "Iogurte com Amarena" },
    { id: "caixa-10l-iogurte", categoriaId: "caixa", nome: "Iogurte" },
    { id: "caixa-10l-floresta-negra", categoriaId: "caixa", nome: "Floresta Negra" },
    { id: "caixa-10l-floresta-branca", categoriaId: "caixa", nome: "Floresta Branca" },
    { id: "caixa-10l-abacaxi-com-coco", categoriaId: "caixa", nome: "Abacaxi com Coco" },
    { id: "caixa-10l-unicornio", categoriaId: "caixa", nome: "Unicórnio" },
    { id: "caixa-10l-brigadeiro", categoriaId: "caixa", nome: "Brigadeiro" },
    { id: "caixa-10l-dois-amores", categoriaId: "caixa", nome: "Dois Amores" },
    { id: "caixa-10l-prestigio", categoriaId: "caixa", nome: "Prestígio" },
    { id: "caixa-10l-crocante", categoriaId: "caixa", nome: "Crocante" },
    { id: "caixa-10l-chocomenta", categoriaId: "caixa", nome: "Chocomenta" },
    { id: "caixa-10l-napolitano", categoriaId: "caixa", nome: "Napolitano" },
    { id: "caixa-10l-coco-branco", categoriaId: "caixa", nome: "Coco Branco" },
    { id: "caixa-10l-coco-queimado", categoriaId: "caixa", nome: "Coco Queimado" },
    { id: "caixa-10l-pistache", categoriaId: "caixa", nome: "Pistache" },
    { id: "caixa-10l-morango", categoriaId: "caixa", nome: "Morango" },
    { id: "caixa-10l-passas-ao-rum", categoriaId: "caixa", nome: "Passas ao Rum" },
    { id: "picole-fruta-limao", categoriaId: "picoles", nome: "Limão" },
    { id: "picole-fruta-abacaxi", categoriaId: "picoles", nome: "Abacaxi" },
    { id: "picole-fruta-uva", categoriaId: "picoles", nome: "Uva (fruta)" },
    { id: "picole-fruta-maracuja", categoriaId: "picoles", nome: "Maracujá (fruta)" },
    { id: "picole-fruta-pinta-lingua", categoriaId: "picoles", nome: "Pinta Língua" },
    { id: "picole-fruta-groselha", categoriaId: "picoles", nome: "Groselha" },
    { id: "picole-fruta-morango", categoriaId: "picoles", nome: "Morango (fruta)" },
    { id: "picole-fruta-mini-saia", categoriaId: "picoles", nome: "Mini Saia" },
    { id: "picole-leite-chocolate", categoriaId: "picoles", nome: "Chocolate" },
    { id: "picole-leite-coco-branco", categoriaId: "picoles", nome: "Coco Branco" },
    { id: "picole-leite-coco-queimado", categoriaId: "picoles", nome: "Coco Queimado" },
    { id: "picole-leite-abacaxi-suico", categoriaId: "picoles", nome: "Abacaxi Suíço" },
    { id: "picole-leite-limao-suico", categoriaId: "picoles", nome: "Limão Suíço" },
    { id: "picole-leite-flocos", categoriaId: "picoles", nome: "Flocos" },
    { id: "picole-leite-napolitano", categoriaId: "picoles", nome: "Napolitano" },
    { id: "picole-leite-uva", categoriaId: "picoles", nome: "Uva (leite)" },
    { id: "picole-leite-maracuja", categoriaId: "picoles", nome: "Maracujá (leite)" },
    { id: "picole-leite-amendoim", categoriaId: "picoles", nome: "Amendoim" },
    { id: "picole-leite-chiclete", categoriaId: "picoles", nome: "Chiclete" },
    { id: "picole-leite-chocomenta", categoriaId: "picoles", nome: "Chocomenta" },
    { id: "picole-leite-morango", categoriaId: "picoles", nome: "Morango (leite)" },
    { id: "picole-especial-kinder-love", categoriaId: "picoles-especiais", nome: "Kinder Love" },
    { id: "picole-especial-skimo", categoriaId: "picoles-especiais", nome: "Skimo" },
    { id: "picole-especial-maravilha", categoriaId: "picoles-especiais", nome: "Maravilha", imagem: "/produtos/picole-maravilha.webp" },
    { id: "picole-especial-pe-de-moleque", categoriaId: "picoles-especiais", nome: "Pé de Moleque", imagem: "/produtos/picole-pe-de-moleque.webp" },
    { id: "picole-especial-torta-de-limao", categoriaId: "picoles-especiais", nome: "Torta de Limão", imagem: "/produtos/picole-torta-de-limao.webp" },
    { id: "picole-especial-diamante-negro", categoriaId: "picoles-especiais", nome: "Diamante Negro" },
    { id: "picole-especial-brigadeiro", categoriaId: "picoles-especiais", nome: "Brigadeiro" },
    { id: "picole-especial-unicornio", categoriaId: "picoles-especiais", nome: "Unicórnio" },
    { id: "picole-especial-choco-cookies", categoriaId: "picoles-especiais", nome: "Choco Cookies" },
    { id: "paleta-ninho-trufado", categoriaId: "paleta-mexicana", nome: "Ninho Trufado", imagem: "/produtos/paleta-ninho-trufado.webp" },
    { id: "paleta-ninho-leitinho", categoriaId: "paleta-mexicana", nome: "Ninho com Leitinho", imagem: "/produtos/paleta-ninho-leitinho.webp" },
    { id: "paleta-pacoca", categoriaId: "paleta-mexicana", nome: "Paçoca" },
    { id: "paleta-morango-coco", categoriaId: "paleta-mexicana", nome: "Morango com Coco", imagem: "/produtos/paleta-morango-coco.webp" },
    { id: "paleta-petit-gateau", categoriaId: "paleta-mexicana", nome: "Petit Gateau", imagem: "/produtos/paleta-petit-gateau.webp" },
    { id: "paleta-gianduia", categoriaId: "paleta-mexicana", nome: "Gianduia", imagem: "/produtos/paleta-gianduia.webp" },
    { id: "paleta-maracuja-avela", categoriaId: "paleta-mexicana", nome: "Maracujá com Avelã", imagem: "/produtos/paleta-maracuja-avela.webp" },
    { id: "paleta-prestigio", categoriaId: "paleta-mexicana", nome: "Prestígio" },
    { id: "paleta-bombom", categoriaId: "paleta-mexicana", nome: "Bombom", imagem: "/produtos/paleta-bombom.webp" },
    { id: "paleta-iogurte-amarena", categoriaId: "paleta-mexicana", nome: "Iogurte com Amarena", imagem: "/produtos/paleta-iogurte-amarena.webp" },
    { id: "paleta-banana-avela", categoriaId: "paleta-mexicana", nome: "Banana com Creme de Avelã", imagem: "/produtos/paleta-banana-avela.webp" },
    { id: "acai-pote-1l", categoriaId: "acai", nome: "Açaí Pote 1L" },
    { id: "acai-caixa-10l", categoriaId: "acai", nome: "Açaí Caixa 10L" },
  ],
};

export const DEFAULT_CATALOGO: CatalogoState = CATALOGO_BASE;

export function apenasVisiveis(state: CatalogoState): CatalogoState {
  const categorias = state.categorias.filter((c) => !c.oculta);
  const ids = new Set(categorias.map((c) => c.id));
  return { categorias, produtos: state.produtos.filter((p) => ids.has(p.categoriaId)) };
}
