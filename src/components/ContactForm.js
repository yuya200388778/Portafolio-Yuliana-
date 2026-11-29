import { useState } from 'react'
import { postJson } from '../data/request'

export default function ContactForm() {
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const fields = Object.fromEntries(new FormData(form))
    if (!fields.description.trim()) {
      setError('Describe el proyecto antes de enviarlo.')
      form.elements.description.focus()
      return
    }
    setSending(true)
    setError('')
    setNotice('')
    try {
      const result = await postJson('/api/contact', fields)
      if (!result.saved) throw new Error('No se pudo confirmar el registro. Inténtalo de nuevo.')
      setNotice('Gracias, ' + fields.name + '. Tu solicitud de proyecto quedó registrada.')
      form.reset()
    } catch (err) { setError(err.message) }
    finally { setSending(false) }
  }

  return (
    <div>
      <h3>Cuéntame tu proyecto</h3>
      <p>Completa los cinco campos para registrar tu propuesta.</p>
      <form onSubmit={submit} onChange={() => { setNotice(''); setError('') }}>
        <fieldset disabled={sending} className="contact-fields" aria-label="Datos de la solicitud">
          <label>Nombre<input name="name" autoComplete="given-name" required maxLength={20} pattern={'\\p{L}{1,20}'} title="Solo letras, hasta 20 caracteres" /></label>
          <label>Apellidos<input name="surname" autoComplete="family-name" required maxLength={20} pattern={'\\p{L}{1,20}'} title="Solo letras, hasta 20 caracteres" /></label>
          <label>Correo electrónico<input type="email" name="email" autoComplete="email" required maxLength={254} pattern={'.+@.+\\..+'} /></label>
          <label>Teléfono<input type="tel" name="phone" autoComplete="tel" inputMode="numeric" required maxLength={20} pattern="[0-9]+" title="Solo dígitos" /></label>
          <label className="wide">Descripción del proyecto<textarea name="description" rows={4} required maxLength={3000} /></label>
        </fieldset>
        <button className="button" disabled={sending}>{sending ? 'Enviando…' : 'Enviar propuesta'}</button>
        <p role="status">{notice}</p>
        {error && <p role="alert">{error}</p>}
      </form>
    </div>
  )
}
