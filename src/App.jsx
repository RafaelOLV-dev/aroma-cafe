import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Menu from './components/Menu.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import ProductModal from './components/ProductModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Toast from './components/Toast.jsx'
import Intro from './intros/Intro.jsx'
import HarvestScene from './intros/HarvestScene.jsx'
import PourScene from './intros/PourScene.jsx'
import MapScene from './intros/MapScene.jsx'
import OriginPage from './pages/OriginPage.jsx'
import KitchenPage from './pages/KitchenPage.jsx'
import PlacePage from './pages/PlacePage.jsx'
import MenuPage from './pages/MenuPage.jsx'
import MenuScene from './intros/MenuScene.jsx'
import useRoute from './useRoute.js'

const HOME_TITLE = document.title

const PAGES = {
  cardapio: {
    Page: MenuPage,
    title: 'Cardápio',
    intro: { scene: MenuScene, duration: 2.7, caption: 'Abrindo o cardápio' },
  },
  origem: {
    Page: OriginPage,
    title: 'Origem consciente',
    intro: { scene: HarvestScene, duration: 4.4, caption: 'Colhido à mão, grão por grão' },
  },
  'feito-com-as-maos': {
    Page: KitchenPage,
    title: 'Feito com as mãos',
    intro: { scene: PourScene, duration: 4.2, caption: 'Coado na hora, direto na sua xícara' },
  },
  'refugio-urbano': {
    Page: PlacePage,
    title: 'Um refúgio urbano',
    intro: { scene: MapScene, duration: 4.2, caption: 'A caminho do seu refúgio' },
  },
}

export default function App() {
  const [selected, setSelected] = useState(null)
  const route = useRoute()
  // "cardapio/confeitaria" -> página "cardapio", aberta na categoria "confeitaria"
  const [base, param] = route.split('/')
  const page = PAGES[base]
  const reduceMotion = useReducedMotion()

  // A intro toca toda vez que se entra numa página; "seen" guarda a que já terminou.
  const [seen, setSeen] = useState('')
  const playing = Boolean(page) && !reduceMotion && seen !== base
  const finishIntro = useCallback(() => setSeen(base), [base])

  useEffect(() => {
    if (!page) setSeen('')
    document.title = page ? `${page.title} — Aroma Café` : HOME_TITLE
  }, [page])

  return (
    <div className="grain min-h-screen overflow-x-clip">
      <Header />
      <main>
        {page ? (
          // A página já carrega atrás da intro; a troca de key refaz as animações de entrada dela.
          <page.Page key={`${base}-${playing}`} param={param} onViewDetails={setSelected} />
        ) : (
          <>
            <Hero />
            <Marquee />
            <Menu onViewDetails={setSelected} />
            <About />
          </>
        )}
      </main>
      <Footer />
      <ProductModal product={selected} onClose={() => setSelected(null)} />
      <CartDrawer />
      <Toast />
      <AnimatePresence>{playing && <Intro key={base} {...page.intro} onEnd={finishIntro} />}</AnimatePresence>
    </div>
  )
}
