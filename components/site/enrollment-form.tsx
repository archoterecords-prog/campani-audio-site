'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'

const FIELDS = [
  { name: 'nome', label: 'Nome completo', type: 'text', required: true },
  { name: 'whatsapp', label: 'WhatsApp', type: 'tel', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'cidade', label: 'Cidade', type: 'text', required: true },
] as const

export function EnrollmentForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="rounded-xl border border-border bg-secondary/60 p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-6 w-6" />
        </span>
        <h4 className="mt-4 text-lg font-semibold text-foreground">Inscrição recebida!</h4>
        <p className="mt-2 text-sm text-muted-foreground">
          Obrigado pelo interesse. Em breve entraremos em contato pelo WhatsApp ou email informado.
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
      className="grid gap-4 sm:grid-cols-2"
    >
      {FIELDS.map((field) => (
        <div key={field.name} className="flex flex-col gap-1.5">
          <label htmlFor={`enroll-${field.name}`} className="text-sm font-medium text-foreground">
            {field.label}
          </label>
          <input
            id={`enroll-${field.name}`}
            name={field.name}
            type={field.type}
            required={field.required}
            className="rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
          />
        </div>
      ))}

      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="enroll-mensagem" className="text-sm font-medium text-foreground">
          Mensagem
        </label>
        <textarea
          id="enroll-mensagem"
          name="mensagem"
          rows={4}
          className="resize-none rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-petrol sm:col-span-2 sm:justify-self-start"
      >
        Enviar inscrição
      </button>
    </form>
  )
}
