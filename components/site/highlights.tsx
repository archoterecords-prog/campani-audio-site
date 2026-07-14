import { SoundWave } from './sound-wave'
import { Reveal } from './reveal'

const ITEMS = [
  { title: 'Compreender o som', text: 'Fundamentos sólidos e percepção sonora.' },
  { title: 'Projetar sistemas', text: 'Estruturas de áudio eficientes.' },
  { title: 'Trabalhar com confiança', text: 'Operação segura em qualquer ambiente.' },
  { title: 'Resultados reais', text: 'Conteúdo prático, aplicável ao dia a dia.' },
]

const TAGS = [
  'Estrutura de ganho',
  'Processamento',
  'Microfonação',
  'Acústica',
  'Mixagem',
  'Consoles digitais',
  'Sistemas de PA',
]

export function Highlights() {
  return (
    <section aria-label="Diferenciais" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-4 md:px-8">
        {ITEMS.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <div>
              <SoundWave bars={7} height={18} className="mb-4 justify-start gap-[2px]" barClassName="bg-accent" />
              <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Dark scrolling category strip */}
      <div className="overflow-hidden bg-petrol py-4">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 md:px-8">
          {TAGS.map((tag) => (
            <span
              key={tag}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-petrol-foreground/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
