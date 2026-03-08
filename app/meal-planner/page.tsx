'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useMealPlan } from '@/lib/hooks/useMealPlan'
import { recipes, getRecipeById } from '@/lib/data/recipes'
import { Button } from '@/components/ui/Button'
import { DayOfWeek } from '@/lib/types'
import { capitalise, getWeekDates, formatTime, cn } from '@/lib/utils'

const MEAL_TYPES = ['breakfast', 'lunch', 'dinner'] as const
type MealType = typeof MEAL_TYPES[number]

interface PickerState {
  day: DayOfWeek
  mealType: MealType
}

export default function MealPlannerPage() {
  const {
    currentPlan,
    currentWeekStart,
    assignRecipe,
    removeRecipe,
    clearWeek,
    changeWeek,
    generateShoppingList,
    shoppingChecked,
    toggleShoppingItem,
    getWeekNutrition,
    DAYS,
  } = useMealPlan()

  const [picker, setPicker] = useState<PickerState | null>(null)
  const [pickerSearch, setPickerSearch] = useState('')
  const [activeTab, setActiveTab] = useState<'planner' | 'shopping'>('planner')

  const weekDates = getWeekDates(currentWeekStart)
  const shoppingList = generateShoppingList()
  const nutrition = getWeekNutrition()

  const filteredPickerRecipes = recipes.filter(r =>
    r.title.toLowerCase().includes(pickerSearch.toLowerCase()) ||
    r.region.toLowerCase().includes(pickerSearch.toLowerCase())
  )

  const mealEmojis: Record<MealType, string> = {
    breakfast: '🌅',
    lunch: '☀️',
    dinner: '🌙',
  }

  return (
    <main className="min-h-screen bg-thai-cream pt-16">
      {/* Header */}
      <div className="bg-forest-deep text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display font-bold text-4xl mb-2">Weekly Meal Planner</h1>
              <p className="text-bamboo-light">Plan your Thai meals, generate your shopping list, track your nutrition.</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => changeWeek('prev')} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors">←</button>
              <span className="text-sm text-bamboo-light px-3 py-1 bg-white/10 rounded-xl">
                Week of {new Date(currentWeekStart).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
              </span>
              <button onClick={() => changeWeek('next')} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors">→</button>
            </div>
          </div>

          {/* Nutrition summary */}
          <div className="mt-6 grid grid-cols-4 gap-4">
            {[
              { label: 'Calories', value: nutrition.calories, unit: 'kcal', color: 'text-thai-gold' },
              { label: 'Protein',  value: Math.round(nutrition.protein),  unit: 'g', color: 'text-thai-lotus' },
              { label: 'Carbs',    value: Math.round(nutrition.carbs),    unit: 'g', color: 'text-bamboo' },
              { label: 'Fat',      value: Math.round(nutrition.fat),      unit: 'g', color: 'text-bamboo-light' },
            ].map(n => (
              <div key={n.label} className="bg-white/10 rounded-2xl p-3 text-center">
                <div className={cn('font-bold text-xl', n.color)}>{n.value}</div>
                <div className="text-white/60 text-xs">{n.unit} {n.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['planner', 'shopping'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-5 py-2.5 rounded-xl font-medium text-sm transition-all',
                activeTab === tab
                  ? 'bg-thai-emerald text-white shadow-md'
                  : 'bg-white text-stone-gray hover:bg-bamboo-light hover:text-thai-emerald'
              )}
            >
              {tab === 'planner' ? '📅 Week Planner' : `🛒 Shopping List (${shoppingList.length})`}
            </button>
          ))}
          <div className="ml-auto">
            <Button variant="ghost" size="sm" onClick={clearWeek} className="text-thai-lotus hover:bg-red-50">
              🗑 Clear Week
            </Button>
          </div>
        </div>

        {activeTab === 'planner' && (
          <div>
            {/* Grid */}
            <div className="overflow-x-auto">
              <div className="min-w-[700px]">
                {/* Day headers */}
                <div className="grid grid-cols-8 gap-2 mb-2">
                  <div className="text-xs text-stone-gray font-medium py-2" />
                  {DAYS.map(day => (
                    <div key={day} className="text-center">
                      <div className="font-semibold text-ink-dark text-sm">{capitalise(day.slice(0, 3))}</div>
                      <div className="text-xs text-stone-gray">{weekDates[day]}</div>
                    </div>
                  ))}
                </div>

                {/* Meal rows */}
                {MEAL_TYPES.map(mealType => (
                  <div key={mealType} className="grid grid-cols-8 gap-2 mb-2">
                    {/* Row label */}
                    <div className="flex items-center gap-1 text-xs font-medium text-stone-gray py-2">
                      <span>{mealEmojis[mealType]}</span>
                      <span className="capitalize">{mealType}</span>
                    </div>

                    {/* Day cells */}
                    {DAYS.map(day => {
                      const slot = currentPlan.days[day][mealType]
                      const recipe = slot.recipeId ? getRecipeById(slot.recipeId) : null

                      return (
                        <div key={day}>
                          {recipe ? (
                            <div className="bg-white rounded-xl p-2 shadow-card border border-thai-jade/10 group relative">
                              <p className="text-xs font-medium text-ink-dark leading-tight line-clamp-2">{recipe.title}</p>
                              <p className="text-xs text-thai-emerald mt-1">{recipe.nutrition.calories} kcal</p>
                              <button
                                onClick={() => removeRecipe(day, mealType)}
                                className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 text-thai-lotus hover:text-red-600 text-xs transition-opacity"
                              >
                                ✕
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => { setPicker({ day, mealType }); setPickerSearch('') }}
                              className="w-full h-16 rounded-xl border-2 border-dashed border-bamboo text-bamboo hover:border-thai-jade hover:text-thai-jade hover:bg-bamboo-light/30 transition-all text-xl flex items-center justify-center"
                            >
                              +
                            </button>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-stone-gray mt-4">Click <strong>+</strong> to add a recipe to any slot. Hover a filled slot to remove it.</p>
          </div>
        )}

        {activeTab === 'shopping' && (
          <div>
            {shoppingList.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-4xl mb-4">🛒</div>
                <h3 className="font-semibold text-ink-dark mb-2">No items yet</h3>
                <p className="text-stone-gray text-sm mb-4">Add recipes to your meal planner to generate a shopping list.</p>
                <Button variant="outline" size="sm" onClick={() => setActiveTab('planner')}>Go to Planner</Button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-stone-gray">{shoppingList.filter(i => !shoppingChecked[i.ingredientId]).length} items remaining</p>
                  <Link href="/ingredients" className="text-thai-emerald text-sm hover:underline">Find stores near me →</Link>
                </div>
                <div className="bg-white rounded-3xl shadow-card divide-y divide-gray-100">
                  {shoppingList.map(item => (
                    <label
                      key={item.ingredientId}
                      className="flex items-center gap-4 p-4 hover:bg-bamboo-light/20 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={!!shoppingChecked[item.ingredientId]}
                        onChange={() => toggleShoppingItem(item.ingredientId)}
                        className="w-4 h-4 rounded border-thai-jade text-thai-emerald focus:ring-thai-jade"
                      />
                      <div className="flex-1">
                        <span className={cn('font-medium text-sm', shoppingChecked[item.ingredientId] && 'line-through text-stone-gray')}>
                          {item.name}
                        </span>
                        <span className="text-stone-gray text-sm ml-2">
                          {item.totalAmount % 1 === 0 ? item.totalAmount : item.totalAmount.toFixed(1)} {item.unit}
                        </span>
                      </div>
                      <span className="text-xs text-stone-gray/60">{item.recipes.join(', ')}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Recipe Picker Modal */}
      {picker && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg max-h-[80vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="p-5 border-b border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-ink-dark">
                  Add to {capitalise(picker.mealType)} — {capitalise(picker.day)}
                </h3>
                <button onClick={() => setPicker(null)} className="text-stone-gray hover:text-ink-dark text-xl">✕</button>
              </div>
              <input
                autoFocus
                type="search"
                placeholder="Search recipes..."
                value={pickerSearch}
                onChange={e => setPickerSearch(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-thai-emerald"
              />
            </div>
            <div className="overflow-y-auto flex-1 p-3">
              {filteredPickerRecipes.map(recipe => (
                <button
                  key={recipe.id}
                  onClick={() => {
                    assignRecipe(picker.day, picker.mealType, recipe.id)
                    setPicker(null)
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-bamboo-light/30 transition-colors text-left"
                >
                  <div className="flex-1">
                    <div className="font-medium text-sm text-ink-dark">{recipe.title}</div>
                    <div className="text-xs text-stone-gray mt-0.5">
                      {recipe.nutrition.calories} kcal · {formatTime(recipe.totalTimeMins)} · {recipe.region}
                    </div>
                  </div>
                  <span className="text-thai-emerald text-lg">+</span>
                </button>
              ))}
              {filteredPickerRecipes.length === 0 && (
                <p className="text-center text-stone-gray text-sm py-8">No recipes found</p>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
