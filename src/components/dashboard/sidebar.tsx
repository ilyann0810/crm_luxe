'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  Calendar,
  BarChart3,
  Sparkles,
  Settings,
  LogOut,
  Hotel,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Guests', href: '/guests', icon: Users },
  { name: 'Reservations', href: '/reservations', icon: Calendar },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Upsells', href: '/upsells', icon: Sparkles },
]

const bottomNav = [
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-neutral-200">
      {/* Logo */}
      <div className="h-16 flex items-center gap-2 px-6 border-b border-neutral-100">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-navy-500 to-primary-500 flex items-center justify-center">
          <Hotel className="w-5 h-5 text-white" />
        </div>
        <span className="font-display font-semibold text-xl text-neutral-900">
          LuxeCRM
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navigation.map(item => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-navy-50 text-navy-600'
                  : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
              )}
            >
              <item.icon
                className={cn(
                  'w-5 h-5',
                  isActive ? 'text-navy-500' : 'text-neutral-400'
                )}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Bottom navigation */}
      <div className="px-4 py-4 border-t border-neutral-100 space-y-1">
        {bottomNav.map(item => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-navy-50 text-navy-600'
                  : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
              )}
            >
              <item.icon className="w-5 h-5 text-neutral-400" />
              {item.name}
            </Link>
          )
        })}

        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 w-full transition-colors">
          <LogOut className="w-5 h-5 text-neutral-400" />
          Logout
        </button>
      </div>
    </aside>
  )
}
