'use client'

import { useEffect, useState } from 'react'
import { Profile, GuestbookEntry } from '@/lib/supabase'
import ProfileHeader from './ProfileHeader'
import SkillsSection from './SkillsSection'
import GuestbookForm from './GuestbookForm'
import GuestbookList from './GuestbookList'
import { Card } from '@/components/ui/card'

interface ProfileDashboardProps {
  initialProfile: Profile | null
}

export default function ProfileDashboard({
  initialProfile,
}: ProfileDashboardProps) {
  const [profile, setProfile] = useState<Profile | null>(initialProfile)
  const [guestbookEntries, setGuestbookEntries] = useState<GuestbookEntry[]>(
    []
  )
  const [isLoading, setIsLoading] = useState(!initialProfile)

  useEffect(() => {
    const fetchData = async () => {
      if (!profile) {
        // Fetch the first profile
        try {
          const res = await fetch('/api/profile')
          const data = await res.json()
          if (data.profiles && data.profiles.length > 0) {
            setProfile(data.profiles[0])
          }
        } catch (error) {
          console.error('Error fetching profile:', error)
        }
      }

      // Fetch guestbook entries
      if (initialProfile?.id || profile?.id) {
        try {
          const profileId = profile?.id || initialProfile?.id
          const res = await fetch(`/api/guestbook?profileId=${profileId}`)
          const data = await res.json()
          setGuestbookEntries(data.entries || [])
        } catch (error) {
          console.error('Error fetching guestbook:', error)
        }
      }

      setIsLoading(false)
    }

    fetchData()
  }, [initialProfile, profile?.id])

  const handleEntryAdded = async () => {
    // Refresh guestbook entries
    if (profile?.id) {
      try {
        const res = await fetch(`/api/guestbook?profileId=${profile.id}`)
        const data = await res.json()
        setGuestbookEntries(data.entries || [])
      } catch (error) {
        console.error('Error refreshing guestbook:', error)
      }
    }
  }

  if (isLoading && !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-border border-t-accent mx-auto mb-4"></div>
          <p className="text-foreground">Loading profile...</p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Card className="border border-accent/20 bg-card p-8 text-center max-w-lg">
          <h2 className="mb-4 text-3xl font-bold text-accent">
            No Profile Found
          </h2>
          <p className="mb-6 text-foreground/80 text-lg">
            Your profile hasn't been set up yet. Follow these steps to get started:
          </p>
          <div className="space-y-4 text-left">
            <div className="bg-card/50 border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-2">Setup Instructions:</h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-foreground/80">
                <li>Open your Supabase dashboard</li>
                <li>Go to SQL Editor</li>
                <li>Create the profiles and guestbook_entries tables</li>
                <li>Insert your profile data</li>
                <li>Refresh this page</li>
              </ol>
            </div>
            <p className="text-sm text-muted-foreground">
              Check the <span className="text-accent">SUPABASE_SETUP.md</span> file in the project root for detailed SQL commands and setup guide.
            </p>
          </div>
          <a
            href="https://supabase.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block px-6 py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Go to Supabase
          </a>
        </Card>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Profile Header */}
        <section className="mb-12">
          <ProfileHeader profile={profile} />
        </section>

        {/* Main Content Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Left Column - About & Experience */}
          <div className="md:col-span-2 space-y-8">
            {/* About Section */}
            {profile.experience && (
              <Card className="border border-border bg-card p-6">
                <h2 className="mb-4 text-2xl font-bold text-foreground">
                  Experience
                </h2>
                <div
                  className="prose prose-invert max-w-none text-foreground/80"
                  dangerouslySetInnerHTML={{ __html: profile.experience }}
                />
              </Card>
            )}

            {/* Education Section */}
            {profile.education && (
              <Card className="border border-border bg-card p-6">
                <h2 className="mb-4 text-2xl font-bold text-foreground">
                  Education
                </h2>
                <div
                  className="prose prose-invert max-w-none text-foreground/80"
                  dangerouslySetInnerHTML={{ __html: profile.education }}
                />
              </Card>
            )}

            {/* Guestbook Section */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Guestbook</h2>
              <GuestbookForm
                profileId={profile.id}
                onEntryAdded={handleEntryAdded}
              />
              <GuestbookList
                entries={guestbookEntries}
                isLoading={isLoading}
              />
            </section>
          </div>

          {/* Right Column - Skills & Info */}
          <div className="space-y-8">
            <SkillsSection profile={profile} />

            {/* Contact Info */}
            <Card className="border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-bold text-foreground">Contact</h2>
              <div className="space-y-3 text-sm">
                {profile.email && (
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-accent hover:underline"
                    >
                      {profile.email}
                    </a>
                  </div>
                )}
                {profile.location && (
                  <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="text-foreground">{profile.location}</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}