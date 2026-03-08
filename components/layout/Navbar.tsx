'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/recipes',       label: 'Recipes' },
  { href: '/meal-planner',  label: 'Meal Planner' },
  { href: '/ingredients',   label: 'Find Ingredients' },
  { href: '/eco-lifestyle', label: 'Eco Living' },
  { href: '/about',         label: 'About' },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-coconut-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🌿</span>
            <div>
              <span className={cn(
                'font-display font-bold text-xl transition-colors',
                scrolled ? 'text-forest-deep' : 'text-white'
              )}>
                Sawi&apos;s Kitchen
              </span>
              <p className={cn(
                'text-xs transition-colors leading-none',
                scrolled ? 'text-thai-jade' : 'text-bamboo-light'
              )}>
                Healthy Thai Cuisine
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                  pathname === link.href
                    ? 'bg-thai-emerald text-white'
                    : scrolled
                    ? 'text-ink-dark hover:bg-bamboo-light hover:text-thai-emerald'
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'md:hidden p-2 rounded-xl transition-colors',
              scrolled ? 'text-ink-dark hover:bg-bamboo-light' : 'text-white hover:bg-white/10'
            )}
          >
            <div className="w-5 h-5 flex flex-col justify-center gap-1">
              <span className={cn('block h-0.5 transition-all', scrolled ? 'bg-ink-dark' : 'bg-white', isOpen && 'rotate-45 translate-y-1.5')} />
              <span className={cn('block h-0.5 transition-all', scrolled ? 'bg-ink-dark' : 'bg-white', isOpen && 'opacity-0')} />
              <span className={cn('block h-0.5 transition-all', scrolled ? 'bg-ink-dark' : 'bg-white', isOpen && '-rotate-45 -translate-y-1.5')} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-coconut-white border-t border-bamboo-light overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                    pathname === link.href
                      ? 'bg-thai-emerald text-white'
                      : 'text-ink-dark hover:bg-bamboo-light hover:text-thai-emerald'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
