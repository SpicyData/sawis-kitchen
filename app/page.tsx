'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { getFeaturedRecipes } from '@/lib/data/recipes'
import { ecoTips } from '@/lib/data/ecoTips'
import { RecipeCard } from '@/components/recipes/RecipeCard'
import { Button } from '@/components/ui/Button'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const features = [
  { icon: '🥢', title: 'Authentic Thai Recipes', desc: 'From Bangkok street food to northern curries — real flavours made accessible for everyday cooking.' },
  { icon: '📅', title: 'Smart Meal Planner', desc: 'Plan your entire week in minutes. Auto-generate shopping lists and track your nutrition goals.' },
  { icon: '🛒', title: 'Find Ingredients Near You', desc: 'We tell you exactly which supermarkets in the UK, Singapore or worldwide stock each ingredient.' },
  { icon: '⚡', title: 'Built for Busy Lives', desc: 'Most recipes are under 30 minutes. Batch-cook guides help you prep for the whole week on Sunday.' },
  { icon: '🌿', title: 'Eco-Friendly Living', desc: 'Every recipe has an eco score. We guide you towards seasonal, sustainable ingredient swaps.' },
  { icon: '💪', title: 'Designed for Weight Loss', desc: 'Low-calorie, high-protein Thai recipes that are deeply satisfying — not diet food.' },
]

