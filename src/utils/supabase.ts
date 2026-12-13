import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { COMPANY } from '@/data/company';

export type EnquiryStatus = 'new' | 'quoted' | 'booked' | 'closed';

export interface EnquiryRecord {
  id: string;
  created_at: string;
  customer_name: string;
  mobile: string;
  email: string | null;
  pickup_location: string;
  delivery_location: string;
  vehicle_preference: string | null;
  cargo_type: string;
  cargo_weight: string | null;
  requirements: string | null;
  source_page: string | null;
  status: EnquiryStatus;
  admin_notes: string | null;
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseConfig() {
  const rawUrl = (import.meta.env.PUBLIC_SUPABASE_URL || COMPANY.supabase.url || '').trim();
  const url = rawUrl.replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
  const anonKey = (import.meta.env.PUBLIC_SUPABASE_ANON_KEY || COMPANY.supabase.anonKey || '').trim();
  const tableName = COMPANY.supabase.tableName || 'enquiries';
  return { url, anonKey, tableName };
}

export function isSupabaseConfigured(): boolean {
  const { url, anonKey } = getSupabaseConfig();
  if (/^sb_secret_/i.test(anonKey)) {
    return false;
  }
  return Boolean(url && anonKey && /^https:\/\/.+\.supabase\.co$/i.test(url));
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (cachedClient) return cachedClient;
  const { url, anonKey } = getSupabaseConfig();
  cachedClient = createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  });
  return cachedClient;
}
