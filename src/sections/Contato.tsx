import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/Button'
import { site } from '@/content/site'

/**
 * Contato por canais diretos — decisão do cliente (01/12/2026): sem formulário
 * com backend nem serviço terceiro. O contato acontece por e-mail e WhatsApp.
 *
 * Se a Vitral desenhar um "formulário" visual na Fase 2, ele entra aqui apenas
 * como aparência: os campos não enviam nada, o CTA continua abrindo estes
 * mesmos links.
 */
export function Contato() {
  const { contato } = site

  return (
    <Section id="contato" titulo={contato.titulo} className="contato">
      <p className="contato__descricao">{contato.descricao}</p>

      <div className="contato__acoes">
        <Button href={contato.whatsapp.href} variant="whatsapp" external>
          Chamar no WhatsApp
        </Button>
        <Button href={`mailto:${contato.email}`} variant="secundario">
          Enviar e-mail
        </Button>
      </div>

      <address className="contato__dados">
        <a className="contato__dado" href={`mailto:${contato.email}`}>
          {contato.email}
        </a>
        <a
          className="contato__dado"
          href={contato.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {contato.whatsapp.label}
        </a>
        <span className="contato__dado">{contato.cidade}</span>
      </address>
    </Section>
  )
}
