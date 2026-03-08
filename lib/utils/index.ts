import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTime(mins: number): string {
  if (mins < 60) return `${mins} min`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

export function getEcoStars(score: number): string {
  return '🌿'.repeat(score) + '○'.repeat(5 - score)
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'easy':   return 'text-thai-jade bg-bamboo-light'
    case 'medium': return 'text-thai-gold bg-amber-50'
    case 'hard':   return 'text-thai-lotus bg-red-50'
    default:       return 'text-stone-gray bg-gray-100'
  }
}

export function capitalise(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

export function getWeekDates(weekStart: string): Record<string, string> {
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
  const start = new Date(weekStart)
  return Object.fromEntries(
    days.map((day, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      return [day, d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })]
    })
  )
}
