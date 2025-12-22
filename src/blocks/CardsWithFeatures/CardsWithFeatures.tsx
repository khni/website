'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

export interface FeatureCard {
  title: string
  imageSrc: string
  imageAlt?: string
  features: string[]
}

export interface CardsWithFeaturesProps {
  headline: string
  subheadline?: string
  description?: string
  cards: FeatureCard[]
}

export default function CardsWithFeatures({
  headline,
  subheadline,
  description,
  cards,
}: CardsWithFeaturesProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 space-y-12">
      {/* Section Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold">{headline}</h2>

        {subheadline && <p className="text-lg text-sky-600 dark:text-sky-400">{subheadline}</p>}

        {description && (
          <p className="text-muted-foreground text-lg leading-relaxed">{description}</p>
        )}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {cards.map((card, cardIndex) => (
          <motion.div
            key={cardIndex}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: cardIndex * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className="overflow-hidden rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-sky-50 via-white to-orange-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
              {/* Image */}
              <motion.div
                className="relative h-72 w-full overflow-hidden"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt ?? card.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold drop-shadow-lg">{card.title}</h3>
                </div>
              </motion.div>

              {/* Content */}
              <CardHeader>
                <CardTitle className="sr-only">{card.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4 text-muted-foreground">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {card.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <span className="text-sky-500 dark:text-sky-400">•</span>
                      <p>{feature}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
