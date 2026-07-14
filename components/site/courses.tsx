'use client'

import { useState } from 'react'
import { MapPin, Monitor } from './icons'
import { SoundWave } from './sound-wave'
import { Reveal } from './reveal'
import { EnrollmentForm } from './enrollment-form'

const MODULE_1 = [
  'Acústica',
  'Percepção sonora',
  'Transdutores',
  'Operação de equipamentos',
  'Estrutura de ganho',
  'Fundamentos de equalização',
]

const MODULE_2 = [
  'Equalização',
  'Compressor',
  'Gate',
  'Auxiliares',
  'Processamento',
  'Prática aplicada',
]

export function Courses() {
  const [showForm, setShowForm] = useState(false)

  return (
    <section id="cursos" className="scroll-mt-24 bg-card py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Intro */}
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            Cursos
          </p>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-balance md:text-5xl">
              Formação em Áudio Profissional
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Cursos desenvolvidos a partir da experiência prática de mercado, com linguagem
              acessível e conteúdo técnico para quem deseja compreender e operar sistemas de áudio
              com maior segurança.
            </p>
          </div>
        </Reveal>

        {/* Presencial main card */}
        <Reveal delay={100}>
          <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-background">
            <div className="flex flex-col gap-4 border-b border-border bg-secondary/50 p-8 md:flex-row md:items-center md:justify-between md:p-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                  <MapPin className="h-3.5 w-3.5" />
                  Presencial
                </span>
                <h3 className="mt-4 font-serif text-2xl font-light leading-tight text-balance md:text-3xl">
                  Curso Intensivo de Capacitação para Operadores de Áudio
                </h3>
              </div>
              <SoundWave bars={16} height={44} barClassName="bg-accent" className="shrink-0 justify-start md:justify-end" />
            </div>

            <div className="p-8 md:p-10">
              <p className="max-w-3xl leading-relaxed text-muted-foreground">
                Um treinamento completo para músicos, operadores de som, voluntários e profissionais
                que desejam construir uma base sólida em áudio profissional.
              </p>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-border p-6">
                  <h4 className="text-base font-semibold text-foreground">
                    Módulo 1 — Fundamentos do Áudio
                  </h4>
                  <ul className="mt-4 space-y-2">
                    {MODULE_1.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border p-6">
                  <h4 className="text-base font-semibold text-foreground">
                    Módulo 2 — Processamento de Sinal
                  </h4>
                  <ul className="mt-4 space-y-2">
                    {MODULE_2.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {!showForm && (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium uppercase tracking-wide text-primary-foreground transition-colors hover:bg-petrol"
                >
                  Fazer inscrição
                </button>
              )}

              {showForm && (
                <div className="mt-10 border-t border-border pt-8">
                  <h4 className="mb-6 text-lg font-semibold text-foreground">Formulário de inscrição</h4>
                  <EnrollmentForm />
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Online */}
        <Reveal delay={120}>
          <div className="mt-8 flex flex-col gap-6 rounded-2xl border border-dashed border-border bg-background p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                <Monitor className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-serif text-2xl font-light">Campani Audio Online</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">
                  Novos treinamentos online estão em desenvolvimento para ampliar o acesso ao
                  conhecimento em áudio profissional.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled
              className="inline-flex shrink-0 cursor-not-allowed items-center justify-center rounded-full border border-border bg-secondary px-7 py-3.5 text-sm font-medium text-muted-foreground"
            >
              Em breve
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
