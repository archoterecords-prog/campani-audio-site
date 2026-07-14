import Image from 'next/image'
import { SoundWave } from './sound-wave'
import { Reveal } from './reveal'

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            <SoundWave bars={9} height={16} className="gap-[2px]" barClassName="bg-accent" />
            Formação e soluções em áudio
          </p>

          <h1 className="font-serif text-5xl font-light leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
            Áudio profissional. Conhecimento. Tecnologia.
          </h1>

          <p className="mt-6 text-sm font-medium uppercase tracking-[0.28em] text-primary">
            Understand <span className="text-foreground">Sound.</span> Build{' '}
            <span className="text-foreground">Systems.</span>
          </p>

          <p className="mt-6 max-w-xl text-lg font-medium text-foreground/80 text-pretty">
            Soluções e formação para quem busca excelência em áudio.
          </p>

          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground text-pretty">
            A Campani Audio une experiência prática em áudio profissional, educação técnica e
            soluções para sistemas de som, ajudando profissionais e equipes a desenvolverem
            melhores resultados.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#cursos"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-petrol"
            >
              Conheça os cursos
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-full border border-border bg-transparent px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Entre em contato
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-border shadow-[0_30px_80px_-40px_rgba(28,58,68,0.55)]">
              <Image
                src="/images/hero-console.png"
                alt="Profissional operando uma mesa de som digital"
                width={720}
                height={560}
                priority
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 bg-gradient-to-t from-petrol/85 to-transparent p-5">
                <SoundWave
                  bars={26}
                  height={40}
                  className="gap-[3px]"
                  barClassName="bg-petrol-foreground/85"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
