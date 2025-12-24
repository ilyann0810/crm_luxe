'use client'

import { useState } from 'react'
import { Search, Bell, Menu } from 'lucide-react'
import { Input, Avatar, AvatarFallback, Button, Badge } from '@/components/ui'
import { GlobalSearch } from './global-search'

export function DashboardHeader() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <>
      <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-6">
        {/* Mobile menu button */}
        <button className="lg:hidden p-2 -ml-2 text-neutral-600 hover:text-neutral-900">
          <Menu className="w-5 h-5" />
        </button>

        {/* Search trigger */}
        <div className="flex-1 max-w-md">
          <button
            onClick={() => setIsSearchOpen(true)}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-neutral-400 bg-neutral-50 rounded-lg border border-neutral-200 hover:border-neutral-300 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Search guests, reservations...</span>
            <kbd className="hidden sm:inline-flex ml-auto text-xs bg-white px-1.5 py-0.5 rounded border border-neutral-200">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full" />
          </button>

          {/* User menu */}
          <div className="flex items-center gap-3 pl-4 border-l border-neutral-200">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-neutral-900">Sarah Chen</p>
              <p className="text-xs text-neutral-500">Front Desk Manager</p>
            </div>
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary-100 text-primary-700">
                SC
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Global search modal */}
      <GlobalSearch open={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  )
}
