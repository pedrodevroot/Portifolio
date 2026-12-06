# Portfólio — Pedro Lucas (one-page)

Portfólio em uma única tela: **React 19 + TypeScript + Vite + Tailwind CSS v4**, organizado em
**Feature-Sliced Design (FSD)**. Visual e animações inspirados em [openbot.run](https://openbot.run/pt), com as cores
do portfólio: tema claro (branco + verde) e escuro (preto + verde), trocados no botão do topo.

**Site:** https://pedrodevroot.github.io/Portifolio/

## Conteúdo

Seções, na ordem da página:

1. **Início**: apresentação e terminal animado.
2. **Sobre**.
3. **Experiência**: desenvolvedor de software júnior na **Autaza** (Python, visão computacional, treinamento de redes
   neurais e automações).
4. **Mercado de Trabalho**: projetos profissionais pagos, que são o **Plugin NX** (Autaza para a General Motors), o
   **Studio Barber** (sistema de gestão) e a **Andrafer** (freela). Os dois primeiros são de cliente, com código fechado,
   e não têm link de repositório.
5. **Stack**: tecnologias, com destaque para as usadas na Autaza.
6. **Projetos acadêmicos**: cases da FATEC (Newelog, Bot de Estoque, Akaer e Janosys).
7. **Formação**: formação, certificados, eventos e produções.
8. **Contato**.

## Como rodar

Requisito: Node 22 (a mesma versão do deploy).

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
| Logo "PL" (header e rodapé) e favicon | `src/shared/ui/BrandMark.tsx` e `public/favicon.svg` |
| CV e certificados (PDF) | `public/cv.pdf` e `public/certificados/` |

Ícones das tecnologias: [simple-icons](https://simpleicons.org) (marcas) e [lucide](https://lucide.dev) (quando não há
logo legível em 16–18px).

## Deploy

- **GitHub Pages** (`.github/workflows/deploy.yml`): a cada push na `main`, build com `base` `/Portifolio/` e cópia de
  `index.html` para `404.html`. Configuração única no repositório: **Settings → Pages → Source: GitHub Actions**. Para
  publicar de novo sem mudar código, use **Actions → Run workflow**.
- **Raiz de um domínio** (Vercel, Netlify): `VITE_BASE=/ npm run build`. O `vercel.json` já redireciona as rotas para o
  `index.html`.
