'use client'

import { BackgroundBeamsWithCollision } from '@/components/ui/background-beams-with-collision'
import { buttonVariants } from '@/components/ui/button'
import { CometCard } from '@/components/ui/comet-card'

import { ColourHeroTextProps, ColourHeroText } from '@/heros-v2/ColorfullText'

// import { BookTourDialog } from '@/sections/Home/BookTour'

import { cn } from '@/utilities/ui'
import { motion } from 'motion/react'
import Link from 'next/link'

type HeroImageType = 'none' | 'CometCard' | 'pixelatedCanvas'
type BackgroundType = 'none' | 'beamsWithCollision' | 'image'

type HomeProps = ColourHeroTextProps & {
  heroImageType?: HeroImageType
  heroImageUrl?: string | null
  backgroundType?: BackgroundType
  backgroundImageUrl?: string | null
}

export default function Hero({
  headline,
  subheadline,
  heroImageType = 'none',
  heroImageUrl,
  backgroundType = 'none',
  backgroundImageUrl,
}: HomeProps) {
  if (!headline) {
    return null
  }
  /* ---------------- Background Wrapper ---------------- */
  const BackgroundWrapper = ({ children }: { children: React.ReactNode }) => {
    if (backgroundType === 'beamsWithCollision') {
      return (
        <BackgroundBeamsWithCollision className="min-h-screen relative overflow-hidden transition-colors duration-500">
          {children}
        </BackgroundBeamsWithCollision>
      )
    }

    if (backgroundType === 'image' && backgroundImageUrl) {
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
    if (!heroImageUrl || heroImageType === 'none') return null

    if (heroImageType === 'CometCard') {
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

    if (heroImageType === 'pixelatedCanvas') {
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
    <BackgroundWrapper>
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row gap-10">
        {/* -------- Text Section -------- */}
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <ColourHeroText headline={headline} subheadline={subheadline} />

          <div className="mt-4 flex justify-center md:justify-start items-center gap-4">
            <Link
              href="/home#about"
              className={cn(
                buttonVariants(),
                'bg-sky-400 hover:bg-orange-300 hover:text-sky-500 text-white px-6 py-3 rounded-full text-lg shadow-lg transition-colors',
              )}
            >
              Learn More
            </Link>

            {/* <BookTourDialog /> */}
          </div>
        </motion.div>

        {/* -------- Image Section -------- */}
        {heroImageType !== 'none' && (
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
    </BackgroundWrapper>
  )
}
