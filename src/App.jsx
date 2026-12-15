import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Menu from './components/Menu.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import ProductModal from './components/ProductModal.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Toast from './components/Toast.jsx'

export default function App() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="grain min-h-screen overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Menu onViewDetails={setSelected} />
        <About />
      </main>
      <Footer />
      <ProductModal product={selected} onClose={() => setSelected(null)} />
      <CartDrawer />
      <Toast />
    </div>
  )
}
