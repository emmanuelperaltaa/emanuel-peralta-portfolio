import { About } from '@/components/about'
import { Hero } from '@/components/hero'
import { SelectedWork } from '@/components/selected-work'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SwissGrid } from '@/components/swiss-grid'

export default function Page() {
  return (
    <>
      <SwissGrid />
      <SiteHeader />
      <main className="relative">
        <Hero />
        <SelectedWork />
        <About />
      </main>
      <SiteFooter />
    </>
  )
}
