/* Fonte: curriculo-pedro-lucas-2026.pdf + instrução do Pedro ("dev júnior na Autaza").
   Telefone fica só no PDF do currículo — não exibir na página. */
export const profile = {
  nome: 'Pedro Lucas dos Santos',
  nomeCurto: 'Pedro Lucas',
  iniciais: 'PL',
  cargo: 'Desenvolvedor de Software Júnior',
  empresa: 'Autaza',
  desde: 'abr/2026',
  foco: 'Visão computacional',
  localizacao: 'Caçapava – SP',
  email: 'pedrodev.root@gmail.com',
  github: 'https://github.com/pedrodevroot',
  githubUser: 'pedrodevroot',
  linkedin: 'https://www.linkedin.com/in/pedro-lucas-76870237b/',
  cv: '/cv.pdf',
  /** Nome sugerido ao baixar o PDF (atributo download). */
  cvNome: 'curriculo-pedro-lucas-2026.pdf',
  foto: '/assets/img/perfil-320.jpg',
  objetivo:
    'Atuar como Desenvolvedor, com foco em desenvolvimento backend e full stack, aplicando boas práticas de arquitetura para entregar soluções escaláveis e de qualidade.',
  idiomas: [
    { idioma: 'Português', nivel: 'Nativo' },
    { idioma: 'Inglês', nivel: 'Intermediário' },
  ],
} as const
