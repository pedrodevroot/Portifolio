export interface Formacao {
  curso: string
  instituicao: string
  periodo: string
  status: 'Em andamento' | 'Concluído'
}

export interface Certificado {
  nome: string
  instituicao: string
  ano: number
  cargaHoraria?: string
  arquivo?: string
}

export interface Evento {
  nome: string
  tipo: 'Hackathon' | 'Maratona' | 'Palestra' | 'Workshop' | 'Feira' | 'Congresso'
  ano: number
  descricao: string
}

export interface Producao {
  titulo: string
  tipo: 'TCC' | 'Artigo' | 'Relatório Técnico' | 'Pesquisa'
  ano: number
  resumo: string
  link?: string
}
