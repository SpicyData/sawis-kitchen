'use client'

import { useState } from 'react'
import { ingredients } from '@/lib/data/ingredients'
import { supermarkets, getStoresByRegion } from '@/lib/data/stores'
import { Region, IngredientCategory } from '@/lib/types'
import { cn, capitalise } from '@/lib/utils'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const regions: { id: Region; label: string; flag: string; desc: string }[] = [
  { id: 'uk',          label: 'United Kingdom', flag: '🇬🇧', desc: 'Tesco, Waitrose, Wing Yip & more' },
  { id: 'singapore',   label: 'Singapore',      flag: '🇸🇬', desc: 'FairPrice, Cold Storage, Tekka Market' },
  { id: 'worldwide',   label: 'Worldwide',       flag: '🌍', desc: 'Online & international grocery tips' },
]

const categories: { id: IngredientCategory; label: string; icon: string }[] = [
  { id: 'herb',     label: 'Herbs',    icon: '🌿' },
  { id: 'spice',    label: 'Spices',   icon: '🌶️' },
  { id: 'sauce',    label: 'Sauces',   icon: '🫙' },
  { id: 'protein',  label: 'Protein',  icon: '🥩' },
  { id: 'vegetable',label: 'Veggies',  icon: '🥬' },
  { id: 'noodle',   label: 'Noodles',  icon: '🍜' },
  { id: 'dairy-alt',label: 'Dairy-Alt',icon: '🥥' },
  { id: 'carb',     label: 'Carbs',    icon: '🌾' },
]

