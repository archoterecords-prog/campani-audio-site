import { SoundWave } from './sound-wave'
import { Reveal } from './reveal'

export function About() {
  return (
    <section id="sobre" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Sobre
          </p>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-balance md:text-5xl">
              Sobre a Campani Audio
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                A Campani Audio nasceu da experiência prática no mercado de áudio profissional e do
                propósito de compartilhar conhecimento, capacitar profissionais e oferecer soluções
                técnicas para diferentes ambientes.
              </p>
              <p>
                Nossa atuação combina operação profissional, treinamento e busca constante por novas
                tecnologias aplicadas ao áudio.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Founder card */}
        <Reveal delay={120}>
          <div className="mt-14 overflow-hidden rounded-2xl bg-petrol text-petrol-foreground">
            <div className="grid gap-8 p-8 md:grid-cols-[1fr_1.4fr] md:items-center md:gap-12 md:p-12">
              <div>
                <SoundWave bars={22} height={56} className="justify-start" barClassName="bg-petrol-foreground/70" />
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-petrol-foreground/60">
                  Fundador
                </p>
                <h3 className="mt-2 font-serif text-3xl font-normal md:text-4xl">Lucas Campani</h3>
              </div>
              <div className="space-y-4 leading-relaxed text-petrol-foreground/80">
                <p>
                  Lucas Campani é técnico de áudio profissional, com experiência em ambientes
                  institucionais, produção musical e capacitação de operadores de áudio.
                </p>
                <p>
                  Sua trajetória reúne prática profissional, formação técnica em eletrônica, estudos
                  em áudio e experiência com sistemas profissionais de sonorização.
                </p>
                <p>
                  Atualmente amplia sua formação em Redes de Computadores, buscando integrar
                  conhecimentos de áudio, redes digitais e tecnologias aplicadas aos sistemas
                  profissionais.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
