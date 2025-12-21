'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { AnimatedSwitch } from '@/components/animation/AnimatedSwitch'
import { BaseDialog } from '@/components/dialog'
import { BookTourForm } from '@/features/forms/book-tour/form'

export function BookTourDialog() {
  const [open, setOpen] = useState(false)

  return (
    <BaseDialog
      open={open}
      onOpenChange={setOpen}
      contentClassName="sm:max-w-[425px]"
      trigger={
        <Button className="bg-orange-300 hover:bg-sky-800 text-white rounded-full px-6 py-3">
          Book a Tour
        </Button>
      }
    >
      <AnimatedSwitch
        show={true}
        first={<BookTourForm onSuccess={() => setOpen(false)} />}
        second={null}
      />
    </BaseDialog>
  )
}
