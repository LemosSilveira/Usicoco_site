import { Button } from '@/components/ui/Button'
import { site } from '@/content/site'
import { Container } from './Container'
import './Footer.css'

/**
 * Rodapé — COMPONENT 31:2 do Figma, 1440x358.
 * Repete os canais de contato: Sem formulário por decisão do cliente,
 * e-mail (Secundário) e WhatsApp (variante WhatsApp) direto.
 */
export function Footer() {
  const { rodape, contato } = site
  const ano = new Date().getFullYear()

  return (
    <footer className="footer">
      <Container className="footer__inner">
        <div className="footer__topo">
          <div className="footer__marca">
            <img className="footer__logo" src={site.logo} alt={site.nome} />
            <p className="footer__tagline tipo-label-mono">{rodape.tagline}</p>
            <p className="footer__localizacao tipo-corpo-pequeno">{rodape.localizacao}</p>
          </div>

          <nav className="footer__nav" aria-label="Navegação do rodapé">
            <p className="footer__coluna-titulo tipo-label-mono-pequeno">{rodape.navTitulo}</p>
            <ul className="footer__nav-lista">
              {rodape.navItens.map((item) => (
                <li key={item.id}>
                  <a className="footer__nav-link tipo-corpo-pequeno" href={`#${item.id}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__contato">
            <p className="footer__coluna-titulo tipo-label-mono-pequeno">{rodape.contatoTitulo}</p>
            <Button variant="secundario" href={`mailto:${contato.email}`}>
              {contato.email}
            </Button>
            <Button variant="whatsapp" href={contato.whatsapp.href} external>
              {contato.whatsapp.label}
            </Button>
          </div>
        </div>

        <hr className="footer__divisor" />

        <p className="footer__copy tipo-label-mono-pequeno">
          © {ano} {site.nome.toUpperCase()} · {rodape.copyrightSufixo}
        </p>
      </Container>
    </footer>
  )
}
