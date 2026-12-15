// Cardápio. As imagens ficam em public/images; troque o arquivo para trocar a foto.
export const products = [
  {
    id: 1,
    name: 'Espresso Clássico',
    price: 9.9,
    description: 'Café intenso e encorpado, perfeito para começar o dia com energia.',
    image: 'images/espresso.jpg',
    category: 'Cafés Quentes',
    ingredients: 'Café 100% arábica',
    tag: 'Clássico',
  },
  {
    id: 2,
    name: 'Cappuccino Cremoso',
    price: 14.9,
    description: 'Espresso com leite vaporizado e espuma aveludada de leite.',
    image: 'images/cappuccino.jpg',
    category: 'Cafés Quentes',
    ingredients: 'Café, leite integral, espuma',
    tag: 'Mais pedido',
  },
  {
    id: 3,
    name: 'Croissant de Manteiga',
    price: 8.5,
    description: 'Folhado crocante feito com manteiga francesa de alta qualidade.',
    image: 'images/croissant.jpg',
    category: 'Confeitaria',
    ingredients: 'Farinha, manteiga francesa, fermento natural',
  },
  {
    id: 4,
    name: 'Iced Latte Baunilha',
    price: 16.9,
    description: 'Café gelado com leite e um toque suave de baunilha de Madagascar.',
    image: 'images/iced-latte.jpg',
    category: 'Bebidas Geladas',
    ingredients: 'Café, leite, xarope de baunilha',
  },
  {
    id: 5,
    name: 'Flat White',
    price: 13.5,
    description: 'Espresso duplo com leite vaporizado em textura aveludada.',
    image: 'images/flat-white.jpg',
    category: 'Cafés Quentes',
    ingredients: 'Espresso duplo, leite integral',
  },
  {
    id: 6,
    name: 'Muffin de Blueberry',
    price: 7.9,
    description: 'Muffin fofinho com pedaços generosos de blueberry fresca.',
    image: 'images/muffin.jpg',
    category: 'Confeitaria',
    ingredients: 'Farinha, ovos, blueberry, açúcar mascavo',
  },
  {
    id: 7,
    name: 'Matcha Latte',
    price: 15.9,
    description: 'Chá verde matcha premium batido com leite cremoso.',
    image: 'images/matcha.jpg',
    category: 'Bebidas Geladas',
    ingredients: 'Matcha cerimonial, leite, gelo',
    tag: 'Novo',
  },
  {
    id: 8,
    name: 'Cookie de Chocolate',
    price: 6.9,
    description: 'Cookie gigante com gotas de chocolate belga derretendo.',
    image: 'images/cookie.jpg',
    category: 'Lanches',
    ingredients: 'Chocolate belga 54%, manteiga, açúcar mascavo',
  },
]

export const categories = ['Todos', ...new Set(products.map((p) => p.category))]

export const formatPrice = (value) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
