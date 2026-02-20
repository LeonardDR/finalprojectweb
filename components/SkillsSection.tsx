'use client'

import { Profile } from '@/lib/supabase'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface SkillsSectionProps {
  profile: Profile
}

export default function SkillsSection({ profile }: SkillsSectionProps) {
  const skills = profile.skills || [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'PostgreSQL',
    'Supabase',
    'REST API',
    'HTML/CSS',
    'Vue.js',
    'Flask',
    'Nest.js',
  ]

  return (
    <Card className="border border-border bg-card p-6">
      <h2 className="mb-6 text-2xl font-bold text-foreground">Skills</h2>
      
      <div className="grid gap-6 md:grid-cols-2">
        {/* Frontend Skills */}
        <div>
          <h3 className="mb-3 font-semibold text-accent">Frontend</h3>
          <div className="flex flex-wrap gap-2">
            {['React', 'Vue.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'].map(
              (skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  {skill}
                </Badge>
              )
            )}
          </div>
        </div>

        {/* Backend Skills */}
        <div>
          <h3 className="mb-3 font-semibold text-accent">Backend</h3>
          <div className="flex flex-wrap gap-2">
            {['Node.js', 'Nest.js', 'Flask', 'REST API', 'PostgreSQL', 'Supabase'].map(
              (skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  {skill}
                </Badge>
              )
            )}
          </div>
        </div>
      </div>

      {/* Tools */}
      <div className="mt-6">
        <h3 className="mb-3 font-semibold text-accent">Tools & Platforms</h3>
        <div className="flex flex-wrap gap-2">
          {['Git', 'GitHub', 'Vercel', 'Docker', 'VS Code', 'Figma'].map(
            (tool) => (
              <Badge
                key={tool}
                variant="outline"
                className="border-border text-foreground"
              >
                {tool}
              </Badge>
            )
          )}
        </div>
      </div>
    </Card>
  )
}
