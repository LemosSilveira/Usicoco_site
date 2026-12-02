import { Button } from '@/components/ui/Button'
import { site } from '@/content/site'
import './Contato.css'

/**
 * Contato por canais diretos — decisão do cliente (01/12/2026): sem
 * formulário com backend nem serviço terceiro. O rótulo de cada botão É o
 * e-mail e o telefone (o Figma não repete essa informação em outro lugar).
 */
export function Contato() {
  const { contato } = site

  return (
    <section id="contato" className="section contato" aria-labelledby="contato-titulo">
      <div className="contato__regua" aria-hidden="true" />

      <p className="contato__eyebrow tipo-label-mono">{contato.eyebrow}</p>

      <h2 id="contato-titulo" className="contato__titulo tipo-display-xl">
        {contato.titulo}
      </h2>

      <p className="contato__descricao tipo-corpo-grande">{contato.descricao}</p>

      <div className="contato__canais">
        <Button variant="secundario" href={`mailto:${contato.email}`}>
          {contato.email}
        </Button>
        <Button variant="whatsapp" href={contato.whatsapp.href} external>
          {contato.whatsapp.label}
        </Button>
      </div>

      <p className="contato__cidade tipo-label-mono-pequeno">{contato.cidade}</p>
    </section>
  )
}
