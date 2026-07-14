'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="rounded-xl border border-border bg-background p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-6 w-6" />
        </span>
        <h4 className="mt-4 text-lg font-semibold text-foreground">Mensagem enviada!</h4>
        <p className="mt-2 text-sm text-muted-foreground">
          Obrigado pelo contato. Retornaremos o mais breve possível.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
      className="grid gap-4"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-nome" className="text-sm font-medium text-foreground">
          Nome
        </label>
        <input
          id="contact-nome"
          name="nome"
          type="text"
          required
          className="rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          className="rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-mensagem" className="text-sm font-medium text-foreground">
          Mensagem
        </label>
        <textarea
          id="contact-mensagem"
          name="mensagem"
          rows={5}
          required
          className="resize-none rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-petrol sm:justify-self-start"
      >
        Enviar mensagem
      </button>
    </form>
  )
}
