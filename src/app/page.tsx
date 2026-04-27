import Hero from '@/components/sections/Hero'
import Sobre from '@/components/sections/Sobre'
import AreasAtuacao from '@/components/sections/AreasAtuacao'
import PorQueEscolher from '@/components/sections/PorQueEscolher'
import Depoimentos from '@/components/sections/Depoimentos'
import Noticias from '@/components/sections/Noticias'
import CTAFinal from '@/components/sections/CTAFinal'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Sobre />
      <AreasAtuacao />
      <PorQueEscolher />
      <Depoimentos />
      <Noticias />
      <CTAFinal />
      <Footer />
    </main>
  )
}