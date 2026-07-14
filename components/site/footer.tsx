import Image from 'next/image'
import { SoundWave } from './sound-wave'

const LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Cursos', href: '#cursos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Live Pads', href: '#live-pads' },
  { label: 'Contato', href: '#contato' },
]

export function Footer() {
  return (
    <footer className="bg-petrol text-petrol-foreground">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <Image
            src="/images/logo.png"
            alt="Campani Audio"
            width={200}
            height={76}
            className="h-16 w-auto brightness-0 invert"
          />
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-petrol-foreground/70">
            Understand Sound. Build Systems.
          </p>
          <SoundWave bars={24} height={32} barClassName="bg-petrol-foreground/60" />
          <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3" aria-label="Rodapé">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-petrol-foreground/70 transition-colors hover:text-petrol-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 border-t border-petrol-foreground/15 pt-6 text-center text-xs text-petrol-foreground/50">
          © {new Date().getFullYear()} Campani Audio™. Tecnologia, sistemas e educação em áudio.
        </div>
      </div>
    </footer>
  )
}
