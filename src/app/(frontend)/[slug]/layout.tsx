import { headers as getHeaders } from 'next/headers'
import Image from 'next/image'
import React from 'react'
import { getPayload } from 'payload'

import config from '@/payload.config'

import { NavbarButton } from '@/components/ui/resizable-navbar'

import StickyNavbarReanimate from '@/components/layout/resizeable-navbar'
import Footer from '@/components/footer'
import { ThemeSwitcher } from '@/providers/Theme/ThemeSelector'
import { getPayloadMediaUrl } from '@/utilities/getMediaUrl'
// import { ModeToggle } from '@/components/settings/mode-toggle'
// import { ThemeSwitcher } from '@/providers/Theme/ThemeSelector'

type NavItem = {
  name: string
  link: string
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  /* ---------------------------------------------
   * Payload bootstrap
   * --------------------------------------------*/
  const headers = await getHeaders()
  const payload = await getPayload({ config })

  const { user } = await payload.auth({ headers })

  const { footer, branding, primaryContact } = await payload.findGlobal({
    slug: 'site-general',
  })

  /* ---------------------------------------------
   * Fetch pages for navigation
   * --------------------------------------------*/
  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    limit: 1000,
    pagination: false,
    overrideAccess: false,
    select: {
      slug: true,
      title: true,
      showInNav: true,
      layout: true,
    },
  })

  /* ---------------------------------------------
   * Build navigation items
   * --------------------------------------------*/
  const navItems: NavItem[] = []

  pages.docs?.forEach((page) => {
    const { slug, title, showInNav, layout } = page

    // Page-level nav item
    if (showInNav && slug && title) {
      navItems.push({
        name: title,
        link: `/${slug}`,
      })
    }

    // Block-level anchor nav items
    layout?.forEach((block: any) => {
      if (block?.showInNav && block?.slug && block?.name) {
        navItems.push({
          name: block.name,
          link: `/${slug}#${block.slug}`,
        })
      }
    })
  })

  /* ---------------------------------------------
   * Global site contact (future use)
   * --------------------------------------------*/

  /* ---------------------------------------------
   * Navbar Logo
   * --------------------------------------------*/
  const NavbarLogo = () => (
    <Image
      src={getPayloadMediaUrl(branding?.logo) || ''}
      alt="Logo"
      width={60}
      height={30}
      priority
    />
  )

  /* ---------------------------------------------
   * Layout render
   * --------------------------------------------*/
  return (
    <StickyNavbarReanimate
      start={<NavbarLogo />}
      end={
        <div className="flex items-center gap-2">
          <ThemeSwitcher variant="dropdown" />

          {/* <NavbarButton>
            <LanguageSwitcher />
          </NavbarButton> */}
        </div>
      }
      navItems={navItems}
    >
      {children}
      <Footer data={{ footer: footer, primaryContact: primaryContact }} />
    </StickyNavbarReanimate>
  )
}
