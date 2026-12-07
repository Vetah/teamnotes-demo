import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../integrations/supabase/client'

export default function Start() {
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function start() {
    setBusy(true)
    setError('')
    const { data } = await supabase.auth.getSession()
    if (!data.session) {
      const { error } = await supabase.auth.signInAnonymously()
      if (error) {
        setError(error.message)
        setBusy(false)
        return
      }
    }
    navigate('/notes')
  }

  return (
    <main className="card">
      <h1>Private notes for your team.</h1>
      <p>Start a notebook in one click. Only you can see your notes.</p>
      <button onClick={start} disabled={busy}>
        {busy ? 'Starting...' : 'Start my notebook'}
      </button>
      {error && <p className="error">{error}</p>}
    </main>
  )
}
