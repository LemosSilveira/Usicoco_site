import { Section } from '@/components/layout/Section'
import { site } from '@/content/site'

export function Sobre() {
  const { sobre } = site

  return (
    <Section id="sobre" titulo={sobre.titulo} className="sobre">
      {sobre.paragrafos.map((paragrafo, i) => (
        <p key={i} className="sobre__paragrafo">
          {paragrafo}
        </p>
      ))}
    </Section>
  )
}