export default function HomePage() {
  const featuredRecipes = getFeaturedRecipes()

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: `radial-gradient(circle at 25% 25%, rgba(200,150,62,0.4) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(64,145,108,0.4) 0%, transparent 50%)` }} />
        <motion.div animate={{ y: [0,-15,0], rotate: [0,5,0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-20 right-16 text-5xl opacity-30 hidden lg:block">🌿</motion.div>
        <motion.div animate={{ y: [0,10,0] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="absolute bottom-32 left-16 text-4xl opacity-25 hidden lg:block">🥢</motion.div>

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm text-white/90 text-sm px-4 py-2 rounded-full mb-6">
            <span>🌿</span><span>Eco-Friendly • Healthy • Authentic Thai</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight">
            Eat Thai.<br /><span className="text-thai-gold">Eat Well.</span><br />Live Green.
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Authentic Thai recipes for healthy weight loss, weekly meal planning, and eco-conscious living. Find every ingredient at your local UK or Singapore supermarket.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/recipes"><Button size="lg" variant="secondary" className="w-full sm:w-auto">🥢 Explore Recipes</Button></Link>
            <Link href="/meal-planner"><Button size="lg" variant="ghost" className="w-full sm:w-auto border-2 border-white/40 text-white hover:bg-white/10">📅 Plan My Week</Button></Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }} className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[{ value: '12+', label: 'Thai Recipes' }, { value: '< 30', label: 'Minutes Most' }, { value: '3', label: 'Continents' }].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold text-2xl text-thai-gold">{stat.value}</div>
                <div className="text-white/60 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-20 bg-thai-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <h2 className="font-display font-bold text-4xl text-ink-dark mb-4">Everything You Need for Healthy Thai Cooking</h2>
            <p className="text-stone-gray text-lg max-w-2xl mx-auto">Designed for the modern lifestyle — fast, healthy, sustainable, and delicious.</p>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <StaggerItem key={f.title}>
                <div className="bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover transition-shadow h-full">
                  <div className="text-3xl mb-4">{f.icon}</div>
                  <h3 className="font-semibold text-ink-dark text-lg mb-2">{f.title}</h3>
                  <p className="text-stone-gray text-sm leading-relaxed">{f.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display font-bold text-4xl text-ink-dark mb-2">Featured Recipes</h2>
              <p className="text-stone-gray">Our most loved Thai dishes — quick, healthy and delicious.</p>
            </div>
            <Link href="/recipes"><Button variant="outline" size="sm">View All →</Button></Link>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRecipes.map(recipe => (
              <StaggerItem key={recipe.id}><RecipeCard recipe={recipe} /></StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Meal Planner Teaser */}
      <section className="py-20 bg-forest-deep text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <div className="inline-flex items-center gap-2 bg-thai-jade/30 border border-thai-jade/40 text-bamboo-light text-sm px-4 py-2 rounded-full mb-6">📅 Meal Planning Made Easy</div>
              <h2 className="font-display font-bold text-4xl lg:text-5xl mb-6 leading-tight">Plan Your Whole Week in<span className="text-thai-gold"> 5 Minutes</span></h2>
              <p className="text-bamboo-light text-lg mb-6 leading-relaxed">Our weekly meal planner automatically generates your shopping list, tracks your nutrition, and helps you stay on track with your health goals — all saved to your device.</p>
              <ul className="space-y-2 mb-8">
                {['✅ Auto-generated shopping list', '✅ Calorie and macro tracking', '✅ Works offline on mobile', '✅ Save multiple week plans'].map(i => (
                  <li key={i} className="text-bamboo-light text-sm">{i}</li>
                ))}
              </ul>
              <Link href="/meal-planner"><Button variant="secondary" size="lg">Start Planning Free →</Button></Link>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div className="bg-thai-emerald/20 border border-thai-jade/30 rounded-3xl p-6">
                <div className="text-sm text-bamboo-light mb-4 font-medium">This Week&apos;s Plan Preview</div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs mb-3">
                  {['M','T','W','T','F','S','S'].map((d,i) => <div key={i} className="text-thai-gold font-semibold py-1">{d}</div>)}
                </div>
                {['Breakfast','Lunch','Dinner'].map(meal => (
                  <div key={meal} className="mb-2">
                    <div className="text-xs text-bamboo-light/60 mb-1">{meal}</div>
                    <div className="grid grid-cols-7 gap-1">
                      {[0,1,2,3,4,5,6].map(i => (
                        <div key={i} className={`h-8 rounded-lg flex items-center justify-center text-xs ${i < 5 ? 'bg-thai-jade/30 border border-thai-jade/40' : 'bg-white/5 border border-white/10'}`}>
                          {i < 5 ? '🥢' : ''}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="mt-4 pt-4 border-t border-thai-jade/20 text-xs text-bamboo-light flex justify-between">
                  <span>Avg: 1,450 kcal/day</span><span>85g protein/day</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Eco Strip */}
      <section className="py-20 bg-bamboo-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-thai-jade/10 border border-thai-jade/20 text-thai-emerald text-sm px-4 py-2 rounded-full mb-4">🌍 Eco-Friendly Lifestyle</div>
            <h2 className="font-display font-bold text-4xl text-ink-dark mb-4">Cook Thai. Tread Lightly.</h2>
            <p className="text-stone-gray max-w-xl mx-auto">Every recipe comes with an eco score and sustainability tips. Small choices in the kitchen add up to a big positive impact.</p>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ecoTips.slice(0, 4).map(tip => (
              <StaggerItem key={tip.id}>
                <div className="bg-white rounded-2xl p-5 shadow-card h-full">
                  <div className="text-2xl mb-3">{tip.icon}</div>
                  <h4 className="font-semibold text-ink-dark text-sm mb-2">{tip.title}</h4>
                  <p className="text-stone-gray text-xs leading-relaxed">{tip.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <AnimatedSection className="text-center mt-10">
            <Link href="/eco-lifestyle"><Button variant="outline" size="md">Explore Eco Living →</Button></Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Ingredient CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-thai-gold/20 text-thai-gold text-sm px-4 py-2 rounded-full mb-6">🛒 Can&apos;t Find Thai Ingredients?</div>
            <h2 className="font-display font-bold text-4xl text-ink-dark mb-4">We Know Where to Shop in<br /><span className="text-thai-emerald">UK, Singapore & Beyond</span></h2>
            <p className="text-stone-gray text-lg mb-8 max-w-2xl mx-auto">Fish sauce, galangal, kaffir lime leaves — we tell you exactly which supermarkets carry each ingredient, with substitution tips if you still can&apos;t find it.</p>
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              {['🇬🇧 Tesco, Waitrose, Wing Yip', '🇸🇬 FairPrice, Cold Storage, Tekka Market', '🌍 Amazon & Online Grocers'].map(store => (
                <span key={store} className="bg-bamboo-light text-thai-emerald text-sm px-4 py-2 rounded-full border border-thai-jade/20">{store}</span>
              ))}
            </div>
            <Link href="/ingredients"><Button size="lg" variant="primary">Find Ingredients Near Me →</Button></Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
