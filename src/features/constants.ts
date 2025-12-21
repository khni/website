export const ctaOptions = [
  { label: 'Book Tour', value: 'book-tour' },
  { label: 'Contact Form', value: 'contact-form' },
] as const

export const payloadCtaOptions = ctaOptions.map((option) => ({
  label: option.label,
  value: option.value,
}))

export type CtaValue = (typeof ctaOptions)[number]['value']
