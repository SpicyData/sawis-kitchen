'use client'

import { recipes } from '@/lib/data/recipes'
import { RecipeCard } from '@/components/recipes/RecipeCard'
import { Button } from '@/components/ui/Button'
import { useRecipeFilter } from '@/lib/hooks/useRecipeFilter'
import { DietTag, MealType } from '@/lib/types'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { cn } from '@/lib/utils'

const dietTags: { tag: DietTag; label: string }[] = [
  { tag: 'vegan',        label: '🌱 Vegan' },
  { tag: 'vegetarian',   label: '🥬 Vegetarian' },
  { tag: 'gluten-free',  label: '🌾 Gluten-Free' },
  { tag: 'dairy-free',   label: '🥛 Dairy-Free' },
  { tag: 'low-carb',     label: '💪 Low-Carb' },
  { tag: 'high-protein', label: '🥩 High-Protein' },
  { tag: 'weight-loss',  label: '⚡ Weight-Loss' },
]

const mealTypes: { type: MealType; label: string }[] = [
  { type: 'breakfast', label: '🌅 Breakfast' },
  { type: 'lunch',     label: '☀️ Lunch' },
  { type: 'dinner',    label: '🌙 Dinner' },
  { type: 'snack',     label: '🍎 Snack' },
  { type: 'dessert',   label: '🍮 Dessert' },
]

const timeBuckets = [
  { label: '≤ 15 min', value: 15 },
  { label: '≤ 30 min', value: 30 },
  { label: '≤ 60 min', value: 60 },
]

export default function RecipesPage() {
  const {
    filteredRecipes,
    filters,
    setSearch,
    toggleDietTag,
    toggleMealType,
    setMaxTime,
    setSortBy,
    resetFilters,
    activeFilterCount,
  } = useRecipeFilter(recipes)

  return (
    <main className="min-h-screen bg-thai-cream pt-20">
      {/* Header */}
      <div className="bg-forest-deep text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-5xl mb-4">Thai Recipe Library</h1>
          <p className="text-bamboo-light text-lg max-w-2xl mx-auto">
            Authentic Thai recipes for every lifestyle — healthy, quick and eco-friendly.
          </p>
          <div className="mt-6 relative max-w-xl mx-auto">
            <input
              type="search"
              placeholder="Search recipes, dishes, regions..."
              value={filters.search}
              onChange={e => setSearch(e.target.value)}
              className="w-full px-5 py-3.5 pl-12 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 backdrop-blur-sm focus:outline-none focus:border-thai-gold focus:bg-white/15 text-sm"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50">🔍</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white rounded-3xl p-5 shadow-card mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-ink-dark text-sm">Filter Recipes</h3>
            <div className="flex items-center gap-3">
              {activeFilterCount > 0 && (
                <span className="bg-thai-emerald text-white text-xs px-2 py-0.5 rounded-full">
                  {activeFilterCount} active
                </span>
              )}
              <button onClick={resetFilters} className="text-stone-gray text-xs hover:text-thai-emerald transition-colors">
                Reset all
              </button>
            </div>
          </div>

          {/* Diet tags */}
          <div className="mb-4">
            <p className="text-xs text-stone-gray mb-2 font-medium">Diet</p>
            <div className="flex flex-wrap gap-2">
              {dietTags.map(({ tag, label }) => (
                <button
                  key={tag}
                  onClick={() => toggleDietTag(tag)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium transition-all border',
                    filters.dietTags.includes(tag)
                      ? 'bg-thai-emerald text-white border-thai-emerald'
                      : 'bg-bamboo-light/50 text-thai-emerald border-thai-jade/20 hover:bg-bamboo-light'
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Meal type */}
          <div className="mb-4">
            <p className="text-xs text-stone-gray mb-2 font-medium">Meal Type</p>
            <div className="flex flex-wrap gap-2">
              {mealTypes.map(({ type, label }) => (
                <button
                  key={type}
                  onClick={() => toggleMealType(type)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium transition-all border',
                    filters.mealTypes.includes(type)
                      ? 'bg-thai-gold text-white border-thai-gold'
                      : 'bg-amber-50 text-thai-gold border-thai-gold/20 hover:bg-amber-100'
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Time + Sort */}
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-xs text-stone-gray mb-2 font-medium">Max Time</p>
              <div className="flex gap-2">
                {timeBuckets.map(({ label, value }) => (
                  <button
                    key={value}
                    onClick={() => setMaxTime(filters.maxTime === value ? null : value)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium transition-all border',
                      filters.maxTime === value
                        ? 'bg-thai-lotus text-white border-thai-lotus'
                        : 'bg-red-50 text-thai-lotus border-thai-lotus/20 hover:bg-red-100'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-stone-gray mb-2 font-medium">Sort By</p>
              <select
                value={filters.sortBy}
                onChange={e => setSortBy(e.target.value as typeof filters.sortBy)}
                className="px-3 py-1.5 rounded-xl text-xs border border-gray-200 text-ink-dark focus:outline-none focus:border-thai-emerald"
              >
                <option value="newest">Newest</option>
                <option value="quickest">Quickest First</option>
                <option value="rating">Highest Rated</option>
                <option value="ecoScore">Most Eco-Friendly</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-stone-gray text-sm">
            <span className="font-semibold text-ink-dark">{filteredRecipes.length}</span> recipes found
          </p>
        </div>

        {/* Recipe grid */}
        {filteredRecipes.length > 0 ? (
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecipes.map(recipe => (
              <StaggerItem key={recipe.id}>
                <RecipeCard recipe={recipe} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🥢</div>
            <h3 className="font-semibold text-ink-dark text-lg mb-2">No recipes found</h3>
            <p className="text-stone-gray mb-6">Try removing some filters or searching for something else.</p>
            <Button variant="outline" onClick={resetFilters}>Clear All Filters</Button>
          </div>
        )}
      </div>
    </main>
  )
}
