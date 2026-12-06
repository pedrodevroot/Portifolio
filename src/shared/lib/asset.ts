/** Prefixa caminhos de /public com o base do Vite (no GitHub Pages o site fica em /Portifolio/). */
export const asset = (path: string): string =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + (path.startsWith('/') ? path : `/${path}`)
