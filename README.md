# Portfólio — Pedro Lucas (one-page)

Portfólio em uma única tela: **React 19 + TypeScript + Vite + Tailwind CSS v4**, organizado em
**Feature-Sliced Design (FSD)**. Visual e animações inspirados em [openbot.run](https://openbot.run/pt), com as cores
do portfólio: tema claro (branco + verde) e escuro (preto + verde), trocados no botão do topo.

Conteúdo baseado no currículo 2026: desenvolvedor de software júnior na **Autaza** (visão computacional), a stack usada
na Autaza, o **plugin para o Siemens NX** em desenvolvimento e os projetos da FATEC e freelas.

## Como rodar

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b + vite build → dist/
npm run preview    # http://localhost:4173/Portifolio/  (mesmo caminho do GitHub Pages)
npm run lint       # ESLint
npm run lint:fsd   # regras de importação do FSD (scripts/check-fsd.mjs)
```

## Estrutura (FSD)

```
src/
├── app/        main.tsx, App.tsx (ThemeProvider + página) e styles/index.css (design system)
├── pages/      home → a única tela: monta os widgets na ordem das seções
├── widgets/    blocos da página: site-header, hero, about, experience, professional-projects, stack,
│               projects, education, contact-cta, site-footer
├── features/   ações do usuário: toggle-theme, copy-email, project-details (modal do case)
├── entities/   dados de domínio: profile, experience, education, project (+ ProjectCard)
└── shared/     config (tecnologias, links do menu), lib (hooks e utilitários) e ui (botões, seção, modal…)
```

Regras: cada camada só importa as de baixo (`app → pages → widgets → features → entities → shared`); de fora, um
slice é importado só pelo `index.ts` (ex.: `@/entities/project`); `shared` por segmento (`@/shared/ui`); dentro do
próprio slice, import relativo. `npm run lint:fsd` confere tudo isso.

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| Nome, cargo, empresa, links, e-mail, CV, idiomas | `src/entities/profile/model/profile.ts` |
| Experiências (atividades e stack) | `src/entities/experience/model/experiences.ts` |
| Projetos profissionais (Plugin NX, Studio Barber, Andrafer) | `src/entities/project/model/professional-projects.ts` |
| Projetos acadêmicos (cases) e capas (`public/assets/img`) | `src/entities/project/model/projects.ts` |
| Formação, certificados, eventos, produções | `src/entities/education/model/education.ts` |
| Tecnologias, ícones e o que é usado na Autaza (`autaza: true`) | `src/shared/config/techs.ts` |
| Itens do menu e ordem das seções | `src/shared/config/site.ts` |
| Cores, tipografia e animações | `src/app/styles/index.css` |

Ícones das tecnologias: [simple-icons](https://simpleicons.org) (marcas) e [lucide](https://lucide.dev) (quando não há
logo legível em 16–18px).

## Deploy

- **GitHub Pages** (`.github/workflows/deploy.yml`): a cada push na `main`, build com `base` `/Portifolio/` e cópia de
  `index.html` para `404.html`.
- **Raiz de um domínio** (Vercel, Netlify): `VITE_BASE=/ npm run build`.
