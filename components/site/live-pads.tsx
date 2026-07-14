import Image from 'next/image'
import { SoundWave } from './sound-wave'
import { Reveal } from './reveal'

export function LivePads() {
  return (
    <section id="live-pads" className="scroll-mt-24 bg-petrol py-20 text-petrol-foreground md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-petrol-foreground/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-petrol-foreground/70">
            Em desenvolvimento
          </span>
          <h2 className="mt-6 font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
            Campani Live Pads™
          </h2>
          <p className="mt-4 text-lg font-medium text-petrol-foreground/85">
            Um novo projeto em desenvolvimento.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-petrol-foreground/70">
            O Campani Live Pads™ é um projeto voltado ao desenvolvimento de novas possibilidades
            para performances ao vivo, explorando tecnologia aplicada ao áudio.
          </p>
          <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-petrol-foreground/60">
            Em breve, mais informações.
          </p>
          <div className="mt-8">
            <SoundWave bars={28} height={48} className="justify-start" barClassName="bg-petrol-foreground/70" />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative overflow-hidden rounded-2xl border border-petrol-foreground/15">
            <Image
              src="/images/livepads.png"
              alt="Conceito visual do Campani Live Pads em desenvolvimento"
              width={720}
              height={560}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
