'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Recipe } from '@/lib/types'
import { formatTime, getDifficultyColor, cn } from '@/lib/utils'
import { DietBadge } from '@/components/ui/Badge'
import { useFavorites } from '@/lib/hooks/useFavorites'

interface RecipeCardProps {
  recipe: Recipe
  compact?: boolean
}

export function RecipeCard({ recipe, compact = false }: RecipeCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favourite = isFavorite(recipe.id)

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="bg-coconut-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow group"
    >
      {/* Image */}
      <Link href={`/recipes/${recipe.slug}`} className="block relative overflow-hidden">
        <div className={cn('relative w-full', compact ? 'h-44' : 'h-56')}>
          <Image
            src={recipe.heroImage}
            alt={recipe.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          {/* Eco badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-forest-deep/80 backdrop-blur-sm text-bamboo-light text-xs px-2 py-1 rounded-full">
              {'🌿'.repeat(recipe.ecoScore)}
            </span>
          </div>

          {/* Time */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-sm">
            <span>⏱</span>
            <span className="font-medium">{formatTime(recipe.totalTimeMins)}</span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <Link href={`/recipes/${recipe.slug}`}>
              <h3 className="font-display font-semibold text-ink-dark leading-tight hover:text-thai-emerald transition-colors line-clamp-1">
                {recipe.title}
              </h3>
            </Link>
            {recipe.titleThai && (
              <p className="text-xs text-stone-gray mt-0.5">{recipe.titleThai}</p>
            )}
          </div>
          <button
            onClick={() => toggleFavorite(recipe.id)}
            className="flex-shrink-0 text-lg hover:scale-125 transition-transform"
            aria-label={favourite ? 'Remove from favourites' : 'Add to favourites'}
          >
            {favourite ? '❤️' : '🤍'}
          </button>
        </div>

        {!compact && (
          <p className="text-stone-gray text-sm line-clamp-2 mb-3">{recipe.description}</p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {recipe.dietTags.slice(0, 2).map(tag => (
            <DietBadge key={tag} tag={tag} />
          ))}
          <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', getDifficultyColor(recipe.difficulty))}>
            {recipe.difficulty}
          </span>
        </div>

        {/* Nutrition & rating */}
        <div className="flex items-center justify-between text-xs text-stone-gray border-t border-gray-100 pt-3">
          <span className="font-medium text-thai-emerald">{recipe.nutrition.calories} kcal</span>
          <span>{recipe.nutrition.protein}g protein</span>
          <span>⭐ {recipe.rating}</span>
        </div>
      </div>
    </motion.div>
  )
}
