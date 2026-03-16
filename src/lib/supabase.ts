import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface FirstTouchAttribution {
  id?: string;
  visitor_id: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  msclkid?: string;
  referrer?: string;
  referrer_domain?: string;
  referrer_type?: string;
  search_engine?: string;
  social_platform?: string;
  landing_page?: string;
  first_visit_timestamp?: string;
  device_type?: string;
  browser?: string;
  os?: string;
  screen_resolution?: string;
  user_agent?: string;
  created_at?: string;
  expires_at?: string;
}

export interface SessionTracking {
  id?: string;
  visitor_id: string;
  session_id: string;
  session_start?: string;
  session_count?: number;
  last_page_url?: string;
  pages_viewed?: number;
  created_at?: string;
}

export async function insertFirstTouch(data: FirstTouchAttribution): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from('first_touch_attribution')
      .insert(data);

    if (error) {
      console.error('Error inserting first touch:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error('Exception inserting first touch:', err);
    return { success: false, error: String(err) };
  }
}

export async function getFirstTouch(visitorId: string): Promise<FirstTouchAttribution | null> {
  try {
    const { data, error } = await supabase
      .from('first_touch_attribution')
      .select('*')
      .eq('visitor_id', visitorId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching first touch:', error);
      return null;
    }

    return data;
  } catch (err) {
    console.error('Exception fetching first touch:', err);
    return null;
  }
}

export async function insertSession(data: SessionTracking): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase
      .from('session_tracking')
      .insert(data);

    if (error) {
      console.error('Error inserting session:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error('Exception inserting session:', err);
    return { success: false, error: String(err) };
  }
}

export async function getSessionCount(visitorId: string): Promise<number> {
  try {
    const { count, error } = await supabase
      .from('session_tracking')
      .select('*', { count: 'exact', head: true })
      .eq('visitor_id', visitorId);

    if (error) {
      console.error('Error fetching session count:', error);
      return 0;
    }

    return count || 0;
  } catch (err) {
    console.error('Exception fetching session count:', err);
    return 0;
  }
}
