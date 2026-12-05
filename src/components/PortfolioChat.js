import { useEffect, useRef, useState } from 'react'
import { FiMessageCircle, FiMinus } from 'react-icons/fi'
import { postJson } from '../data/request'
import ContactForm from './ContactForm'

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
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('chat')
  const [history, setHistory] = useState(loadHistory)
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState('')
  const [error, setError] = useState('')
  const [storageError, setStorageError] = useState(false)
  const log = useRef(null)
  const launcher = useRef(null)
  const minimize = useRef(null)

  function closeChat() {
    setOpen(false)
    launcher.current.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (open) minimize.current.focus({ preventScroll: true })
  }, [open])

  useEffect(() => {
    try {
      if (history.length) localStorage.setItem(HISTORY, JSON.stringify(history))
      else localStorage.removeItem(HISTORY)
      setStorageError(false)
    } catch { setStorageError(true) }
  }, [history])

  useEffect(() => {
    if (open) log.current.scrollTop = log.current.scrollHeight
  }, [history, pending, open])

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
    <div className="chat-widget" onKeyDown={event => {
      if (open && event.key === 'Escape') closeChat()
    }}>
      <button className="chat-launcher" type="button" ref={launcher} aria-expanded={open}
        aria-controls="portfolio-chat" aria-haspopup="dialog" onClick={() => open ? closeChat() : setOpen(true)}>
        <FiMessageCircle size={23} aria-hidden="true" />
        Chat IA
      </button>
      <div id="portfolio-chat" className="chat-panel contact-body" role="dialog" aria-labelledby="chat-title" hidden={!open}>
        <div className="chat-heading">
          <h2 id="chat-title">Asistente del portafolio</h2>
          <button type="button" className="chat-minimize" aria-label="Minimizar chat" onClick={closeChat} ref={minimize}>
            <FiMinus size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="chat-switch" role="group" aria-label="Opciones del asistente">
          <button type="button" aria-pressed={view === 'chat'} onClick={() => setView('chat')}>Conversación</button>
          <button type="button" aria-pressed={view === 'contact'} onClick={() => setView('contact')}>Contacto</button>
        </div>
        <div hidden={view !== 'chat'}>
        <div className="chat-log" role="log" aria-label="Conversación" ref={log} tabIndex={0}>
          {!history.length && !pending && <p className="chat-empty">Pregúntame por la trayectoria y los proyectos de Yuliana, o por cómo preparar tu CV y tus entrevistas.</p>}
          {history.map((m, i) => (
            <div className={'chat-message ' + m.role} key={i}>
              <strong>{m.role === 'user' ? 'Tú' : 'Asistente'}</strong><p>{m.content}</p>
            </div>
          ))}
          {pending && <div className="chat-message user"><strong>Tú</strong><p>{pending}</p></div>}
        </div>
        <form onSubmit={send}>
          <label>Tu pregunta<textarea value={draft} required maxLength={3000} rows={2} readOnly={!!pending} onChange={e => setDraft(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                if (draft.trim() && !pending) e.currentTarget.form.requestSubmit()
              }
            }} /></label>
          <p role="status">{pending && 'Preparando respuesta…'}</p>
          {error && <p role="alert">{error}</p>}
          <div className="form-actions">
            <button className="button" disabled={!!pending || !draft.trim()}>Enviar pregunta</button>
            {history.length > 0 && <button type="button" className="text-action" disabled={!!pending} onClick={() => { setHistory([]); setError('') }}>Borrar historial</button>}
          </div>
        </form>
        <p className="form-note">{storageError ? 'El navegador no permite guardar el historial en este dispositivo.' : 'El historial se guarda en este navegador.'}</p>
        </div>
        <div hidden={view !== 'contact'}><ContactForm /></div>
      </div>
    </div>
  )
}
