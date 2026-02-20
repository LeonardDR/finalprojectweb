import { Injectable } from '@nestjs/common'
import { createClient, SupabaseClient } from '@supabase/supabase-js'

interface GuestbookEntry {
  id: string
  profile_id: string
  visitor_name: string
  visitor_email?: string
  message: string
  created_at: string
  updated_at: string
}

interface CreateGuestbookEntryDto {
  profile_id: string
  visitor_name: string
  visitor_email?: string
  message: string
}

@Injectable()
export class GuestbookService {
  private supabase: SupabaseClient

  constructor() {
    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Missing Supabase environment variables')
    }

    this.supabase = createClient(supabaseUrl, supabaseKey)
  }

  async findByProfile(profileId: string): Promise<GuestbookEntry[]> {
    const { data, error } = await this.supabase
      .from('guestbook_entries')
      .select('*')
      .eq('profile_id', profileId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
  }

  async create(
    createDto: CreateGuestbookEntryDto
  ): Promise<GuestbookEntry> {
    const { data, error } = await this.supabase
      .from('guestbook_entries')
      .insert([createDto])
      .select()
      .single()

    if (error) throw error
    return data
  }

  async findOne(id: string): Promise<GuestbookEntry> {
    const { data, error } = await this.supabase
      .from('guestbook_entries')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  }

  async remove(id: string): Promise<void> {
    const { error } = await this.supabase
      .from('guestbook_entries')
      .delete()
      .eq('id', id)

    if (error) throw error
  }

  async getStats(profileId: string): Promise<any> {
    const entries = await this.findByProfile(profileId)

    const recentEntries = entries.slice(0, 5)
    const totalEntries = entries.length

    return {
      profile_id: profileId,
      total_entries: totalEntries,
      recent_entries: recentEntries,
    }
  }
}
