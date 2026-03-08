import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { recipes, getRecipeBySlug } from '@/lib/data/recipes'
import { DietBadge } from '@/components/ui/Badge'
import { formatTime, getDifficultyColor, cn } from '@/lib/utils'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return recipes.map(r => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const recipe = getRecipeBySlug(slug)
  if (!recipe) return {}
  return {
    title: `${recipe.title} — Sawi's Kitchen`,
    description: recipe.description,
  }
}

export default async function RecipeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const recipe = getRecipeBySlug(slug)
  if (!recipe) notFound()

  const macros = [
    { label: 'Calories', value: recipe.nutrition.calories, unit: 'kcal', color: 'text-spice-orange' },
    { label: 'Protein',  value: recipe.nutrition.protein,  unit: 'g',    color: 'text-thai-lotus' },
    { label: 'Carbs',    value: recipe.nutrition.carbs,    unit: 'g',    color: 'text-thai-gold' },
    { label: 'Fat',      value: recipe.nutrition.fat,      unit: 'g',    color: 'text-thai-jade' },
    { label: 'Fibre',    value: recipe.nutrition.fiber,    unit: 'g',    color: 'text-thai-emerald' },
  ]

  return (
    <main className="min-h-screen bg-thai-cream pt-16">
      {/* Hero image */}
      <div className="relative h-80 sm:h-96 lg:h-[28rem] w-full overflow-hidden">
        <Image
          src={recipe.heroImage}
          alt={recipe.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Breadcrumb */}
        <div className="absolute top-6 left-4 sm:left-8">
          <Link href="/recipes" className="text-white/80 text-sm hover:text-white transition-colors flex items-center gap-1">
            ← All Recipes
          </Link>
        </div>

        {/* Hero overlay info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-3">
              {recipe.dietTags.slice(0, 3).map(tag => (
                <DietBadge key={tag} tag={tag} />
              ))}
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-1">
              {recipe.title}
            </h1>
            {recipe.titleThai && (
              <p className="text-white/70 text-lg mb-3">{recipe.titleThai}</p>
            )}
            <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
              <span>⏱ {formatTime(recipe.totalTimeMins)}</span>
              <span>👥 {recipe.servings} servings</span>
              <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', getDifficultyColor(recipe.difficulty))}>
                {recipe.difficulty}
              </span>
              <span>⭐ {recipe.rating}</span>
              <span>📍 {recipe.region}</span>
              <span>{'🌿'.repeat(recipe.ecoScore)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Description */}
        <p className="text-stone-gray text-lg leading-relaxed mb-8">{recipe.description}</p>

        {/* Time breakdown */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Prep', value: formatTime(recipe.prepTimeMins), icon: '🔪' },
            { label: 'Cook', value: formatTime(recipe.cookTimeMins), icon: '🍳' },
            { label: 'Total', value: formatTime(recipe.totalTimeMins), icon: '⏱' },
          ].map(t => (
            <div key={t.label} className="bg-white rounded-2xl p-4 text-center shadow-card">
              <div className="text-xl mb-1">{t.icon}</div>
              <div className="font-bold text-ink-dark">{t.value}</div>
              <div className="text-xs text-stone-gray">{t.label}</div>
            </div>
          ))}
        </div>

        {/* Nutrition */}
        <div className="bg-white rounded-3xl p-6 shadow-card mb-8">
          <h2 className="font-display font-semibold text-xl text-ink-dark mb-4">Nutrition per Serving</h2>
          <div className="grid grid-cols-5 gap-3">
            {macros.map(m => (
              <div key={m.label} className="text-center">
                <div className={cn('font-bold text-2xl', m.color)}>{m.value}</div>
                <div className="text-xs text-stone-gray">{m.unit}</div>
                <div className="text-xs text-stone-gray mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Ingredients */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-6 shadow-card sticky top-24">
              <h2 className="font-display font-semibold text-xl text-ink-dark mb-4">
                Ingredients
                <span className="ml-2 text-sm font-normal text-stone-gray">({recipe.servings} servings)</span>
              </h2>
              <ul className="space-y-3">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-thai-jade/30 mt-0.5" />
                    <span className="text-ink-dark">
                      <span className="font-medium">{ing.amount} {ing.unit}</span>{' '}
                      {ing.name}
                      {ing.note && <span className="text-stone-gray italic"> — {ing.note}</span>}
                      {ing.optional && <span className="text-thai-jade text-xs ml-1">(optional)</span>}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-gray-100">
                <Link href="/ingredients" className="text-thai-emerald text-sm hover:underline flex items-center gap-1">
                  🛒 Where to buy these ingredients →
                </Link>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="lg:col-span-3">
            <h2 className="font-display font-semibold text-xl text-ink-dark mb-6">Method</h2>
            <div className="space-y-6">
              {recipe.steps.map(step => (
                <div key={step.stepNumber} className="bg-white rounded-2xl p-5 shadow-card">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-thai-emerald text-white flex items-center justify-center font-bold text-sm">
                      {step.stepNumber}
                    </div>
                    <div className="flex-1">
                      <p className="text-ink-dark leading-relaxed">{step.instruction}</p>
                      {step.durationMins && (
                        <span className="inline-flex items-center gap-1 mt-2 text-xs text-stone-gray bg-gray-50 px-2 py-1 rounded-full">
                          ⏱ {formatTime(step.durationMins)}
                        </span>
                      )}
                      {step.tip && (
                        <div className="mt-3 bg-bamboo-light/50 border border-thai-jade/20 rounded-xl p-3 text-sm text-thai-emerald">
                          💡 <span className="font-medium">Chef Tip:</span> {step.tip}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Eco score */}
        <div className="mt-8 bg-bamboo-light/40 border border-thai-jade/20 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">🌍</span>
            <h3 className="font-semibold text-ink-dark">Eco Score: {'🌿'.repeat(recipe.ecoScore)}{'○'.repeat(5 - recipe.ecoScore)}</h3>
          </div>
          <p className="text-stone-gray text-sm">
            This recipe scores <strong>{recipe.ecoScore}/5</strong> for eco-friendliness based on ingredient sourcing, carbon footprint, and seasonal availability.
            {recipe.ecoScore >= 4 && ' Excellent choice for eco-conscious cooking!'}
          </p>
        </div>

        {/* Back link */}
        <div className="mt-10 text-center">
          <Link href="/recipes">
            <span className="text-thai-emerald hover:underline font-medium">← Back to All Recipes</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
