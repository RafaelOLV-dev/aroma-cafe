# Aroma Café

Site do café recriado a partir do e-shop original (https://e-shop-aroma-cafe.vercel.app/), com visual novo.

## Como rodar

Precisa do Node.js instalado. Dentro desta pasta, no terminal:

```
npm install      (só na primeira vez)
npm run dev      (abre em http://localhost:5173)
npm run build    (gera a versão final na pasta dist/, pronta pra subir na Vercel)
```

## Onde mexer

| O que | Arquivo |
|---|---|
| Nome, endereço, horários, Instagram | `src/data/site.js` |
| Produtos, preços, descrições | `src/data/products.js` |
| Fotos | `public/images/` (troque o arquivo mantendo o nome) |
| Cores e fontes | `src/index.css` (bloco `@theme`) |
| Seções da página | `src/components/` |

## Estrutura

- `Hero.jsx`: tela de abertura com parallax, zoom lento e vapor animado
- `Marquee.jsx`: faixa de texto correndo
- `Menu.jsx` + `ProductCard.jsx`: cardápio com filtro por categoria, busca e cards 3D
- `ProductModal.jsx`: detalhes do produto
- `CartDrawer.jsx` + `Toast.jsx`: carrinho lateral e avisos
- `About.jsx`: nossa história, valores e números
- `Footer.jsx`: endereço, horários e redes

## Referência

`referencia-original/` guarda o HTML, JS e CSS compilados do site original, só para consulta.
As fotos vêm do Pexels (uso livre).
