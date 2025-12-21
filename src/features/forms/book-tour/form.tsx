'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { CheckCircle2 } from 'lucide-react'

import {
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface BookTourFormProps {
  onSuccess: () => void
}

export function BookTourForm({ onSuccess }: BookTourFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)

    setTimeout(() => {
      setSubmitted(false)
      onSuccess()
    }, 3000)
  }

  if (submitted) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center py-10 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
        <h3 className="font-semibold text-lg">Tour booked successfully!</h3>
        <p className="text-muted-foreground mt-2">Our team will contact you shortly.</p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <DialogHeader>
        <div className="flex items-center gap-4">
          <DialogTitle>Book a Tour</DialogTitle>
        </div>
        <DialogDescription>Fill out the form to book your tour.</DialogDescription>
      </DialogHeader>

      <div className="grid gap-4 py-4">
        {[
          { id: 'fullName', label: 'Full Name', type: 'text' },

          { id: 'phone', label: 'Phone', type: 'tel' },
          // { id: 'preferredDate', label: 'Preferred Date', type: 'date' },
          // { id: 'preferredTime', label: 'Preferred Time', type: 'time' },
          //  { id: 'email', label: 'Email', type: 'email' },
        ].map((field) => (
          <div key={field.id} className="grid gap-2">
            <Label htmlFor={field.id}>{field.label}</Label>
            <Input
              id={field.id}
              name={field.id}
              type={field.type}
              required
              value={(formData as any)[field.id]}
              onChange={handleChange}
            />
          </div>
        ))}
      </div>

      <DialogFooter>
        <DialogClose asChild>
          <Button variant="outline">Cancel</Button>
        </DialogClose>
        <Button type="submit" className="bg-orange-500 hover:bg-orange-600">
          Submit
        </Button>
      </DialogFooter>
    </form>
  )
}
