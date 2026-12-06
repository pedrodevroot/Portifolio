import type { ProjetoAPI } from './types'

/*
 * Projetos na ordem da tela (mais recentes primeiro). Fontes: README, commits e código de cada repositório
 * (lidos em 02/12/2026). "semestre" = semestre do ano (1º = fev–jun, 2º = ago–dez).
 * Hard skills e soft skills (STAR) são autoavaliação: só preencha com dados do Pedro; vazio esconde a seção.
 */
export const projetos: ProjetoAPI[] = [
  {
    slug: 'newelog',
    nome: 'Newelog — Motoristas Agregados',
    resumo: 'Plataforma para controlar motoristas agregados: viagens, disponibilidade e rentabilidade das operações.',
    semestre: 2,
    ano: 2026,
    empresaParceira: 'Newelog (transportadora)',
    tipo: 'Web',
    papeis: ['Desenvolvedor'],
    capa: '/assets/img/newelog.jpg',
    destaque: true,
    problema:
      'A transportadora não tinha uma visão consolidada dos motoristas agregados: não sabia com facilidade quais ' +
      'eram os mais utilizados, quais estavam disponíveis para novas viagens nem quais operações davam o melhor ' +
      'retorno financeiro. Sem relacionar viagens, disponibilidade e rentabilidade, ficava difícil direcionar as ' +
      'viagens e evitar a ociosidade da frota.',
    solucao:
      'Plataforma web que cruza as viagens de cada motorista, a disponibilidade para novas operações e o retorno ' +
      'de cada viagem. O operador vê numa tela quem está livre e importa o manifesto para registrar as viagens; o ' +
      'gestor acompanha a utilização, recebe alertas de baixa utilização e compara a rentabilidade por motorista ' +
      'e por tipo de veículo.',
    tecnologias: [
      { nome: 'Java + Spring Boot', finalidade: 'microsserviços de autenticação, operação e relatórios', onde: 'back-end' },
      { nome: 'PostgreSQL', finalidade: 'persistência de motoristas, viagens e custos', onde: 'banco relacional' },
      { nome: 'React + TypeScript', finalidade: 'telas do operador e do gestor, organizadas em FSD', onde: 'front-end' },
      { nome: 'Vite', finalidade: 'build e servidor de desenvolvimento', onde: 'front-end' },
      { nome: 'Docker', finalidade: 'um contêiner por serviço, orquestrados com Docker Compose', onde: 'infraestrutura' },
      { nome: 'Gradle', finalidade: 'build e testes dos serviços Java', onde: 'back-end' },
    ],
    contribuicoes: [
      'Criei a estrutura inicial do front-end em Feature-Sliced Design (FSD).',
      'Refatorei a arquitetura do projeto para microsserviços em Docker.',
      'Implementei o alerta de motoristas com baixa utilização: endpoint no back-end, aviso no sino e destaque da ' +
        'frequência na tela de motoristas.',
      'Entreguei de ponta a ponta o histórico de viagens por motorista: índices no banco, consulta paginada por CPF ' +
        'ou nome, endpoint com status derivado e permissão para o operador, e o modal com "carregar mais", ' +
        'tratamento de estados e foco preso — tudo coberto por testes.',
    ],
    hardSkills: [],
    softSkills: [],
    links: { github: 'https://github.com/pedrodevroot/API-Logistica' },
  },
  {
    slug: 'bot-estoque',
    nome: 'Bot de Estoque — Text-to-SQL',
    resumo: 'Bot do Telegram que responde perguntas sobre o estoque, por texto ou áudio, gerando SQL com IA.',
    semestre: 2,
    ano: 2026,
    empresaParceira: 'FATEC · Interação Humano-Computador',
    tipo: 'Bot',
    papeis: ['Desenvolvedor'],
    capa: '/assets/img/ihc.jpg',
    destaque: false,
    problema:
      'A proposta era consultar o estoque de uma loja fazendo perguntas em linguagem natural — por texto ou por ' +
      'áudio, direto no Telegram — sem precisar saber SQL e sem deixar que o modelo de linguagem executasse ' +
      'comandos perigosos no banco de dados.',
    solucao:
      'Um bot do Telegram recebe a pergunta (o áudio é transcrito com o Whisper) e um módulo DSPy gera o SQL a ' +
      'partir do esquema do banco, usando um modelo de linguagem local. Antes de executar, o SQL passa por ' +
      'checagens: precisa ser um único SELECT e é testado num SQLite em memória. A consulta só chega ao estoque ' +
      'por uma API FastAPI somente leitura, e o gerador é otimizado com o GEPA a partir de perguntas de exemplo.',
    tecnologias: [
      { nome: 'Python', finalidade: 'bot, gerador de SQL e API', onde: 'back-end' },
      { nome: 'DSPy', finalidade: 'geração de SQL (Text-to-SQL) e otimização com GEPA', onde: 'IA' },
      { nome: 'LLM local (Gemma)', finalidade: 'modelo de linguagem padrão, via API compatível com a OpenAI', onde: 'IA' },
      { nome: 'Whisper', finalidade: 'transcrição das mensagens de voz', onde: 'IA' },
      { nome: 'pyTelegramBotAPI', finalidade: 'integração com o Telegram', onde: 'bot' },
      { nome: 'FastAPI', finalidade: 'API somente leitura do estoque', onde: 'back-end' },
      { nome: 'SQLite', finalidade: 'banco do estoque e validação do SQL em memória', onde: 'banco de dados' },
    ],
    contribuicoes: [
      'Separei o bot do Telegram e o servidor do estoque em arquivos e responsabilidades distintas.',
      'Encapsulei o estoque numa API FastAPI: o bot só chega ao banco por ela, em modo somente leitura.',
      'Adicionei ao gerador a validação do SQL antes da execução.',
    ],
    hardSkills: [],
    softSkills: [],
    links: { github: 'https://github.com/pedrodevroot/IHC' },
  },
  {
    slug: 'akaer',
    nome: 'Akaer — Normas Aeronáuticas',
    resumo:
      'Signa: plataforma web para centralizar, buscar e versionar normas aeronáuticas, com chatbot de consulta (RAG).',
    semestre: 1,
    ano: 2026,
    empresaParceira: 'Akaer (engenharia aeroespacial e defesa)',
    tipo: 'Web',
    papeis: ['Product Owner'],
    capa: '/assets/img/akaer-api.png',
    destaque: true,
    problema:
      'A Akaer, empresa de engenharia aeroespacial e defesa, lida com um grande volume de requisitos ' +
      'normativos aeronáuticos vindos de diferentes órgãos. Essas normas ficavam dispersas e difíceis de ' +
      'buscar, sem histórico das versões nem registro de quem alterou o quê. Para os engenheiros, localizar ' +
      'a norma certa — pelo código, órgão, categoria ou palavra-chave — e ter certeza de qual versão valia ' +
      'era um processo lento, e a falta de níveis de acesso comprometia a rastreabilidade e a confiabilidade.',
    solucao:
      'Plataforma web com diferentes níveis de permissão (administrador, engenheiro, checker, operador) que ' +
      'centraliza, organiza e correlaciona os requisitos normativos. Permite filtrar e buscar normas por ' +
      'órgão, código, categoria e palavra-chave, gerenciar as peças relacionadas, solicitar e aprovar novas ' +
      'normas e manter o histórico de versões e de alterações, garantindo rastreabilidade. Um microsserviço ' +
      'de RAG alimenta um chatbot que responde dúvidas sobre as normas e mostra as fontes.',
    tecnologias: [
      { nome: 'React + Vite', finalidade: 'interface e telas por perfil de acesso', onde: 'front-end' },
      { nome: 'Node.js + Express', finalidade: 'API REST e regras de negócio', onde: 'back-end' },
      { nome: 'TypeScript', finalidade: 'tipagem do front-end e do back-end', onde: 'front-end / back-end' },
      { nome: 'Prisma', finalidade: 'ORM e modelagem do banco', onde: 'acesso a dados' },
      { nome: 'MySQL', finalidade: 'persistência de normas, versões e histórico', onde: 'banco relacional' },
      { nome: 'FastAPI + ChromaDB', finalidade: 'microsserviço de RAG do chatbot de consulta às normas', onde: 'IA' },
      { nome: 'Docker', finalidade: 'containerização dos serviços com Docker Compose', onde: 'infraestrutura' },
      { nome: 'AWS', finalidade: 'hospedagem do ambiente', onde: 'infraestrutura' },
    ],
    contribuicoes: [
      'Como Product Owner, traduzi as necessidades da Akaer em um backlog de produto com 21 user stories priorizadas.',
      'Defini os critérios de aceitação (DoR/DoD) e priorizei as histórias por valor de negócio junto ao time.',
      'Conduzi o alinhamento com o cliente (Akaer) e validei as entregas ao final de cada sprint.',
      'Organizei o backlog em 3 sprints, equilibrando gestão de normas, busca/filtros e controle de acesso/histórico.',
      'Na reta final (jun/2026), também programei: marca d’água nos downloads, migração de categorias e peças para ' +
        'o back-end, correção do visualizador de PDF e refatorações do projeto e da API.',
    ],
    hardSkills: [
      { tech: 'Scrum / Product Owner', nivel: 'Com autonomia' },
      { tech: 'Node.js', nivel: 'Com autonomia' },
      { tech: 'Prisma', nivel: 'Com autonomia' },
      { tech: 'React', nivel: 'Com autonomia' },
      { tech: 'MySQL', nivel: 'Com autonomia' },
    ],
    softSkills: [
      {
        competencia: 'Gestão de produto & comunicação',
        situacao:
          'Como PO, precisava alinhar as expectativas da Akaer (cliente externo) com a capacidade do time em 3 sprints.',
        acao:
          'Priorizei o backlog por valor de negócio, defini critérios de aceitação e mediei as decisões entre cliente e time.',
        resultado:
          'As 3 sprints foram concluídas e o escopo essencial (gestão, busca e controle de acesso de normas) foi entregue.',
      },
    ],
    links: {
      github: 'https://github.com/janosystime/Janosys-Project-1-Akaer/tree/dev-2',
      demo: 'https://janosys-aeroespacial.vercel.app',
    },
  },
  {
    slug: 'janosys',
    nome: 'Janosys — Censo SJC',
    resumo: 'Plataforma web de visualização dos dados do Censo 2022 de São José dos Campos.',
    semestre: 2,
    ano: 2025,
    empresaParceira: 'Prefeitura de São José dos Campos',
    tipo: 'Web',
    papeis: ['Desenvolvedor'],
    capa: '/assets/img/janosys.jpg',
    destaque: true,
    problema:
      'A Secretaria de Planejamento Urbano precisa distribuir os recursos financeiros entre as regiões ' +
      'da cidade, mas os dados do Censo 2022 de São José dos Campos chegam em formato bruto, dispersos e ' +
      'difíceis de interpretar. Sem uma forma de cruzar população por região e faixa etária, decisões ' +
      'como onde construir creches, UBS ou unidades de atendimento geriátrico ficavam apoiadas em dados ' +
      'pouco acessíveis — e a própria população não tinha como consultar essas informações.',
    solucao:
      'Aplicação web que consome os dados tratados do Censo 2022 e os apresenta em gráficos dinâmicos, ' +
      'com filtros por região e por faixa etária. Uma API em Flask serve os dados já processados em ' +
      'Pandas, e os painéis em Plotly dão suporte à tomada de decisão dos agentes públicos e permitem ' +
      'à sociedade civil consultar o panorama da cidade.',
    tecnologias: [
      { nome: 'Python', finalidade: 'processamento e análise dos dados do censo', onde: 'back-end / análise' },
      { nome: 'Pandas', finalidade: 'limpeza e agregação dos dados', onde: 'análise (Google Colab)' },
      { nome: 'Flask', finalidade: 'API que serve os dados já tratados', onde: 'back-end' },
      { nome: 'Plotly', finalidade: 'geração dos gráficos dinâmicos', onde: 'visualização' },
      { nome: 'JavaScript', finalidade: 'interatividade dos painéis', onde: 'front-end' },
      { nome: 'HTML & CSS', finalidade: 'interface dos dashboards', onde: 'front-end' },
      { nome: 'Docker', finalidade: 'containerização da aplicação', onde: 'infraestrutura' },
      { nome: 'AWS', finalidade: 'hospedagem do ambiente', onde: 'infraestrutura' },
    ],
    contribuicoes: [
      'Atuei no Dev Team desenvolvendo os painéis de dados e a interatividade dos gráficos no front-end.',
      'Implementei os filtros por região e por faixa etária sobre os dados do censo.',
      'Integrei o front-end à API Flask que serve os dados tratados em Pandas.',
      'Participei das cerimônias Scrum (planning poker, dailies) ao longo das 3 sprints, versionando via Git.',
    ],
    hardSkills: [
      { tech: 'Python', nivel: 'Com autonomia' },
      { tech: 'JavaScript', nivel: 'Com autonomia' },
      { tech: 'Pandas', nivel: 'Com ajuda' },
      { tech: 'Flask', nivel: 'Com autonomia' },
      { tech: 'Plotly', nivel: 'Com ajuda' },
      { tech: 'Docker', nivel: 'Com autonomia' },
    ],
    softSkills: [
      {
        competencia: 'Trabalho em equipe (Scrum)',
        situacao:
          'Primeiro Projeto Integrado da Fatec, com o time dividido entre front-end e back-end e entrega em 3 sprints.',
        acao:
          'Integrei minha parte do front-end com o trabalho do back-end via Git e alinhei as entregas nas cerimônias do Scrum.',
        resultado:
          'As 3 sprints foram concluídas no prazo e o produto foi apresentado na Feira de Soluções em dez/2025.',
      },
    ],
    links: {
      github: 'https://github.com/janosystime/Janosys-Project',
      demo: 'https://janosysapi1.vercel.app',
    },
  },
]
