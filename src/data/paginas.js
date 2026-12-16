// Textos das três páginas abertas pelos cartões da seção "Sobre".
export const values = [
  { slug: 'origem', title: 'Origem consciente', text: 'Grãos de pequenos produtores brasileiros que respeitamos e valorizamos.' },
  { slug: 'feito-com-as-maos', title: 'Feito com as mãos', text: 'Cada bebida e lanche é preparado com carinho na nossa cozinha.' },
  { slug: 'refugio-urbano', title: 'Um refúgio urbano', text: 'Um espaço para respirar, conversar ou simplesmente estar presente.' },
]

// A região é real (Denominação de Origem desde 2020). O LOTE é FICTÍCIO, só para o portfólio.
export const coffee = {
  region: 'Mantiqueira de Minas',
  facts: [
    ['Região', 'Carmo de Minas, MG'],
    ['Altitude', '1.250 m'],
    ['Variedade', 'Bourbon Amarelo'],
    ['Processo', 'Cereja descascado'],
    ['Colheita', 'Manual e seletiva'],
    ['Torra', 'Média'],
  ],
  notes: [
    { name: 'Caramelo', text: 'Doçura redonda, que aparece logo no primeiro gole.', color: '#c9853f' },
    { name: 'Laranja', text: 'Acidez cítrica suave, que deixa o café vivo e leve.', color: '#e08a2e' },
    { name: 'Chocolate ao leite', text: 'Corpo aveludado e um final que fica na boca.', color: '#8a5433' },
    { name: 'Flor de laranjeira', text: 'O perfume que sobe quando a água encontra o pó.', color: '#ead7b5' },
  ],
  profile: [
    ['Doçura', 5],
    ['Corpo', 4],
    ['Acidez', 3],
    ['Amargor', 2],
  ],
  steps: [
    { title: 'Colheita', text: 'Só os frutos maduros saem do pé, escolhidos um a um.', image: 'images/paginas/origem-colheita.jpg' },
    { title: 'Secagem', text: 'Os grãos descansam ao sol e são mexidos várias vezes ao dia.', image: 'images/paginas/origem-secagem.jpg' },
    { title: 'Torra', text: 'Em lotes pequenos, no ponto que realça o doce natural.', image: 'images/paginas/origem-torra.jpg' },
    { title: 'Xícara', text: 'Moído na hora do pedido e servido na sua mesa.', image: 'images/espresso.jpg' },
  ],
}

export const kitchen = [
  { title: 'Sovar a massa', text: 'O dia começa cedo, com farinha na bancada.', image: 'images/paginas/maos-massa.jpg' },
  { title: 'Pincelar os croissants', text: 'Um a um, antes de ir para o forno.', image: 'images/paginas/maos-croissant.jpg' },
  { title: 'Coar com calma', text: 'Água na temperatura certa, sem pressa.', image: 'images/paginas/maos-coado.jpg' },
  { title: 'Direto do forno', text: 'O cheiro chega ao salão antes da bandeja.', image: 'images/paginas/maos-forno.jpg' },
  { title: 'Montar os sanduíches', text: 'Pão fresco e recheio feito na hora.', image: 'images/paginas/maos-sanduiche.jpg' },
  { title: 'Desenhar no leite', text: 'O último detalhe antes de chegar até você.', image: 'images/paginas/maos-latte.jpg' },
  { title: 'Finalizar as tortas', text: 'Fruta fresca, colocada à mão.', image: 'images/paginas/maos-torta.jpg' },
]

export const place = [
  { title: 'O salão', text: 'Luz baixa e mesas para ficar.', image: 'images/paginas/local-salao.jpg' },
  { title: 'O balcão', text: 'Onde tudo acontece, bem na sua frente.', image: 'images/paginas/local-balcao.jpg' },
  { title: 'Canto da leitura', text: 'Pegue um livro da estante e se acomode.', image: 'images/paginas/local-leitura.jpg' },
  { title: 'Mesa da janela', text: 'A preferida de quem vem sozinho.', image: 'images/paginas/local-janela.jpg' },
  { title: 'As poltronas', text: 'Para conversas que passam da hora.', image: 'images/paginas/local-poltronas.jpg' },
  { title: 'A entrada', text: 'Procure pelas flores: você chegou.', image: 'images/paginas/local-fachada.jpg' },
  { title: 'Sala clara', text: 'Boa companhia para o café da manhã.', image: 'images/paginas/local-mesas.jpg' },
]
