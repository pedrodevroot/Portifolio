import type { TechId } from '@/shared/config'

export interface Experiencia {
  id: string
  empresa: string
  cargo: string
  periodo: string
  atual?: boolean
  /** Foco atual exibido em destaque (ex.: "Visão computacional"). */
  foco?: string
  atividades: string[]
  stack: TechId[]
}
