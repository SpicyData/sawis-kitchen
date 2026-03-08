import Link from 'next/link'
import { ecoTips, seasonalIngredients } from '@/lib/data/ecoTips'
import { Button } from '@/components/ui/Button'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const currentMonth = new Date().getMonth() + 1

const carbonData = [
  { ingredient: 'Tofu (local)', kg: 2.0, color: 'bg-thai-emerald' },
  { ingredient: 'Chicken breast', kg: 6.9, color: 'bg-thai-jade' },
  { ingredient: 'Vegetables (seasonal)', kg: 0.5, color: 'bg-bamboo' },
  { ingredient: 'Rice (jasmine)', kg: 2.7, color: 'bg-thai-gold' },
  { ingredient: 'Coconut milk (canned)', kg: 1.2, color: 'bg-amber-400' },
  { ingredient: 'Prawns (farmed)', kg: 18.0, color: 'bg-spice-orange' },
]

const maxCarbon = Math.max(...carbonData.map(d => d.kg))

export default function EcoLifestylePage() {
  const ukSeasonal = seasonalIngredients.filter(
    s => s.region === 'uk' && s.months.includes(currentMonth)
  )
  const sgSeasonal = seasonalIngredients.filter(
    s => s.region === 'singapore' && s.months.includes(currentMonth)
  )

  return (
    <main className="min-h-screen bg-thai-cream pt-16">
      {/* Header */}
      <div className="relative bg-forest-deep text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `radial-gradient(circle at 20% 50%, rgba(200,150,62,0.6) 0%, transparent 60%)` }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-5xl mb-4">🌍</div>
          <h1 className="font-display font-bold text-5xl mb-4">Eco-Friendly Kitchen</h1>
          <p className="text-bamboo-light text-xl max-w-2xl mx-auto leading-relaxed">
            Cook Thai food with a lighter footprint. Small daily choices add up to meaningful change for our planet.
          </p>
        </div>
      </div>

      {/* Seasonal ingredients */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-bamboo-light border border-thai-jade/20 text-thai-emerald text-sm px-4 py-2 rounded-full mb-4">
              🌱 What&apos;s in Season Right Now
            </div>
            <h2 className="font-display font-bold text-4xl text-ink-dark mb-3">Cook What&apos;s in Season</h2>
            <p className="text-stone-gray max-w-xl mx-auto">
              Seasonal produce is fresher, cheaper and significantly more eco-friendly. Here&apos;s what&apos;s available this month.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* UK Seasonal */}
            <AnimatedSection direction="left">
              <div className="bg-thai-cream rounded-3xl p-6 border border-bamboo-light">
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-2xl">🇬🇧</span>
                  <h3 className="font-semibold text-ink-dark">United Kingdom — In Season Now</h3>
                </div>
                {ukSeasonal.length > 0 ? (
                  <div className="space-y-3">
                    {ukSeasonal.map(item => (
                      <div key={item.name} className="flex items-start gap-3 bg-white rounded-xl p-3">
                        <span className="text-xl">🌿</span>
                        <div>
                          <div className="font-medium text-sm text-ink-dark">{item.name}</div>
                          <div className="text-xs text-stone-gray mt-0.5">{item.tip}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-stone-gray text-sm">Check back next month for seasonal picks.</p>
                )}
              </div>
            </AnimatedSection>

            {/* Singapore Seasonal */}
            <AnimatedSection direction="right">
              <div className="bg-thai-cream rounded-3xl p-6 border border-bamboo-light">
                <div className="flex items-center gap-2 mb-5">
                  <span className="text-2xl">🇸🇬</span>
                  <h3 className="font-semibold text-ink-dark">Singapore — Available Now</h3>
                </div>
                {sgSeasonal.length > 0 ? (
                  <div className="space-y-3">
                    {sgSeasonal.map(item => (
                      <div key={item.name} className="flex items-start gap-3 bg-white rounded-xl p-3">
                        <span className="text-xl">🌴</span>
                        <div>
                          <div className="font-medium text-sm text-ink-dark">{item.name}</div>
                          <div className="text-xs text-stone-gray mt-0.5">{item.tip}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-stone-gray text-sm">Check back next month for seasonal picks.</p>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Eco Tips Grid */}
      <section className="py-16 bg-bamboo-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display font-bold text-4xl text-ink-dark mb-3">10 Ways to Cook Greener</h2>
            <p className="text-stone-gray max-w-xl mx-auto">Practical, actionable tips for every Thai home cook.</p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {ecoTips.map(tip => (
              <StaggerItem key={tip.id}>
                <div className="bg-white rounded-2xl p-5 shadow-card h-full hover:shadow-card-hover transition-shadow">
                  <div className="text-3xl mb-3">{tip.icon}</div>
                  <div className="text-xs font-medium text-thai-jade uppercase tracking-wide mb-2">
                    {tip.category.replace('-', ' ')}
                  </div>
                  <h4 className="font-semibold text-ink-dark mb-2">{tip.title}</h4>
                  <p className="text-stone-gray text-sm leading-relaxed">{tip.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Carbon footprint */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display font-bold text-4xl text-ink-dark mb-3">Carbon Footprint of Thai Ingredients</h2>
            <p className="text-stone-gray max-w-xl mx-auto">
              kg CO₂ equivalent per kg of ingredient. Lower is better for the planet.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-thai-cream rounded-3xl p-6 space-y-4">
              {carbonData.sort((a, b) => a.kg - b.kg).map(item => (
                <div key={item.ingredient} className="flex items-center gap-4">
                  <div className="w-44 text-sm text-ink-dark text-right flex-shrink-0">{item.ingredient}</div>
                  <div className="flex-1 bg-white rounded-full h-5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${item.color}`}
                      style={{ width: `${(item.kg / maxCarbon) * 100}%` }}
                    />
                  </div>
                  <div className="w-16 text-sm text-stone-gray flex-shrink-0">{item.kg} kg</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-stone-gray mt-4 text-center">Data based on industry averages. Actual values vary by farming method and location.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-forest-deep text-white text-center">
        <AnimatedSection className="max-w-2xl mx-auto px-4">
          <h2 className="font-display font-bold text-4xl mb-4">Start Your Eco-Friendly Thai Kitchen Today</h2>
          <p className="text-bamboo-light text-lg mb-8">
            Browse recipes with our highest eco scores — delicious, healthy, and kind to the planet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/recipes?sort=ecoScore">
              <Button variant="secondary" size="lg">🌿 Browse Eco Recipes</Button>
            </Link>
            <Link href="/ingredients">
              <Button variant="ghost" size="lg" className="border-2 border-white/40 text-white hover:bg-white/10">
                🛒 Sustainable Ingredients
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </main>
  )
}
