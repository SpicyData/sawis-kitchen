import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

const values = [
  { icon: '🥢', title: 'Authentic Flavours', desc: 'Real Thai recipes from Thailand — not adapted western versions. Every dish respects its origins.' },
  { icon: '💚', title: 'Health-First Design', desc: 'Every recipe is nutritionally balanced with calorie counts and macro info, designed to support weight loss and healthy living.' },
  { icon: '🌍', title: 'Eco-Conscious', desc: 'We believe good food should be good for the planet too. Eco scores, seasonal guides and sustainability tips are built into everything.' },
  { icon: '⚡', title: 'Fast & Accessible', desc: 'For busy professionals, parents and students. Most recipes are under 30 minutes and use ingredients you can find near you.' },
  { icon: '🇬🇧🇸🇬', title: 'Designed for Diaspora', desc: 'Built for Thai and SE Asian food lovers living in the UK, Singapore and beyond — we know exactly where to find your ingredients.' },
  { icon: '📱', title: 'Works Everywhere', desc: 'Full web app on any browser, optimised for mobile. Your meal plans are saved locally to your device — no login required.' },
]

const stats = [
  { value: '12+', label: 'Authentic Recipes', icon: '🍜' },
  { value: '3', label: 'Regions Supported', icon: '🌍' },
  { value: '100%', label: 'Free to Use', icon: '💚' },
  { value: '< 30', label: 'Min Avg Cook Time', icon: '⚡' },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-thai-cream pt-16">
      {/* Hero */}
      <div className="bg-hero-gradient text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `radial-gradient(circle at 70% 30%, rgba(200,150,62,0.8) 0%, transparent 60%)` }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-5xl mb-4">👩‍🍳</div>
          <h1 className="font-display font-bold text-5xl lg:text-6xl mb-6">
            Hi, I&apos;m <span className="text-thai-gold">Sawi</span>
          </h1>
          <p className="text-bamboo-light text-xl leading-relaxed max-w-3xl mx-auto">
            A Thai-born food lover living abroad, who wanted to eat healthily, cook authentically, and live sustainably —
            without spending hours searching for hard-to-find ingredients or complicated recipes.
          </p>
        </div>
      </div>

      {/* Story */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <div id="mission" className="prose prose-lg max-w-none">
              <h2 className="font-display font-bold text-3xl text-ink-dark mb-6">The Story Behind Sawi&apos;s Kitchen</h2>
              <p className="text-stone-gray leading-relaxed mb-5">
                Moving from Thailand to the UK, I faced the same struggle every Thai expat knows — where do you find holy basil?
                Which supermarket stocks galangal? And if I can&apos;t find kaffir lime leaves, what can I use instead?
              </p>
              <p className="text-stone-gray leading-relaxed mb-5">
                I also wanted to eat healthily without giving up the food I loved. Thai cuisine is naturally rich in vegetables,
                lean proteins, and aromatic herbs — it&apos;s one of the world&apos;s great healthy cuisines when you cook it properly.
                But most recipe sites either adapt Thai food beyond recognition or ignore the health angle entirely.
              </p>
              <p className="text-stone-gray leading-relaxed mb-5">
                Sawi&apos;s Kitchen was born from that gap. A place for authentic Thai recipes with real nutritional information,
                a meal planner built for busy weeks, and a practical ingredient guide for cooks in the UK, Singapore, and worldwide.
              </p>
              <p className="text-stone-gray leading-relaxed">
                And because I care deeply about the environment, every recipe has an eco score, and we provide seasonal ingredient
                guides to help you cook sustainably — wherever in the world you are.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-thai-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map(stat => (
              <StaggerItem key={stat.label}>
                <div className="bg-white rounded-2xl p-5 text-center shadow-card">
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="font-display font-bold text-3xl text-thai-emerald">{stat.value}</div>
                  <div className="text-stone-gray text-xs mt-1">{stat.label}</div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-display font-bold text-4xl text-ink-dark mb-3">What We Stand For</h2>
            <p className="text-stone-gray max-w-xl mx-auto">Six principles that guide every recipe, every feature, every decision.</p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(v => (
              <StaggerItem key={v.title}>
                <div className="bg-thai-cream rounded-3xl p-6 border border-bamboo-light h-full">
                  <div className="text-3xl mb-4">{v.icon}</div>
                  <h3 className="font-semibold text-ink-dark text-lg mb-2">{v.title}</h3>
                  <p className="text-stone-gray text-sm leading-relaxed">{v.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 bg-thai-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <AnimatedSection className="text-center mb-10">
            <h2 className="font-display font-bold text-4xl text-ink-dark mb-3">What&apos;s Coming</h2>
            <p className="text-stone-gray">Sawi&apos;s Kitchen is growing. Here&apos;s what&apos;s on the horizon.</p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="space-y-4">
              {[
                { status: 'live',   label: 'Web App',                  desc: 'Full recipe library, meal planner, ingredient finder' },
                { status: 'live',   label: 'Meal Planner',             desc: 'Weekly planning with auto shopping list' },
                { status: 'coming', label: 'iOS & Android App',        desc: 'Native mobile experience with offline support' },
                { status: 'coming', label: 'More Thai Regions',        desc: 'Northern, Isaan, Southern Thai cuisine deep-dives' },
                { status: 'coming', label: 'Community Recipes',        desc: 'User-submitted recipes from the Thai diaspora' },
                { status: 'coming', label: 'Grocery Delivery Links',   desc: 'Direct links to order ingredients from Ocado, RedMart, Amazon' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4 bg-white rounded-2xl p-4 shadow-card">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs mt-0.5 ${
                    item.status === 'live' ? 'bg-thai-emerald text-white' : 'bg-gray-200 text-stone-gray'
                  }`}>
                    {item.status === 'live' ? '✓' : '○'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-ink-dark">{item.label}</span>
                      {item.status === 'live' && (
                        <span className="text-xs bg-bamboo-light text-thai-emerald px-2 py-0.5 rounded-full">Live</span>
                      )}
                      {item.status === 'coming' && (
                        <span className="text-xs bg-amber-50 text-thai-gold px-2 py-0.5 rounded-full">Coming Soon</span>
                      )}
                    </div>
                    <p className="text-stone-gray text-sm mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-forest-deep text-white text-center">
        <AnimatedSection className="max-w-2xl mx-auto px-4">
          <h2 className="font-display font-bold text-4xl mb-4">Start Cooking Today</h2>
          <p className="text-bamboo-light text-lg mb-8">Explore our Thai recipes, plan your week, and find your ingredients.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/recipes"><Button variant="secondary" size="lg">🥢 Explore Recipes</Button></Link>
            <Link href="/meal-planner"><Button variant="ghost" size="lg" className="border-2 border-white/40 text-white hover:bg-white/10">📅 Plan My Week</Button></Link>
          </div>
        </AnimatedSection>
      </section>
    </main>
  )
}
