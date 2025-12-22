'use client'

import { CtasRenderer } from '@/components/ctas'
import { GradientRevealHeading } from '@/components/headlines/animated-gradient-heading'
import { BackgroundBeamsWithCollision } from '@/components/ui/background-beams-with-collision'
import { buttonVariants } from '@/components/ui/button'
import { CometCard } from '@/components/ui/comet-card'
import { CtaSwitcher } from '@/features/ctaSwitcher'
import { BookTourDialog } from '@/features/forms/book-tour/dialog'

import { ColourHeroTextProps, ColourHeroText } from '@/heros-v2/ColorfullText'
import type { Hero, Page } from '@/payload-types'
import { getHeroConfig } from '@/utilities/getHeroConfig'
import { getPayloadMediaUrl } from '@/utilities/getMediaUrl'

// import { BookTourDialog } from '@/sections/Home/BookTour'

import { cn } from '@/utilities/ui'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { motion } from 'motion/react'
import Link from 'next/link'

type HeroProps = {
  hero: Page['hero']
  heroConfig: Page['hero']['config']
}

export default function Hero({ hero, heroConfig }: HeroProps) {
  const { heroImage, headline, subheadline, config, backgroundImage, content } = hero
  const _heroConfig = getHeroConfig(config)
  const heroImageUrl = getPayloadMediaUrl(heroImage)
  const backgroundImageUrl = getPayloadMediaUrl(backgroundImage)
  if (!hero.headline) {
    return null
  }
  /* ---------------- Background Wrapper ---------------- */
  const BackgroundWrapper = ({ children }: { children: React.ReactNode }) => {
    if (_heroConfig?.backgroundType === 'beamsWithCollision') {
      return (
        <BackgroundBeamsWithCollision className="min-h-screen relative overflow-hidden transition-colors duration-500">
          {children}
        </BackgroundBeamsWithCollision>
      )
    }

    if (backgroundImageUrl) {
      return (
        <div
          className="min-h-screen bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImageUrl})` }}
        >
          <div className="min-h-screen bg-black/40">{children}</div>
        </div>
      )
    }

    return <div className="min-h-screen">{children}</div>
  }

  /* ---------------- Hero Image Renderer ---------------- */
  const renderHeroImage = () => {
    if (!heroImageUrl || _heroConfig?.heroImageType === 'none') return null

    if (_heroConfig?.heroImageType === 'CometCard') {
      return (
        <CometCard>
          <img
            src={heroImageUrl}
            alt="Hero image"
            className="w-80 rounded-2xl object-cover shadow-lg"
          />
        </CometCard>
      )
    }

    if (_heroConfig?.heroImageType === 'pixelatedCanvas') {
      return (
        <img
          src={heroImageUrl}
          alt="Hero image"
          className="w-80 rounded-xl object-cover opacity-90"
        />
      )
    }

    return null
  }

  return (
    <section id="hero">
      <BackgroundWrapper>
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row gap-10">
          {/* -------- Text Section -------- */}
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.3 }}
          >
            {(() => {
              const component = _heroConfig?.headline?.customComponent

              if (component === 'colourfulText') {
                return <ColourHeroText headline={headline} />
              }

              if (component === 'gradientReveal') {
                return <GradientRevealHeading title={headline} />
              }

              return <h1 className="text-xl">{headline}</h1>
            })()}

            {subheadline && (
              <p className="mt-3 text-muted-foreground font-semibold text-lg max-w-xl mx-auto text-center">
                {subheadline}
              </p>
            )}

            <div className="mt-4 flex justify-center items-center w-full gap-4">
              <CtasRenderer ctas={hero.ctas} CtaSwitcher={CtaSwitcher} />
            </div>
          </motion.div>

          {/* -------- Image Section -------- */}
          {_heroConfig?.heroImageType !== 'none' && (
            <motion.div
              className="flex-1 flex justify-center"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              {renderHeroImage()}
            </motion.div>
          )}
        </div>
        {/* {content && (
          <div className="p-10">
            <p className="mt-3 text-muted-foreground font-semibold text-lg max-w-xl mx-auto text-center">
              <RichText className="mb-6" data={content} />
            </p>
          </div>
        )} */}
      </BackgroundWrapper>
    </section>
  )
}
