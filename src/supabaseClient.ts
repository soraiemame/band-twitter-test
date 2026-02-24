// src/supabaseClient.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
// ここを PUBLISHABLE_KEY に変更
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY 

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Supabaseの環境変数が設定されていません。")
}

export const supabase = createClient(supabaseUrl, supabaseKey)