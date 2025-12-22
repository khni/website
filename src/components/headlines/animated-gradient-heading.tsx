'use client'

import { cn } from '@/utilities/ui'
import { motion } from 'motion/react'

interface GradientRevealHeadingProps {
  title: React.ReactNode
  className?: string
  delay?: number
}

export function GradientRevealHeading({ title, className, delay = 0 }: GradientRevealHeadingProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={cn(
        'text-4xl font-extrabold text-center mb-12 bg-gradient-to-r from-sky-500 to-orange-500 bg-clip-text text-transparent',
        className,
      )}
    >
      {title}
    </motion.h2>
  )
}
