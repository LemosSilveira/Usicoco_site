import { navItems, site } from '@/content/site'
import { Container } from './Container'

export function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="footer">
      <Container>
        <div className="footer__topo">
          <div className="footer__marca">
            <img src={site.logo} alt={site.nome} width={120} height={40} />
            <p>{site.tagline}</p>
          </div>

          <nav className="footer__nav" aria-label="Navegação do rodapé">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="footer__copy">
          © {ano} {site.nome}. Todos os direitos reservados.
        </p>
      </Container>
    </footer>
  )
}
