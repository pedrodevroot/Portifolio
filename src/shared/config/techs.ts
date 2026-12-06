import type { LucideIcon } from 'lucide-react'
import {
  Axis3d,
  Blocks,
  Boxes,
  BrainCircuit,
  Cable,
  Cloud,
  Database,
  FileSpreadsheet,
  Layers,
  Monitor,
  Repeat,
  ScanEye,
  ScrollText,
  ShieldCheck,
  SquareCode,
  SquareKanban,
  Workflow,
} from 'lucide-react'
import type { SimpleIcon } from 'simple-icons'
import {
  siBlack,
  siDocker,
  siFastapi,
  siGit,
  siGithub,
  siGitlab,
  siKalilinux,
  siLinux,
  siMongodb,
  siOpenjdk,
  siPostgresql,
  siPydantic,
  siPytest,
  siPython,
  siReact,
  siRedis,
  siSpringboot,
  siTypescript,
  siUv,
  siWebrtc,
} from 'simple-icons'

/*
 * Registro único das tecnologias (fonte: currículo 2026).
 * - Ícones de marca: simple-icons (nomes conferidos na v16.39.0).
 * - Sem logo oficial no simple-icons → ícone lucide (Java usa o logo do OpenJDK).
 * - Logo que é só texto fica ilegível em 16–18px → ícone lucide + cor da marca:
 *   Siemens NX (siSiemens é o letreiro "SIEMENS") e MySQL (siMysql traz o texto "MySQL").
 * - ATENÇÃO: `siNx` é o build system Nx, NÃO o Siemens NX.
 * - autaza: true = usada na Autaza (confirmado pelo Pedro em 02/12/2026).
 *   Em 06/12/2026 o Pedro tirou Java, Spring Boot e microsserviços (usa em projetos pessoais).
 */

export type TechCategory =
  | 'linguagens'
  | 'frameworks'
  | 'dados'
  | 'tempo-real'
  | 'ia'
  | 'arquitetura'
  | 'ferramentas'
  | 'sistemas'
  | 'metodologias'

export type TechIconRef =
  | { kind: 'simple'; icon: SimpleIcon }
  | { kind: 'lucide'; icon: LucideIcon }

interface TechDef {
  label: string
  category: TechCategory
  icon: TechIconRef
  autaza?: boolean
  /** Cor de marca manual (quando o simple-icons não serve). */
  brand?: string
}

const si = (icon: SimpleIcon): TechIconRef => ({ kind: 'simple', icon })
const lu = (icon: LucideIcon): TechIconRef => ({ kind: 'lucide', icon })

