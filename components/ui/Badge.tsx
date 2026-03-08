import { cn } from '@/lib/utils'

interface BadgeProps {
  label: string
  variant?: 'green' | 'gold' | 'lotus' | 'gray' | 'eco'
  size?: 'sm' | 'md'
  className?: string
}

const variantClasses = {
  green: 'bg-bamboo-light text-thai-emerald border border-thai-jade/20',
  gold:  'bg-amber-50 text-thai-gold border border-thai-gold/20',
  lotus: 'bg-red-50 text-thai-lotus border border-thai-lotus/20',
  gray:  'bg-gray-100 text-stone-gray border border-gray-200',
  eco:   'bg-bamboo-light text-forest-deep border border-thai-jade/30',
}

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
}

export function Badge({ label, variant = 'green', size = 'sm', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {label}
    </span>
  )
}

export function DietBadge({ tag }: { tag: string }) {
  const tagConfig: Record<string, { label: string; variant: BadgeProps['variant'] }> = {
    'vegan':       { label: '🌱 Vegan',        variant: 'eco' },
    'vegetarian':  { label: '🥬 Vegetarian',   variant: 'green' },
    'gluten-free': { label: '🌾 Gluten-Free',  variant: 'gold' },
    'dairy-free':  { label: '🥛 Dairy-Free',   variant: 'gray' },
    'low-carb':    { label: '💪 Low-Carb',      variant: 'lotus' },
    'high-protein':{ label: '🥩 High-Protein', variant: 'lotus' },
    'weight-loss': { label: '⚡ Weight-Loss',  variant: 'green' },
    'keto':        { label: '🔥 Keto',          variant: 'gold' },
  }

  const config = tagConfig[tag] ?? { label: tag, variant: 'gray' as const }
  return <Badge label={config.label} variant={config.variant} />
}
