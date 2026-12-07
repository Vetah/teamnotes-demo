import { createClient } from '@supabase/supabase-js'

// Public project URL and anon key. These are meant to be visible in the browser.
// They are only safe when Row Level Security protects every table.
const SUPABASE_URL = 'https://ppbzmgxnnjfzsqfykulm.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwYnptZ3hubmpmenNxZnlrdWxtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MTcwOTAsImV4cCI6MjExMjE5MzA5MH0.o3dizAxQgiHHk2_aAnMEmvlROEGLGpsmJMnrCoAi0kE'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
