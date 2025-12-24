'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Hotel } from 'lucide-react'
import { Button } from '@/components/ui'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Features', href: '#features' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'About', href: '#about' },
]

export function LandingHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className={cn(
          'max-w-6xl mx-auto flex items-center justify-between h-14 px-6 rounded-2xl transition-all duration-300',
          scrolled
            ? 'bg-neutral-900/80 backdrop-blur-xl shadow-lg shadow-black/20 border border-white/10'
            : 'bg-black/30 backdrop-blur-md border border-white/10'
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
            <Hotel className="w-4 h-4 text-black" />
          </div>
          <span className="font-display font-semibold text-lg text-white">
            LuxeCRM
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navigation.map(item => (
            <Link
              key={item.name}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-2">
          <Link href="/dashboard">
            <Button
              variant="ghost"
              size="sm"
              className="text-neutral-300 hover:text-white hover:bg-white/10"
            >
              Login
            </Button>
          </Link>
          <Link href="#demo">
            <Button
              size="sm"
              className="bg-gradient-to-r from-primary-500 to-primary-600 text-black shadow-md shadow-primary-500/25 hover:shadow-lg hover:shadow-primary-500/30 transition-shadow"
            >
              Request Demo
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 -mr-2 text-neutral-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          'md:hidden mt-2 max-w-6xl mx-auto rounded-2xl overflow-hidden transition-all duration-300',
          mobileMenuOpen
            ? 'max-h-96 opacity-100 bg-neutral-900/90 backdrop-blur-xl border border-white/10 shadow-lg'
            : 'max-h-0 opacity-0'
        )}
      >
        <div className="p-4 space-y-2">
          {navigation.map(item => (
            <Link
              key={item.name}
              href={item.href}
              className="block px-4 py-2 text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-3 mt-3 border-t border-white/10 space-y-2">
            <Link href="/dashboard" className="block">
              <Button variant="outline" className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20">
                Login
              </Button>
            </Link>
            <Link href="#demo" className="block">
              <Button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-black">
                Request Demo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