export default function IngredientsPage() {
  const [activeRegion, setActiveRegion] = useState<Region>('uk')
  const [activeCategory, setActiveCategory] = useState<IngredientCategory | null>(null)
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = ingredients.filter(ing => {
    const matchesSearch = ing.name.toLowerCase().includes(search.toLowerCase()) ||
      ing.nameThai?.includes(search) ||
      ing.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !activeCategory || ing.category === activeCategory
    const hasRegion = ing.availability.some(a => a.region === activeRegion)
    return matchesSearch && matchesCategory && hasRegion
  })

  const regionStores = getStoresByRegion(activeRegion)

  return (
    <main className="min-h-screen bg-thai-cream pt-16">
      {/* Header */}
      <div className="bg-forest-deep text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-thai-jade/30 border border-thai-jade/40 text-bamboo-light text-sm px-4 py-2 rounded-full mb-6">
            🛒 Find Any Thai Ingredient
          </div>
          <h1 className="font-display font-bold text-5xl mb-4">Ingredient Finder</h1>
          <p className="text-bamboo-light text-lg max-w-2xl mx-auto mb-8">
            Can&apos;t find a Thai ingredient? We tell you exactly where to buy it in the UK, Singapore or anywhere worldwide — with substitution tips too.
          </p>
          <div className="relative max-w-xl mx-auto">
            <input
              type="search"
              placeholder="Search ingredients, e.g. galangal, fish sauce..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full px-5 py-3.5 pl-12 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 backdrop-blur-sm focus:outline-none focus:border-thai-gold text-sm"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50">🔍</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Region tabs */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {regions.map(r => (
            <button
              key={r.id}
              onClick={() => setActiveRegion(r.id)}
              className={cn(
                'p-4 rounded-2xl border-2 text-left transition-all',
                activeRegion === r.id
                  ? 'border-thai-emerald bg-bamboo-light/50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-thai-jade/40'
              )}
            >
              <div className="text-2xl mb-1">{r.flag}</div>
              <div className="font-semibold text-ink-dark text-sm">{r.label}</div>
              <div className="text-stone-gray text-xs mt-0.5">{r.desc}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Ingredient list */}
          <div className="lg:col-span-2">
            {/* Category filter */}
            <div className="flex flex-wrap gap-2 mb-5">
              <button
                onClick={() => setActiveCategory(null)}
                className={cn('px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                  !activeCategory ? 'bg-thai-emerald text-white border-thai-emerald' : 'bg-white text-stone-gray border-gray-200 hover:border-thai-jade'
                )}
              >
                All
              </button>
              {categories.map(c => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(activeCategory === c.id ? null : c.id)}
                  className={cn('px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
                    activeCategory === c.id ? 'bg-thai-emerald text-white border-thai-emerald' : 'bg-white text-stone-gray border-gray-200 hover:border-thai-jade'
                  )}
                >
                  {c.icon} {c.label}
                </button>
              ))}
            </div>

            <p className="text-sm text-stone-gray mb-4">
              <span className="font-semibold text-ink-dark">{filtered.length}</span> ingredients found in {regions.find(r => r.id === activeRegion)?.label}
            </p>

            {filtered.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl shadow-card">
                <div className="text-4xl mb-3">🔍</div>
                <h3 className="font-semibold text-ink-dark mb-2">No ingredients found</h3>
                <p className="text-stone-gray text-sm">Try a different search term or region.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map(ing => {
                  const regionData = ing.availability.find(a => a.region === activeRegion)
                  const isExpanded = expanded === ing.id

                  return (
                    <div key={ing.id} className="bg-white rounded-2xl shadow-card overflow-hidden">
                      <button
                        onClick={() => setExpanded(isExpanded ? null : ing.id)}
                        className="w-full p-5 text-left flex items-start justify-between gap-4"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-ink-dark">{ing.name}</h3>
                            {ing.nameThai && <span className="text-stone-gray text-sm">({ing.nameThai})</span>}
                            <span className="text-xs bg-bamboo-light text-thai-emerald px-2 py-0.5 rounded-full border border-thai-jade/20">
                              {categories.find(c => c.id === ing.category)?.icon} {capitalise(ing.category)}
                            </span>
                          </div>
                          <p className="text-stone-gray text-sm line-clamp-2">{ing.description}</p>
                          {regionData && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {regionData.stores.slice(0, 3).map(store => (
                                <span key={store} className="text-xs bg-amber-50 text-thai-gold border border-thai-gold/20 px-2 py-0.5 rounded-full">
                                  🏪 {store}
                                </span>
                              ))}
                              {regionData.stores.length > 3 && (
                                <span className="text-xs text-stone-gray">+{regionData.stores.length - 3} more</span>
                              )}
                            </div>
                          )}
                        </div>
                        <span className="text-stone-gray text-xl flex-shrink-0 mt-1">{isExpanded ? '▲' : '▼'}</span>
                      </button>

                      {isExpanded && (
                        <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-4">
                          {/* Where to buy */}
                          {regionData && (
                            <div>
                              <h4 className="font-medium text-ink-dark text-sm mb-2">Where to Buy in {regions.find(r => r.id === activeRegion)?.label}</h4>
                              <div className="flex flex-wrap gap-2 mb-2">
                                {regionData.stores.map(store => (
                                  <span key={store} className="text-sm bg-bamboo-light/60 text-thai-emerald px-3 py-1 rounded-full border border-thai-jade/20">
                                    {store}
                                  </span>
                                ))}
                              </div>
                              {regionData.notes && (
                                <p className="text-xs text-stone-gray bg-amber-50 border border-thai-gold/20 rounded-xl p-3">
                                  💡 {regionData.notes}
                                </p>
                              )}
                            </div>
                          )}

                          {/* Substitutes */}
                          {ing.substitutes.length > 0 && (
                            <div>
                              <h4 className="font-medium text-ink-dark text-sm mb-2">Can&apos;t Find It? Try These Substitutes</h4>
                              <div className="flex flex-wrap gap-2">
                                {ing.substitutes.map(sub => (
                                  <span key={sub} className="text-sm bg-red-50 text-thai-lotus border border-thai-lotus/20 px-3 py-1 rounded-full">
                                    ↔ {sub}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Eco & Storage */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {ing.ecoNotes && (
                              <div className="bg-bamboo-light/40 border border-thai-jade/20 rounded-xl p-3">
                                <p className="text-xs font-medium text-thai-emerald mb-1">🌿 Eco Tips</p>
                                <p className="text-xs text-stone-gray">{ing.ecoNotes}</p>
                              </div>
                            )}
                            {ing.storageNotes && (
                              <div className="bg-amber-50/60 border border-thai-gold/20 rounded-xl p-3">
                                <p className="text-xs font-medium text-thai-gold mb-1">📦 Storage</p>
                                <p className="text-xs text-stone-gray">{ing.storageNotes}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right: Store directory */}
          <div>
            <AnimatedSection>
              <div className="bg-white rounded-3xl shadow-card p-5 sticky top-24">
                <h3 className="font-semibold text-ink-dark mb-4">
                  {regions.find(r => r.id === activeRegion)?.flag} Recommended Stores
                </h3>
                <div className="space-y-3">
                  {regionStores.map(store => (
                    <div key={store.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-bamboo-light/20 transition-colors">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-bamboo-light flex items-center justify-center text-sm">
                        {store.type === 'supermarket'   ? '🏪'
                        : store.type === 'asian-grocery' ? '🥢'
                        : store.type === 'market'        ? '🏮'
                        : '💻'}
                      </div>
                      <div>
                        <div className="font-medium text-sm text-ink-dark">{store.name}</div>
                        {store.notes && <div className="text-xs text-stone-gray mt-0.5 leading-relaxed">{store.notes}</div>}
                        <div className="text-xs text-thai-jade mt-1 capitalize">{store.type.replace('-', ' ')}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </main>
  )
}
