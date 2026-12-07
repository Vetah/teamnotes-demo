import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../integrations/supabase/client'

type Note = { id: number; user_id: string; title: string; body: string; created_at: string }

export default function Notes() {
  const navigate = useNavigate()
  const [notes, setNotes] = useState<Note[]>([])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [userId, setUserId] = useState('')
  const [error, setError] = useState('')

  async function load() {
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setNotes(data ?? [])
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) navigate('/')
      else {
        setUserId(data.session.user.id)
        load()
      }
    })
  }, [])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    const { error } = await supabase.from('notes').insert({ title, body })
    if (error) return setError(error.message)
    setTitle('')
    setBody('')
    load()
  }

  async function remove(id: number) {
    await supabase.from('notes').delete().eq('id', id)
    load()
  }

  return (
    <main className="card wide">
      <h1>My notes</h1>
      <form onSubmit={add} className="add">
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Write something..." value={body} onChange={(e) => setBody(e.target.value)} />
        <button type="submit">Add note</button>
      </form>
      {error && <p className="error">{error}</p>}
      <ul className="list">
        {notes.map((n) => (
          <li key={n.id} className={n.user_id === userId ? 'mine' : 'theirs'}>
            <div>
              <strong>{n.title}</strong>
              {n.body && <p>{n.body}</p>}
              {n.user_id !== userId && <span className="warn">Not your note</span>}
            </div>
            <button className="ghost" onClick={() => remove(n.id)}>Delete</button>
          </li>
        ))}
      </ul>
      {notes.length === 0 && <p className="muted">No notes yet.</p>}
    </main>
  )
}
