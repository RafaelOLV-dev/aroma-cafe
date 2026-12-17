# Aroma Café

Site de uma cafeteria, com cardápio, carrinho, páginas sobre a origem do café e animações 2D feitas inteiramente em código.

**[Ver o site no ar →](https://rafaelolv-dev.github.io/aroma-cafe/)**

![Abertura do site](docs/prints/inicio.jpg)

> Projeto demonstrativo: o café, os depoimentos, as avaliações e os números são fictícios. As fotos são ilustrativas.

## Destaques

### Intros animadas, sem vídeo e sem GIF

Cada página interna abre com uma cena 2D curta, desenhada em SVG e animada quadro a quadro em React. Não há nenhum arquivo de vídeo envolvido. O visitante pode pular a intro com um clique, e ela não aparece para quem tem "reduzir movimento" ativado no sistema.

| Abrindo o cardápio | Colheita do café |
|---|---|
| ![Intro do cardápio](docs/prints/intro-cardapio.jpg) | ![Intro da origem](docs/prints/intro-origem.jpg) |
| **Coado na hora** | **A caminho do refúgio** |
| ![Intro do preparo](docs/prints/intro-preparo.jpg) | ![Intro do ambiente](docs/prints/intro-refugio.jpg) |

### Cardápio em duas camadas

A página inicial mostra só os mais pedidos. O cardápio completo tem 25 itens e abre como um menu de verdade: categorias fixas no topo, busca, preço com pontilhado e botão de adicionar ao carrinho. Os atalhos de categoria levam direto à seção certa.

| Mais pedidos | Cardápio completo |
|---|---|
| ![Mais pedidos](docs/prints/mais-pedidos.jpg) | ![Cardápio completo](docs/prints/cardapio.jpg) |

### Detalhes

- **Fumaça real na logo:** um sistema de partículas em canvas que sobe e se desfaz ao passar o mouse.
- **Depoimentos rotativos** sobre a foto da seção "Sobre".
- **Letreiro dourado** com brilho contínuo.
- **Carrinho lateral** com avisos.
- **Detalhe de cada produto** em janela própria.
- **Responsivo:** pensado para o celular desde o início.

| Celular: início | Celular: cardápio |
|---|---|
| ![Início no celular](docs/prints/celular-inicio.jpg) | ![Cardápio no celular](docs/prints/celular-cardapio.jpg) |

## Tecnologias

- React 19 + Vite 7
- Tailwind CSS 4
- Framer Motion (transições e entradas)
- Canvas 2D (fumaça) e SVG (intros)
- Lucide (ícones)
- GitHub Actions + GitHub Pages (publicação automática a cada envio)

## Como rodar

É preciso ter o Node.js instalado. Dentro da pasta do projeto, no terminal:

```
npm install      (só na primeira vez)
npm run dev      (abre em http://localhost:5173)
npm run build    (gera a versão final na pasta dist/)
```

No PowerShell do Windows, se `npm` for bloqueado, use `npm.cmd` no lugar.

## Onde mexer

| O que | Arquivo |
|---|---|
| Nome, endereço, horários, Instagram | `src/data/site.js` |
| Produtos, preços e mais pedidos (`featured`) | `src/data/products.js` |
| Textos das páginas internas | `src/data/paginas.js` |
| Depoimentos | `src/data/testimonials.js` |
| Fotos | `public/images/` (troque o arquivo mantendo o nome) |
| Imagem da prévia do link | `public/og.jpg` (1200 × 630) |
| Cores e fontes | `src/index.css` (bloco `@theme`) |

## Estrutura

```
src/
  components/   seções da página inicial (abertura, cardápio, sobre, rodapé, carrinho…)
  pages/        páginas internas: cardápio completo, origem, preparo e ambiente
  intros/       cenas 2D das intros e o relógio que as anima
  data/         produtos, textos e depoimentos
  useRoute.js   navegação por # (funciona no GitHub Pages sem servidor)
```

## Créditos

- Fotos: [Pexels](https://www.pexels.com/) (uso livre).
- Ponto de partida: o e-shop [Aroma Café](https://e-shop-aroma-cafe.vercel.app/), redesenhado e ampliado neste projeto.
