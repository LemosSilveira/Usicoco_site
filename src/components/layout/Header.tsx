import { useState } from 'react'
import { navItems, site } from '@/content/site'
import { Button } from '@/components/ui/Button'
import { Icone } from '@/components/ui/Icone'
import { Container } from './Container'
import './Header.css'

export interface HeaderProps {
  /** id da seção ativa, vindo do useScrollSpy */
  activeId: string
}

/**
 * Header fixo de 80px com navegação por âncora e indicador amarelo na seção
 * ativa. O estado local controla só o menu do fallback mobile.
 */
export function Header({ activeId }: HeaderProps) {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <header className="header">
      <Container className="header__inner">
        <a className="header__logo" href="#home" aria-label={`${site.nome} — início`}>
          <img src={site.logo} alt="" />
        </a>

        <button
          className="header__toggle"
          type="button"
          aria-expanded={menuAberto}
          aria-controls="nav-principal"
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <Icone
            nome={menuAberto ? 'fechar' : 'menu'}
            titulo={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          />
        </button>

        <nav
          id="nav-principal"
          className={menuAberto ? 'nav nav--aberto' : 'nav'}
          aria-label="Navegação principal"
        >
          <ul className="nav__lista">
            {navItems.map((item) => (
              <li key={item.id} className="nav__item">
                <a
                  className={item.id === activeId ? 'nav__link nav__link--ativo' : 'nav__link'}
                  href={`#${item.id}`}
                  aria-current={item.id === activeId ? 'true' : undefined}
                  onClick={() => setMenuAberto(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button className="header__cta" variant="secundario" href="#contato">
          Orçamento
        </Button>
      </Container>
    </header>
  )
}
