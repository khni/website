'use client'
import ColourfulText from '@/components/ui/colourful-text'
export type ColourHeroTextProps = {
  headline: string

  className?: string
}

export function ColourHeroText({ headline, className = '' }: ColourHeroTextProps) {
  return (
    <div className={className}>
      <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-center relative z-2 font-sans">
        <ColourfulText text={headline} />
      </h1>
    </div>
  )
}
