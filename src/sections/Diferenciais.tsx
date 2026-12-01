import { Section } from '@/components/layout/Section'
import { Card } from '@/components/ui/Card'
import { site } from '@/content/site'

export function Diferenciais() {
  const { diferenciais } = site

  return (
    <Section id="diferenciais" titulo={diferenciais.titulo} className="diferenciais">
      <ul className="diferenciais__lista">
        {diferenciais.itens.map((item) => (
          <li key={item.id}>
            <Card className="diferencial-card" titulo={item.titulo}>
              <p>{item.descricao}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  )
}
