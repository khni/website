'use client'

import Link from 'next/link'

import { Hero, Page } from '@/payload-types'
import { CtaRenderer } from '@/components/ctas/CtaRenderer'
import { JSX } from 'react'

type Props = {
  ctas: Page['hero']['ctas']
  CtaSwitcher: ({
    label,
    dialogId,
  }: {
    label: string
    dialogId: NonNullable<Page['hero']['ctas']>[number]['dialogId']
  }) => JSX.Element | null
  className?: string
}
export const CtasRenderer = ({ ctas, className, CtaSwitcher }: Props) => {
  if (!ctas?.length) return null

  return (
    <div className="flex gap-4">
      {ctas.map((cta) => (
        <CtaRenderer
          key={cta.id ?? `${cta.label}-${cta.action}`}
          cta={cta}
          className={className}
          CtaSwitcher={CtaSwitcher}
        />
      ))}
    </div>
  )
}
