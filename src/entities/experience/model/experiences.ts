import { AUTAZA_STACK } from '@/shared/config'
import type { Experiencia } from './types'

/* Fonte: currículo 2026, ajustado pelo Pedro em 06/12/2026 (na Autaza não usa Java, Spring Boot nem microsserviços). */
export const experiencias: Experiencia[] = [
  {
    id: 'autaza',
    empresa: 'Autaza',
    cargo: 'Desenvolvedor de Software Júnior',
    periodo: 'abr/2026 – atual',
    atual: true,
    foco: 'Visão computacional',
    atividades: [
      'Planejamento e desenvolvimento de software em Python, criação de novas funcionalidades e refatoração de código aplicando princípios SOLID.',
      'Treinamento de redes neurais e soluções de visão computacional.',
      'Automação de processos.',
      'Desenvolvimento de interfaces web com React.',
      'Implementação de comunicação em tempo real com os protocolos WebSocket e WebRTC.',
    ],
    stack: AUTAZA_STACK.map((tech) => tech.id),
  },
  {
    id: 'nestle',
    empresa: 'Nestlé CPW',
    cargo: 'Jovem Aprendiz',
    periodo: '2020 – 2022',
    atividades: [
      'Auxílio na área técnica: montagem de redes LAN e WAN e manutenção de computadores e notebooks.',
    ],
    stack: [],
  },
]