const DEFS = {
  // Linguagens
  java: { label: 'Java', category: 'linguagens', icon: si(siOpenjdk), brand: '#E76F00' },
  python: { label: 'Python', category: 'linguagens', icon: si(siPython), autaza: true },
  typescript: { label: 'TypeScript', category: 'linguagens', icon: si(siTypescript), autaza: true },
  // Frameworks e bibliotecas
  'spring-boot': { label: 'Spring Boot', category: 'frameworks', icon: si(siSpringboot) },
  react: { label: 'React', category: 'frameworks', icon: si(siReact), autaza: true },
  fastapi: { label: 'FastAPI', category: 'frameworks', icon: si(siFastapi), autaza: true },
  pydantic: { label: 'Pydantic', category: 'frameworks', icon: si(siPydantic), autaza: true },
  nxopen: { label: 'NXOpen (Siemens NX)', category: 'frameworks', icon: lu(Axis3d), brand: '#009999', autaza: true },
  // Bancos de dados
  postgresql: { label: 'PostgreSQL', category: 'dados', icon: si(siPostgresql), autaza: true },
  mysql: { label: 'MySQL', category: 'dados', icon: lu(Database), brand: '#4479A1', autaza: true },
  mongodb: { label: 'MongoDB', category: 'dados', icon: si(siMongodb), autaza: true },
  redis: { label: 'Redis', category: 'dados', icon: si(siRedis), autaza: true },
  // Tempo real
  websocket: { label: 'WebSocket', category: 'tempo-real', icon: lu(Cable), autaza: true },
  webrtc: { label: 'WebRTC', category: 'tempo-real', icon: si(siWebrtc), autaza: true },
  // Visão computacional e automação
  'visao-computacional': { label: 'Visão computacional', category: 'ia', icon: lu(ScanEye), autaza: true },
  'redes-neurais': { label: 'Redes neurais', category: 'ia', icon: lu(BrainCircuit), autaza: true },
  automacao: { label: 'Automação de processos', category: 'ia', icon: lu(Workflow), autaza: true },
  // Arquitetura
  microsservicos: { label: 'Microsserviços', category: 'arquitetura', icon: lu(Boxes) },
  solid: { label: 'Princípios SOLID', category: 'arquitetura', icon: lu(Blocks), autaza: true },
  camadas: { label: 'Arquitetura em camadas', category: 'arquitetura', icon: lu(Layers), autaza: true },
  // Ferramentas e DevOps
  'gitlab-ci': { label: 'GitLab CI', category: 'ferramentas', icon: si(siGitlab), autaza: true },
  docker: { label: 'Docker', category: 'ferramentas', icon: si(siDocker), autaza: true },
  aws: { label: 'AWS', category: 'ferramentas', icon: lu(Cloud), autaza: true },
  uv: { label: 'uv', category: 'ferramentas', icon: si(siUv), autaza: true },
  pytest: { label: 'pytest', category: 'ferramentas', icon: si(siPytest), autaza: true },
  pylint: { label: 'pylint', category: 'ferramentas', icon: lu(ShieldCheck), autaza: true },
  black: { label: 'black', category: 'ferramentas', icon: si(siBlack), autaza: true },
  loguru: { label: 'Loguru', category: 'ferramentas', icon: lu(ScrollText), autaza: true },
  git: { label: 'Git', category: 'ferramentas', icon: si(siGit) },
  github: { label: 'GitHub', category: 'ferramentas', icon: si(siGithub) },
  vscode: { label: 'VS Code', category: 'ferramentas', icon: lu(SquareCode) },
  office: { label: 'Pacote Office', category: 'ferramentas', icon: lu(FileSpreadsheet) },
  // Sistemas operacionais
  linux: { label: 'Linux', category: 'sistemas', icon: si(siLinux) },
  'kali-linux': { label: 'Kali Linux', category: 'sistemas', icon: si(siKalilinux) },
  windows: { label: 'Windows', category: 'sistemas', icon: lu(Monitor) },
  // Metodologias ágeis
  scrum: { label: 'Scrum', category: 'metodologias', icon: lu(Repeat) },
  kanban: { label: 'Kanban', category: 'metodologias', icon: lu(SquareKanban) },
} satisfies Record<string, TechDef>

export type TechId = keyof typeof DEFS

export interface Tech extends TechDef {
  id: TechId
  /** Cor da marca no hover, só quando tem contraste no tema claro / escuro. */
  brandLight?: string
  brandDark?: string
}

function luminance(hex: string): number {
  const value = parseInt(hex.replace('#', ''), 16)
  const [r, g, b] = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map((channel) => {
    const c = channel / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function withBrand(id: TechId, def: TechDef): Tech {
  const raw = def.brand ?? (def.icon.kind === 'simple' ? `#${def.icon.icon.hex}` : undefined)
  if (!raw) return { ...def, id }
  const lum = luminance(raw)
  return {
    ...def,
    id,
    brandLight: lum <= 0.45 ? raw : undefined,
    brandDark: lum >= 0.12 ? raw : undefined,
  }
}

export const TECHS: Tech[] = (Object.keys(DEFS) as TechId[]).map((id) => withBrand(id, DEFS[id]))

const BY_ID = new Map(TECHS.map((tech) => [tech.id, tech]))

export function getTech(id: TechId): Tech {
  const tech = BY_ID.get(id)
  if (!tech) throw new Error(`Tecnologia desconhecida: ${id}`)
  return tech
}

/** Tudo o que é usado na Autaza (ordem do registro). */
export const AUTAZA_STACK: Tech[] = TECHS.filter((tech) => tech.autaza)

export const TECH_CATEGORIES: ReadonlyArray<{ id: TechCategory; label: string }> = [
  { id: 'linguagens', label: 'Linguagens' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'dados', label: 'Bancos de dados' },
  { id: 'tempo-real', label: 'Tempo real' },
  { id: 'ia', label: 'Visão computacional & automação' },
  { id: 'arquitetura', label: 'Arquitetura' },
  { id: 'ferramentas', label: 'Ferramentas & DevOps' },
  { id: 'sistemas', label: 'Sistemas operacionais' },
  { id: 'metodologias', label: 'Metodologias ágeis' },
]

export const techsByCategory = (category: TechCategory): Tech[] =>
  TECHS.filter((tech) => tech.category === category)
