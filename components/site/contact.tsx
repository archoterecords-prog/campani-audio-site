import { Phone, Instagram, Youtube, Linkedin } from './icons'
import { Reveal } from './reveal'
import { ContactForm } from './contact-form'

export function Contact() {
  return (
    <section id="contato" className="scroll-mt-24 bg-card py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Contato
          </p>
          <h2 className="font-serif text-4xl font-light leading-tight tracking-tight text-balance md:text-5xl">
            Vamos conversar sobre o seu som
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
            Fale com a Campani Audio para cursos, consultoria, treinamentos ou soluções técnicas em
            áudio profissional.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href="https://wa.me/5511975756445"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:border-accent/60"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  WhatsApp
                </span>
                <span className="block font-medium text-foreground">+55 11 97575-6445</span>
              </span>
            </a>

            <a
              href="https://instagram.com/campaniaudio"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:border-accent/60"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Instagram className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Instagram
                </span>
                <span className="block font-medium text-foreground">@campaniaudio</span>
              </span>
            </a>

            <div className="flex items-center gap-3 pt-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground/50">
                <Youtube className="h-5 w-5" />
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground/50">
                <Linkedin className="h-5 w-5" />
              </span>
              <span className="text-xs text-muted-foreground">Em breve</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-border bg-background p-8 md:p-10">
            <h3 className="mb-6 text-lg font-semibold text-foreground">Envie uma mensagem</h3>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
