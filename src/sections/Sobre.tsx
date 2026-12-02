import { Container } from '@/components/layout/Container'
import { Selo } from '@/components/ui/Selo'
import { site } from '@/content/site'
import './Sobre.css'

export function Sobre() {
  const { sobre } = site

  return (
    <section id="sobre" className="section sobre" aria-labelledby="sobre-titulo">
      <Container>
        <div className="sobre__corpo">
          <div className="sobre__editorial">
            <div className="sobre__titulo-bloco">
              <p className="sobre__eyebrow tipo-label-mono">{sobre.eyebrow}</p>

              <h2 id="sobre-titulo" className="sobre__titulo tipo-display-l">
                {sobre.titulo}
              </h2>

              <Selo className="sobre__selo" tom="sustentavel">
                {sobre.selo}
              </Selo>
            </div>

            <div className="sobre__texto">
              <p className="sobre__paragrafo tipo-corpo-grande">{sobre.paragrafos[0]}</p>
              <p className="sobre__paragrafo sobre__paragrafo--apoio tipo-corpo-base">
                {sobre.paragrafos[1]}
              </p>
            </div>
          </div>

          <ul className="sobre__fatos">
            {sobre.fatos.map((fato) => (
              <li key={fato.id} className="sobre__fato">
                <h3 className="sobre__fato-titulo tipo-label-mono">{fato.titulo}</h3>
                <p className="sobre__fato-descricao tipo-corpo-pequeno">{fato.descricao}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
