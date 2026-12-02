import { Button } from '@/components/ui/Button'
import { site } from '@/content/site'
import desfibradorImg from '@/assets/fotos/desfibrador-de-cascas.webp'
import './Hero.css'

/**
 * Hero — não usa <Section> porque o bloco visual sangra até a borda direita
 * da viewport, o que a faixa de conteúdo padrão não comporta.
 */
export function Hero() {
  const { hero } = site

  return (
    <section id="home" className="section hero" aria-labelledby="home-titulo">
      <div className="hero__conteudo">
        <p className="hero__eyebrow tipo-label-mono">{hero.eyebrow}</p>

        <h1 id="home-titulo" className="hero__titulo tipo-display-xl">
          {hero.titulo}
        </h1>

        <p className="hero__subtitulo tipo-corpo-grande">{hero.subtitulo}</p>

        <div className="hero__acoes">
          <Button href={hero.ctaPrimario.href}>{hero.ctaPrimario.label}</Button>
          <Button href={hero.ctaSecundario.href} variant="secundario">
            {hero.ctaSecundario.label}
          </Button>
        </div>

        <ul className="hero__prova tipo-label-mono-pequeno">
          {hero.prova.map((item) => (
            <li key={item} className="hero__prova-item">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="hero__visual">
        <img
          className="hero__foto"
          src={desfibradorImg}
          alt="Desfibrador de cascas de coco da Usicoco"
          /* é a imagem da primeira dobra: carrega cedo, não lazy */
          fetchPriority="high"
          decoding="async"
        />
      </div>
    </section>
  )
}
