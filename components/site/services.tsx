import { Sliders, ClipboardCheck, Users, Cpu } from './icons'
import { Reveal } from './reveal'

const SERVICES = [
  {
    icon: Sliders,
    title: 'Sistemas de Áudio',
    text: 'Soluções técnicas, configuração e otimização de sistemas profissionais de som.',
  },
  {
    icon: ClipboardCheck,
    title: 'Consultoria Técnica',
    text: 'Análise e orientação para melhoria de sistemas existentes.',
  },
  {
    icon: Users,
    title: 'Treinamentos',
    text: 'Capacitação de equipes, operadores e profissionais.',
  },
  {
    icon: Cpu,
    title: 'Tecnologia Aplicada ao Áudio',
    text: 'Pesquisa e desenvolvimento de novas soluções para o futuro do áudio profissional.',
  },
]

export function Services() {
  return (
    <section id="servicos" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Serviços
          </p>
          <h2 className="max-w-2xl font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
            Soluções técnicas para cada ambiente
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={i * 90}>
                <div className="group h-full rounded-2xl border border-border bg-card p-7 transition-colors hover:border-accent/60">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors group-hover:bg-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-foreground text-balance">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
