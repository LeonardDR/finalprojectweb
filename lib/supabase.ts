import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

let supabase: ReturnType<typeof createClient> | null = null

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey)
} else {
  console.warn('Supabase environment variables not configured. Some features may not work.')
}

export { supabase }

// Types
export interface Profile {
  id: string
  name: string
  title: string
  bio?: string
  email?: string
  location?: string
  profile_image_url?: string
  banner_image_url?: string
  github_url?: string
  linkedin_url?: string
  twitter_url?: string
  portfolio_url?: string
  skills?: string[]
  experience?: string
  education?: string
  created_at: string
  updated_at: string
}

export interface GuestbookEntry {
  id: string
  profile_id: string
  visitor_name: string
  visitor_email?: string
  message: string
  created_at: string
  updated_at: string
}
