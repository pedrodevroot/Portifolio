/** Links do menu (âncoras da one-page). */
export const NAV_LINKS = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'stack', label: 'Stack' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'formacao', label: 'Formação' },
] as const

/** Ordem das seções na página (ids das âncoras e do scroll-spy). */
export const SECTION_IDS = [
  'inicio',
  'sobre',
  'experiencia',
  'projetos-profissionais',
  'stack',
  'projetos',
  'formacao',
  'contato',
] as const

export type SectionId = (typeof SECTION_IDS)[number]
