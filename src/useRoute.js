import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Páginas internas usam "#/nome" (funciona no GitHub Pages sem configurar servidor).
// "#menu", "#sobre" etc. continuam sendo seções da página inicial.
const read = () => {
  const { hash } = window.location
  return hash.startsWith('#/') ? hash.slice(2) : ''
}

export default function useRoute() {
  const [route, setRoute] = useState(read)
  const previous = useRef(route)

  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useLayoutEffect(() => {
    if (previous.current === route) return
    previous.current = route
    // Abrir página: vai para o topo. Voltar para o início: vai para a seção do link.
    const target = route ? null : document.getElementById(window.location.hash.slice(1) || 'sobre')
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  return route
}
