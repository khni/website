'use client'

import { BookTourDialog } from '@/features/forms/book-tour/dialog'
import { Page } from '@/payload-types'

type Props = {
  label: string
  dialogId: NonNullable<Page['hero']['ctas']>[number]['dialogId']
}

export const CtaSwitcher = ({ label, dialogId }: Props) => {
  switch (dialogId) {
    case 'book-tour':
      return <BookTourDialog />

    case 'contact-form':
      return <button>{label} – Contact Form Dialog</button>

    default:
      return null
  }
}
