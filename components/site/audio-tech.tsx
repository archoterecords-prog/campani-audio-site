import { Network, Binary, Waves } from './icons'
import { SoundWave } from './sound-wave'
import { Reveal } from './reveal'

const TOPICS = [
  { icon: Binary, label: 'Sistemas digitais' },
  { icon: Network, label: 'Redes de áudio' },
  { icon: Waves, label: 'Novas tecnologias aplicadas ao som' },
]

export function AudioTech() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <Reveal>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Áudio + Tecnologia
          </p>
          <SoundWave bars={30} height={40} className="mx-auto mb-8" barClassName="bg-accent" />
          <h2 className="mx-auto max-w-3xl font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
            O futuro do áudio profissional
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            A evolução dos sistemas de áudio depende da integração entre conhecimento técnico, novas
            tecnologias e soluções digitais.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {TOPICS.map((topic, i) => {
            const Icon = topic.icon
            return (
              <Reveal key={topic.label} delay={i * 90}>
                <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-card p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium text-foreground text-balance">
                    {topic.label}
                  </span>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
