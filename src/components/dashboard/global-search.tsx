'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, User, Calendar, Loader2, ArrowRight } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import { Input, Badge } from '@/components/ui'
import { useGuestSearch } from '@/lib/hooks/use-guests'
import { cn, debounce } from '@/lib/utils'
import type { SearchResult } from '@/types'

interface GlobalSearchProps {
  open: boolean
  onClose: () => void
}

export function GlobalSearch({ open, onClose }: GlobalSearchProps) {
  const [query, setQuery] = useState('')
  const router = useRouter()
  const { data: results, isLoading } = useGuestSearch(query)

  // Handle keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        // Toggle would require more state management
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSelect = (result: SearchResult) => {
    if (result.type === 'guest') {
      router.push(`/guests/${result.id}`)
    } else {
      router.push(`/reservations/${result.id}`)
    }
    onClose()
    setQuery('')
  }

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg bg-white rounded-xl shadow-elevated z-50 overflow-hidden">
          {/* Search input */}
          <div className="flex items-center gap-3 px-4 border-b border-neutral-100">
            <Search className="w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search guests, reservations..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="flex-1 py-4 text-base outline-none placeholder:text-neutral-400"
              autoFocus
            />
            {isLoading && <Loader2 className="w-5 h-5 text-neutral-400 animate-spin" />}
          </div>

          {/* Results */}
          <div className="max-h-[400px] overflow-y-auto">
            {query.length < 2 ? (
              <div className="p-8 text-center text-neutral-500 text-sm">
                Type at least 2 characters to search
              </div>
            ) : results && results.length > 0 ? (
              <div className="py-2">
                {results.map(result => (
                  <button
                    key={`${result.type}-${result.id}`}
                    onClick={() => handleSelect(result)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-neutral-50 transition-colors text-left"
                  >
                    <div
                      className={cn(
                        'w-10 h-10 rounded-lg flex items-center justify-center',
                        result.type === 'guest'
                          ? 'bg-navy-100 text-navy-600'
                          : 'bg-primary-100 text-primary-600'
                      )}
                    >
                      {result.type === 'guest' ? (
                        <User className="w-5 h-5" />
                      ) : (
                        <Calendar className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-neutral-900 truncate">
                        {result.title}
                      </p>
                      <p className="text-sm text-neutral-500 truncate">
                        {result.subtitle}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {result.type}
                    </Badge>
                    <ArrowRight className="w-4 h-4 text-neutral-400" />
                  </button>
                ))}
              </div>
            ) : query.length >= 2 && !isLoading ? (
              <div className="p-8 text-center text-neutral-500 text-sm">
                No results found for "{query}"
              </div>
            ) : null}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
            <div className="flex items-center gap-2">
              <kbd className="px-1.5 py-0.5 bg-neutral-100 rounded">↑↓</kbd>
              <span>Navigate</span>
              <kbd className="px-1.5 py-0.5 bg-neutral-100 rounded ml-2">↵</kbd>
              <span>Select</span>
            </div>
            <div>
              <kbd className="px-1.5 py-0.5 bg-neutral-100 rounded">Esc</kbd>
              <span className="ml-1">to close</span>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
