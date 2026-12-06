import type { ProjetoAPI } from './types'

/*
 * Projetos profissionais (com cliente e pagos): o plugin do Siemens NX (Autaza para a GM) e os freelas.
 * Textos do Pedro (06/12/2026), literais. Plugin NX e Studio Barber são código fechado de cliente:
 * sem link de GitHub (links: {}), então o modal não mostra botão de repositório.
 */
export const projetosProfissionais: ProjetoAPI[] = [
  {
    slug: 'plugin-nx',
    nome: 'Plugin de inspeção automática de superfícies Classe A no Siemens NX',
    resumo:
      'Desenvolvi um plugin em Python/NXOpen que roda dentro do Siemens NX. O especialista para de operar o ' +
      'software e passa a fazer só o julgamento técnico.',
    empresaParceira: 'Autaza para a General Motors',
    selo: 'Autaza · GM',
    tipo: 'Plugin',
    papeis: ['Desenvolvedor'],
    capa: '/assets/img/plugin-nx.jpg',
    problema:
      'Na GM, as superfícies Classe A (as peças visíveis do carro, como capô, painel e retrovisor) precisam ser ' +
      'perfeitas: sem degraus, quinas ou ondulações que apareçam no reflexo da pintura. Hoje os especialistas ' +
      'checam isso à mão dentro do NX. Eles aplicam cada análise uma por uma (continuidade G0/G1/G2/G3, curvatura ' +
      'gaussiana, reflexão zebra, pente de curvatura), ajustam parâmetros, giram a peça, tiram prints e montam o ' +
      'relatório. O processo é lento e repetitivo, e o resultado muda conforme quem inspeciona. Não sobra registro ' +
      'padronizado do que foi visto.',
    solucao: [
      'Desenvolvi um plugin em Python/NXOpen que roda dentro do Siemens NX. Com uma seleção de faces e um clique, ele:',
      {
        itens: [
          {
            texto:
              'mede a continuidade nas bordas (G0/G1 com tolerâncias da GM, e G2/G3 com ranking das piores bordas e ' +
              'pente de curvatura);',
          },
          {
            texto:
              'detecta ilhas de curvatura gaussiana e aplica a reflexão zebra na configuração padrão da GM, com as ' +
              'listras "andando" sobre a peça;',
          },
          { texto: 'fotografa cada achado em vistas padronizadas;' },
          {
            texto:
              'gera um relatório HTML offline, bilíngue (EN/PT), em que o especialista revisa as fotos em carrossel e ' +
              'marca cada achado como Defeito ou Design.',
          },
        ],
      },
      'O botão Run Full Inspection roda todas as análises em sequência, sem janelas, e entrega um relatório ' +
        'consolidado. Se uma análise falhar, as outras continuam. O especialista para de operar o software e passa a ' +
        'fazer só o julgamento técnico.',
    ],
    tecnologias: [],
    tecnologiasTexto: {
      titulo: 'Stack e contexto',
      trechos: [
        'Python, NXOpen/UF API, HTML/JS offline e testes automatizados com o NX simulado (mais de 400). O projeto ' +
          'dura 34 semanas e tem 5 gates aprovados pelos especialistas da GM.',
      ],
    },
    contribuicoes: [],
    hardSkills: [],
    softSkills: [],
    links: {},
  },
  {
    slug: 'studio-barber-gestao',
    nome: 'Studio Barber — Sistema de Gestão',
    resumo:
      'Sistema web feito sob medida para uma barbearia com três barbeiros. Ele substitui um aplicativo pago e ' +
      'genérico que não acompanhava o jeito de trabalhar da casa. Junta agenda, carteira de clientes, catálogo de ' +
      'serviços, estoque, mensalidades, fechamento de atendimento, comissões e relatórios financeiros num só lugar, ' +
      'com as regras da própria barbearia. É um projeto com cliente real: o sistema é usado no balcão, todos os ' +
      'dias, por quem atende.',
    empresaParceira: 'Freelance · barbearia',
    selo: 'Freela',
    tipo: 'Web',
    papeis: ['Desenvolvedor'],
    capa: '/assets/img/studio-barber-gestao.jpg',
    problema:
      'A barbearia já usava um aplicativo de gestão pago, mas ele era feito para qualquer barbearia, e não para ' +
      'esta. A equipe pagava a mensalidade e ainda precisava adaptar o próprio fluxo ao aplicativo.',
    solucao:
      'Em vez de adaptar a barbearia ao sistema, o sistema foi construído em volta da barbearia. Cada regra de ' +
      'negócio foi decidida junto com o dono, e os pedidos feitos durante o uso entraram como novas entregas.',
    tecnologias: [],
    tecnologiasTexto: {
      titulo: 'Tecnologias',
      trechos: [
        {
          itens: [
            { rotulo: 'Backend', texto: 'Python, FastAPI, Pydantic, Peewee ORM, PostgreSQL (Supabase), uv, Loguru' },
            { rotulo: 'Frontend', texto: 'React 19, TypeScript, Vite, Tailwind CSS v4, Zustand, Axios' },
            {
              rotulo: 'Arquitetura',
              texto:
                'backend em camadas (routers, services, repositories e models) e frontend em Feature-Sliced Design',
            },
            {
              rotulo: 'Qualidade',
              texto:
                'Pytest com testes unitários, de integração e de API. Os testes rodam num Postgres isolado em ' +
                'Docker, com uma trava que recusa conexão com o banco de produção.',
            },
            {
              rotulo: 'Entrega',
              texto:
                'um único container Docker multi-stage. O Node gera o build do React, e o Python serve a API e o ' +
                'front na mesma origem.',
            },
            {
              rotulo: 'Processo',
              texto: 'user stories e sub-issues no GitHub, com o fluxo de branches sub-issue → US → develop → main',
            },
          ],
        },
      ],
    },
    contribuicoes: [],
    hardSkills: [],
    softSkills: [],
    links: {},
  },
  {
    slug: 'andrafer',
    nome: 'Andrafer — Captação de Leads',
    resumo: 'Landing page de captação de leads via WhatsApp e e-mail para uma empresa de ferragens.',
    semestre: 1,
    ano: 2026,
    empresaParceira: 'Freelance · empresa de ferragens',
    selo: 'Freela',
    tipo: 'Web',
    papeis: ['Desenvolvedor'],
    capa: '/assets/img/andrafer.jpg',
    destaque: true,
    problema:
      'Uma empresa que vende ferragens não tinha uma forma eficiente de captar e centralizar os clientes ' +
      'interessados (leads) vindos da internet. Os contatos chegavam por canais dispersos e acabavam se ' +
      'perdendo, sem um caminho rápido para iniciar a conversa no WhatsApp ou dar sequência por e-mail — ' +
      'o que significava oportunidades de venda desperdiçadas.',
    solucao:
      'Landing page que captura os dados dos interessados por meio de um formulário e os direciona ' +
      'automaticamente para o WhatsApp e o e-mail da empresa, criando um canal de contato direto e ' +
      'centralizando os leads em um só fluxo.',
    tecnologias: [
      { nome: 'JavaScript', finalidade: 'lógica do formulário e validações', onde: 'front-end' },
      { nome: 'HTML & CSS', finalidade: 'estrutura e estilo da landing page', onde: 'front-end' },
      { nome: 'WhatsApp (wa.me)', finalidade: 'envio do lead direto para a conversa', onde: 'integração' },
      { nome: 'E-mail', finalidade: 'encaminhamento dos leads para a empresa', onde: 'integração' },
    ],
    contribuicoes: [
      'Projeto freelance desenvolvido de ponta a ponta, do levantamento de requisitos com o cliente à entrega.',
      'Desenvolvi a landing page e o formulário de captação de leads.',
      'Implementei a integração que direciona os leads automaticamente para o WhatsApp e o e-mail da empresa.',
    ],
    hardSkills: [
      { tech: 'JavaScript', nivel: 'Com autonomia' },
      { tech: 'HTML & CSS', nivel: 'Com autonomia' },
    ],
    softSkills: [
      {
        competencia: 'Autonomia & comunicação com o cliente',
        situacao:
          'Projeto freelance em que lidei diretamente com o cliente (empresa de ferragens), sem um time por trás.',
        acao:
          'Levantei os requisitos junto ao cliente e conduzi todo o desenvolvimento e a entrega de forma autônoma.',
        resultado:
          'A empresa passou a receber os leads de forma centralizada e com contato direto via WhatsApp e e-mail.',
      },
    ],
    links: { github: 'https://github.com/pedrodevroot/AndraFer-project' },
  },
]
