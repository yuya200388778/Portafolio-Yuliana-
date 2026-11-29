import { useEffect, useRef, useState } from 'react'
import { postJson } from '../data/request'

const HISTORY = 'portafolio-yuliana.chat.v1'

function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY))
    return Array.isArray(saved) ? saved.filter(m => m && ['user', 'assistant'].includes(m.role) && typeof m.content === 'string') : []
  } catch {
    return []
  }
}

export default function PortfolioChat() {
  const [history, setHistory] = useState(loadHistory)
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState('')
  const [error, setError] = useState('')
  const [storageError, setStorageError] = useState(false)
  const log = useRef(null)

  useEffect(() => {
    try {
      if (history.length) localStorage.setItem(HISTORY, JSON.stringify(history))
      else localStorage.removeItem(HISTORY)
      setStorageError(false)
    } catch { setStorageError(true) }
  }, [history])

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight
  }, [history, pending])

  async function send(event) {
    event.preventDefault()
    const question = draft.trim()
    if (!question || pending) return
    const message = { role: 'user', content: question }
    setPending(question)
    setError('')
    try {
      const { reply } = await postJson('/api/chat', {
        messages: [...history.slice(-8), message].map(m => ({ ...m, content: m.content.slice(0, 3000) })),
      })
      if (typeof reply !== 'string' || !reply.trim()) throw new Error('El asistente no devolvió una respuesta.')
      setHistory(current => [...current, message, { role: 'assistant', content: reply }])
      setDraft('')
    } catch (err) { setError(err.message) }
    finally { setPending('') }
  }

  return (
    <div className="chat-panel">
      <h3>Asistente del portafolio</h3>
      <p>Pregunta por la formación, la experiencia o los proyectos de Yuliana.</p>
      <div className="chat-log" role="log" aria-label="Conversación" ref={log} tabIndex={0}>
        {!history.length && !pending && <p className="chat-empty">La conversación aparecerá aquí.</p>}
        {history.map((m, i) => (
          <div className={'chat-message ' + m.role} key={i}>
            <strong>{m.role === 'user' ? 'Tú' : 'Asistente'}</strong><p>{m.content}</p>
          </div>
        ))}
        {pending && <div className="chat-message user"><strong>Tú</strong><p>{pending}</p></div>}
      </div>
      <form onSubmit={send}>
        <label>Tu pregunta<textarea value={draft} required maxLength={3000} rows={2} readOnly={!!pending} onChange={e => setDraft(e.target.value)} /></label>
        <p role="status">{pending && 'Preparando respuesta…'}</p>
        {error && <p role="alert">{error}</p>}
        <div className="form-actions">
          <button className="button" disabled={!!pending || !draft.trim()}>Enviar pregunta</button>
          {history.length > 0 && <button type="button" className="text-action" disabled={!!pending} onClick={() => { setHistory([]); setError('') }}>Borrar historial</button>}
        </div>
      </form>
      <p className="form-note">{storageError ? 'El navegador no permite guardar el historial en este dispositivo.' : 'El historial se guarda en este navegador.'}</p>
    </div>
  )
}
