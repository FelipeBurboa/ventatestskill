import type { IconName } from './components/Icon'

export interface NavLink {
  href: string
  label: string
}

/** A stat figure. `count` non-null → animated count-up; `display` is the static fallback text. */
export interface CountStat {
  count: number | null
  suffix: string
  display: string
  label: string
}

export interface Step {
  icon: IconName
  title: string
  text: string
}

export interface ValueProp {
  icon: IconName
  title: string
  text: string
}

export interface Feature {
  icon: IconName
  title: string
  intro: string
  points: string[]
  benefit: string
}

export interface Industry {
  icon: IconName
  title: string
  text: string
  tags: string
}

export interface Testimonial {
  quote: string
  result: string
  resultIcon: IconName
  initials: string
  name: string
  role: string
}

export interface Plan {
  name: string
  price: string
  per: string
  save: string
  popular: boolean
  cta: string
  ctaVariant: 'outline' | 'dark'
  features: string[]
}

export interface AiPlan {
  name: string
  price: string
  annual: string
  desc: string
  points: string[]
}
