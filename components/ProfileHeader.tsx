'use client'

import { Profile } from '@/lib/supabase'
import { Github, Linkedin, Twitter, Globe } from 'lucide-react'
import Image from 'next/image'

interface ProfileHeaderProps {
  profile: Profile
}

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  const socialLinks = [
    { icon: Github, url: profile.github_url, label: 'GitHub' },
    { icon: Linkedin, url: profile.linkedin_url, label: 'LinkedIn' },
    { icon: Twitter, url: profile.twitter_url, label: 'Twitter' },
    { icon: Globe, url: profile.portfolio_url, label: 'Portfolio' },
  ]

  return (
    <div className="relative">
      {/* Banner */}
      {profile.banner_image_url && (
        <div className="relative h-48 w-full overflow-hidden rounded-lg">
          <Image
            src={profile.banner_image_url}
            alt="Banner"
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Profile Content */}
      <div className="relative px-6 pb-6">
        {/* Profile Image */}
        <div className="-mt-16 mb-4 flex items-end gap-4">
          {profile.profile_image_url && (
            <div className="relative h-32 w-32 overflow-hidden rounded-lg border-4 border-card bg-card">
              <Image
                src={profile.profile_image_url}
                alt={profile.name}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-foreground">{profile.name}</h1>
            <p className="text-lg text-accent">{profile.title}</p>
          </div>
        </div>

        {/* Bio */}
        {profile.bio && (
          <p className="mb-4 max-w-2xl text-base leading-relaxed text-foreground/80">
            {profile.bio}
          </p>
        )}

        {/* Location */}
        {profile.location && (
          <p className="mb-4 text-sm text-muted-foreground">
            📍 {profile.location}
          </p>
        )}

        {/* Social Links */}
        <div className="flex gap-2">
          {socialLinks.map(
            (link) =>
              link.url && (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-secondary p-2 text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  aria-label={link.label}
                >
                  <link.icon size={20} />
                </a>
              )
          )}
        </div>
      </div>
    </div>
  )
}
