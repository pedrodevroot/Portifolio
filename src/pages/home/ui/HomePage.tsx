import { About } from '@/widgets/about'
import { ContactCta } from '@/widgets/contact-cta'
import { Education } from '@/widgets/education'
import { Experience } from '@/widgets/experience'
import { Hero } from '@/widgets/hero'
import { ProfessionalProjects } from '@/widgets/professional-projects'
import { Projects } from '@/widgets/projects'
import { SiteFooter } from '@/widgets/site-footer'
import { SiteHeader } from '@/widgets/site-header'
import { Stack } from '@/widgets/stack'

/** A única tela do portfólio. A ordem das seções segue SECTION_IDS (shared/config/site.ts). */
export function HomePage() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-pill focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-accent"
      >
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo" className="overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <ProfessionalProjects />
        <Stack />
        <Projects />
        <Education />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
