import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-forest-deep text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🌿</span>
              <span className="font-display font-bold text-xl">Sawi&apos;s Kitchen</span>
            </div>
            <p className="text-bamboo-light text-sm leading-relaxed max-w-xs">
              Authentic Thai recipes designed for healthy living, eco-conscious choices, and the busy modern lifestyle — wherever you are in the world.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs bg-thai-jade/30 text-bamboo-light px-3 py-1 rounded-full border border-thai-jade/40">
                🌍 Eco-Friendly Kitchen
              </span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-thai-gold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-bamboo-light">
              {[
                { href: '/recipes',       label: 'All Recipes' },
                { href: '/meal-planner',  label: 'Meal Planner' },
                { href: '/ingredients',   label: 'Find Ingredients' },
                { href: '/eco-lifestyle', label: 'Eco Living' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-thai-gold mb-3">About</h4>
            <ul className="space-y-2 text-sm text-bamboo-light">
              {[
                { href: '/about', label: 'Our Story' },
                { href: '/about#mission', label: 'Our Mission' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="font-semibold text-thai-gold mb-2 text-sm">Available On</h4>
              <div className="flex flex-col gap-1 text-xs text-bamboo-light">
                <span>🌐 Web App</span>
                <span>📱 Mobile App (coming soon)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-thai-jade/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-bamboo-light/60">
          <p>© 2026 Sawi&apos;s Kitchen. Made with 🌿 for healthy living.</p>
          <p>Designed for UK 🇬🇧 • Singapore 🇸🇬 • Worldwide 🌍</p>
        </div>
      </div>
    </footer>
  )
}
