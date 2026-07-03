import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const hasRealValue = (value, placeholder) => Boolean(value) && value !== placeholder

export const supabaseConfigured =
  hasRealValue(url, 'https://SEU-PROJETO.supabase.co') &&
  hasRealValue(anonKey, 'sua-chave-anon-public-aqui')

export const supabase = supabaseConfigured ? createClient(url, anonKey) : null
