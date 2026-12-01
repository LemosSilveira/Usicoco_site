import { useState } from 'react'
import type { FormEvent } from 'react'
import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/Button'
import { site } from '@/content/site'

/**
 * ATENÇÃO (pendência sinalizada à Bússola): o envio do formulário depende de
 * uma decisão de backend ainda não tomada (mailto / link de WhatsApp vs.
 * serviço terceiro tipo Formspree/EmailJS, que exige aprovação do cliente).
 * Até lá a estrutura existe, mas o submit NÃO envia nada: ele apenas avisa o
 * usuário e oferece o e-mail direto como alternativa — para não dar a falsa
 * impressão de que a mensagem foi entregue.
 */
export function Contato() {
  const { contato } = site
  const [avisoVisivel, setAvisoVisivel] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAvisoVisivel(true)
  }

  return (
    <Section id="contato" titulo={contato.titulo} className="contato">
      <p className="contato__descricao">{contato.descricao}</p>

      <form className="contato__form" onSubmit={handleSubmit}>
        <div className="campo">
          <label htmlFor="contato-nome">Nome</label>
          <input id="contato-nome" name="nome" type="text" autoComplete="name" required />
        </div>

        <div className="campo">
          <label htmlFor="contato-email">E-mail</label>
          <input id="contato-email" name="email" type="email" autoComplete="email" required />
        </div>

        <div className="campo">
          <label htmlFor="contato-telefone">Telefone</label>
          <input id="contato-telefone" name="telefone" type="tel" autoComplete="tel" />
        </div>

        <div className="campo">
          <label htmlFor="contato-mensagem">Mensagem</label>
          <textarea id="contato-mensagem" name="mensagem" rows={5} required />
        </div>

        <Button type="submit">Enviar mensagem</Button>

        {avisoVisivel && (
          <p className="contato__aviso" role="status">
            O envio automático ainda não está configurado. Por enquanto, escreva direto para{' '}
            <a href={`mailto:${contato.email}`}>{contato.email}</a>.
          </p>
        )}
      </form>

      <address className="contato__dados">
        <a href={`mailto:${contato.email}`}>{contato.email}</a>
        {contato.telefone && <span>{contato.telefone}</span>}
        {contato.cidade && <span>{contato.cidade}</span>}
      </address>
    </Section>
  )
}
