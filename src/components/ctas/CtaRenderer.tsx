'use client'

import Link from 'next/link'

import { Page } from '@/payload-types'
import { JSX } from 'react'

type Props = {
  cta: NonNullable<Page['hero']['ctas']>[number]
  CtaSwitcher: ({
    label,
    dialogId,
  }: {
    label: string
    dialogId: NonNullable<Page['hero']['ctas']>[number]['dialogId']
  }) => JSX.Element | null
  className?: string
}

export const CtaRenderer = ({ cta, className, CtaSwitcher }: Props) => {
  // LINK CTA
  if (cta.action === 'link') {
    if (!cta.href) return null

    return (
      <Link href={cta.href} className={className}>
        {cta.label}
      </Link>
    )
  }

  // DIALOG CTA
  if (cta.action === 'dialog') {
    if (!cta.dialogId) return null

    return <CtaSwitcher label={cta.label} dialogId={cta.dialogId} />
  }

  return null
}
