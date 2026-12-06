import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

type DialogProps = {
  open: boolean
  onClose: () => void
  /** id do título dentro do conteúdo (acessibilidade). */
  labelledBy: string
  children: ReactNode
}

/** <dialog> nativo: ESC, foco preso, backdrop com blur. Fecha ao clicar fora do painel. */
export function Dialog({ open, onClose, labelledBy, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      // depois do showModal: fechado (display: none) o scroll não pode ser alterado
      bodyRef.current?.scrollTo({ top: 0 })
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar"
        className="glass absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-pill text-text-2 transition-colors hover:text-text"
      >
        <X size={16} />
      </button>
      <div ref={bodyRef} className="dialog-body">
        {children}
      </div>
    </dialog>
  )
}
