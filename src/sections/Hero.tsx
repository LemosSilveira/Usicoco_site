import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/Button'
import { site } from '@/content/site'

export function Hero() {
  const { hero } = site

  return (
    <Section id="home" titulo={hero.titulo} headingLevel="h1" className="hero">
      <p className="hero__subtitulo">{hero.subtitulo}</p>

      <div className="hero__acoes">
        <Button href={hero.ctaPrimario.href}>{hero.ctaPrimario.label}</Button>
        <Button href={hero.ctaSecundario.href} variant="secundario">
          {hero.ctaSecundario.label}
        </Button>
      </div>
    </Section>
  )
}
