import { BarraProgresso } from '@/components/layout/BarraProgresso'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { navItems } from '@/content/site'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { Contato } from '@/sections/Contato'
import { Hero } from '@/sections/Hero'
import { Linha } from '@/sections/Linha'
import { Produtos } from '@/sections/Produtos'
import { Sobre } from '@/sections/Sobre'

/** Fora do componente: array estável, evita recriar a dependência do hook */
const sectionIds = navItems.map((item) => item.id)

export default function App() {
  const activeId = useScrollSpy(sectionIds)

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header activeId={activeId} />
      <BarraProgresso />

      <main id="conteudo">
        <Hero />
        <Sobre />
        <Linha />
        <Produtos />
        <Contato />
      </main>

      <Footer />
    </>
  )
}
