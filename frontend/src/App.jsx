import { useState } from 'react'
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'
import './App.css'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8765'

function Home() {
  return (
    <div className="container">
      <h1>Quiz App</h1>
      <nav className="nav">
        <Link to="/create">Create Quiz</Link>
        <Link to="/quiz/1">Take Quiz (sample id 1)</Link>
        <Link to="/admin">Admin: Add Question</Link>
      </nav>
    </div>
  )
}

function CreateQuiz() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ categoryName: '', numQuestions: 5, title: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/quiz/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          categoryName: form.categoryName,
          numQuestions: Number(form.numQuestions),
          title: form.title,
        }),
      })
      if (!res.ok) throw new Error(`Failed: ${res.status}`)
      const id = await res.json()
      navigate(`/quiz/${id}`)
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h2>Create Quiz</h2>
      <form onSubmit={submit} className="form">
        <label>
          Category
          <input value={form.categoryName} onChange={e=>setForm({ ...form, categoryName: e.target.value })} required />
        </label>
        <label>
          Number of Questions
          <input type="number" min="1" max="50" value={form.numQuestions} onChange={e=>setForm({ ...form, numQuestions: e.target.value })} required />
        </label>
        <label>
          Title
          <input value={form.title} onChange={e=>setForm({ ...form, title: e.target.value })} required />
        </label>
        <button disabled={loading} type="submit">{loading ? 'Creating...' : 'Create'}</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  )
}

function TakeQuiz() {
  const { id } = useParams()
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_BASE}/quiz/get/${id}`)
      if (!res.ok) throw new Error(`Failed: ${res.status}`)
      const data = await res.json()
      setQuestions(data)
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }

  async function submit() {
    try {
      const payload = questions.map(q => ({ id: q.id, response: answers[q.id] || '' }))
      const res = await fetch(`${API_BASE}/quiz/submit/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error(`Failed: ${res.status}`)
      const score = await res.json()
      alert(`Your score: ${score}/${questions.length}`)
    } catch (err) {
      alert(`Error submitting: ${String(err.message || err)}`)
    }
  }

  useState(() => { load() }, [])

  if (loading) return <div className="container">Loading...</div>
  if (error) return <div className="container error">{error}</div>

  return (
    <div className="container">
      <h2>Quiz</h2>
      {questions.map(q => (
        <div key={q.id} className="question">
          <h4>{q.questionTitle}</h4>
          {[q.option1, q.option2, q.option3, q.option4].filter(Boolean).map((opt, i) => (
            <label key={i} className="option">
              <input
                type="radio"
                name={`q-${q.id}`}
                value={opt}
                checked={answers[q.id] === opt}
                onChange={() => setAnswers(a => ({ ...a, [q.id]: opt }))}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button onClick={submit}>Submit</button>
    </div>
  )
}

function AdminAddQuestion() {
  const [q, setQ] = useState({
    questionTitle: '',
    category: '',
    option1: '', option2: '', option3: '', option4: '',
    answer: '',
    difficultyLevel: ''
  })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  async function save(e) {
    e.preventDefault()
    setMsg('')
    setSaving(true)
    try {
      const res = await fetch(`${API_BASE}/question/add-question`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(q)
      })
      if (!res.ok) throw new Error(`Failed: ${res.status}`)
      setMsg('Saved!')
      setQ({ questionTitle: '', category: '', option1: '', option2: '', option3: '', option4: '', answer: '', difficultyLevel: '' })
    } catch (err) {
      setMsg(String(err.message || err))
    } finally { setSaving(false) }
  }

  return (
    <div className="container">
      <h2>Add Question</h2>
      <form onSubmit={save} className="form">
        <label>Title<input value={q.questionTitle} onChange={e=>setQ({ ...q, questionTitle: e.target.value })} required/></label>
        <label>Category<input value={q.category} onChange={e=>setQ({ ...q, category: e.target.value })} required/></label>
        <label>Option 1<input value={q.option1} onChange={e=>setQ({ ...q, option1: e.target.value })} required/></label>
        <label>Option 2<input value={q.option2} onChange={e=>setQ({ ...q, option2: e.target.value })} required/></label>
        <label>Option 3<input value={q.option3} onChange={e=>setQ({ ...q, option3: e.target.value })}/></label>
        <label>Option 4<input value={q.option4} onChange={e=>setQ({ ...q, option4: e.target.value })}/></label>
        <label>Answer<input value={q.answer} onChange={e=>setQ({ ...q, answer: e.target.value })} required/></label>
        <label>Difficulty<input value={q.difficultyLevel} onChange={e=>setQ({ ...q, difficultyLevel: e.target.value })}/></label>
        <button disabled={saving} type="submit">{saving ? 'Saving...' : 'Save'}</button>
      </form>
      {msg && <p className="info">{msg}</p>}
    </div>
  )
}

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateQuiz />} />
        <Route path="/quiz/:id" element={<TakeQuiz />} />
        <Route path="/admin" element={<AdminAddQuestion />} />
      </Routes>
    </div>
  )
}
