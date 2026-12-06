import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/shared/ui'

type CopyEmailButtonProps = {
  email: string
  className?: string
}

/** Copia o e-mail e mostra "E-mail copiado!" por 2s. Sem acesso à área de transferência, abre o mailto. */
export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <Button variant="glass" onClick={copy} className={className}>
      {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
      <span aria-live="polite">{copied ? 'E-mail copiado!' : 'Copiar e-mail'}</span>
    </Button>
  )
}
