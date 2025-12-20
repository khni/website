'use client'
import ColourfulText from '@/components/ui/colourful-text'
export type ColourHeroTextProps = {
  headline: string
  subheadline?: string | null
  className?: string
}

export function ColourHeroText({ headline, subheadline, className = '' }: ColourHeroTextProps) {
  return (
    <div className={className}>
      <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-center relative z-2 font-sans">
        <ColourfulText text={headline} />
      </h1>

      {subheadline && (
        <p className="mt-3 text-muted-foreground font-semibold text-lg max-w-xl mx-auto text-center">
          {subheadline}
        </p>
      )}
    </div>
  )
}
