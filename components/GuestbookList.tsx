'use client'

import { GuestbookEntry } from '@/lib/supabase'
import { Card } from '@/components/ui/card'
import { formatDistanceToNow } from 'date-fns'

interface GuestbookListProps {
  entries: GuestbookEntry[]
  isLoading: boolean
}

export default function GuestbookList({ entries, isLoading }: GuestbookListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card
            key={i}
            className="border border-border bg-card p-6 animate-pulse"
          >
            <div className="h-4 w-1/3 rounded bg-muted"></div>
            <div className="mt-2 h-3 w-1/2 rounded bg-muted"></div>
          </Card>
        ))}
      </div>
    )
  }

  if (!entries || entries.length === 0) {
    return (
      <div className="rounded-lg border-2 border-dashed border-border bg-card p-8 text-center">
        <p className="text-muted-foreground">
          No guestbook entries yet. Be the first to sign!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {entries.map((entry) => (
        <Card
          key={entry.id}
          className="border border-border bg-card p-6 transition-all hover:border-accent hover:shadow-lg"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">
                {entry.visitor_name}
              </h4>
              {entry.visitor_email && (
                <p className="text-sm text-muted-foreground">
                  {entry.visitor_email}
                </p>
              )}
              <p className="mt-2 leading-relaxed text-foreground/80">
                {entry.message}
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(entry.created_at), {
              addSuffix: true,
            })}
          </p>
        </Card>
      ))}
    </div>
  )
}
