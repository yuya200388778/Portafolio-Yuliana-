const express = require('express')
const { appendFile, mkdir } = require('node:fs/promises')
const path = require('node:path')

const dataDir = process.env.CONTACT_DATA_DIR || path.resolve(__dirname, '../datos-privados')
const namePattern = /^\p{L}{1,20}$/u

module.exports = function mountApi(app) {
  const api = express.Router()
  const requests = new Map()
  let windowEnds = 0
  api.use(express.json({ limit: '64kb' }))

  api.post('/contact', async (req, res) => {
    const read = key => typeof req.body?.[key] === 'string' ? req.body[key].trim().normalize('NFC') : ''
    const entry = {
      name: read('name'), surname: read('surname'), email: read('email'),
      phone: read('phone'), description: read('description'),
    }
    if (!namePattern.test(entry.name) || !namePattern.test(entry.surname) ||
        entry.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email) ||
        !/^\d{1,20}$/.test(entry.phone) || !entry.description || entry.description.length > 3000) {
      return res.status(400).json({ error: 'Revisa los datos del formulario antes de enviarlo.' })
    }
    try {
      await mkdir(dataDir, { recursive: true, mode: 0o700 })
      await appendFile(path.join(dataDir, 'contactos.ndjson'),
        JSON.stringify({ ...entry, receivedAt: new Date().toISOString() }) + '\n', { mode: 0o600 })
      res.status(201).json({ saved: true })
    } catch {
      res.status(503).json({ error: 'No pudimos guardar tu solicitud. Inténtalo de nuevo.' })
    }
  })

  api.post('/chat', async (req, res) => {
    const messages = req.body?.messages
    if (!Array.isArray(messages) || !messages.length || messages.length > 9 ||
        !messages.every(m => m && ['user', 'assistant'].includes(m.role) &&
          typeof m.content === 'string' && m.content.trim() && m.content.length <= 3000) ||
        messages.at(-1).role !== 'user') {
      return res.status(400).json({ error: 'Escribe un mensaje de hasta 3000 caracteres.' })
    }
    if (!process.env.OPENAI_API_KEY?.trim()) {
      return res.status(503).json({ error: 'El chat aún no está configurado. Puedes usar el formulario de contacto.' })
    }
    const now = Date.now()
    if (now >= windowEnds) {
      requests.clear()
      windowEnds = now + 60000
    }
    const count = requests.get(req.ip) || 0
    if (count >= 10) {
      res.set('Retry-After', String(Math.ceil((windowEnds - now) / 1000)))
      return res.status(429).json({ error: 'Has enviado varias preguntas. Espera un minuto antes de continuar.' })
    }
    requests.set(req.ip, count + 1)
    try {
      const { profile } = await import('../src/data/profile.js')
      const { projects } = await import('../src/data/projects.js')
      const instructions = [
        'Eres el asistente del portafolio de Yuliana. Contesta en español, de forma breve.',
        'Usa los datos públicos de este perfil y catálogo. Si falta un dato, indícalo.',
        'Para propuestas o contacto, dirige al formulario. No pidas datos privados en el chat.',
        JSON.stringify({ profile, projects: projects.map(p => p.title) }),
      ].join('\n')
      const model = process.env.OPENAI_MODEL || 'gpt-5-nano'
      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.OPENAI_API_KEY },
        body: JSON.stringify({
          model, instructions,
          ...(model === 'gpt-5-nano' && { reasoning: { effort: 'minimal' } }),
          input: messages.map(({ role, content }) => ({ role, content })),
          max_output_tokens: 320, store: false,
        }),
        signal: AbortSignal.timeout(30000),
      })
      if (!response.ok) {
        const error = response.status === 429
          ? 'El servicio de IA ha alcanzado su límite de uso. Inténtalo más tarde.'
          : 'El servicio de IA no está disponible. Puedes volver a intentar o usar el formulario.'
        return res.status(response.status === 429 ? 429 : 502).json({ error })
      }
      const result = await response.json()
      const reply = result.output?.flatMap(item => item.content || [])
        .filter(part => part.type === 'output_text').map(part => part.text).join('\n').trim()
      if (!reply) return res.status(502).json({ error: 'El modelo no devolvió texto. Vuelve a intentarlo.' })
      res.json({ reply })
    } catch {
      res.status(503).json({ error: 'No se pudo conectar con el asistente. Vuelve a intentarlo.' })
    }
  })
  api.use((error, _req, res, _next) => {
    res.status(error.status === 413 ? 413 : 400).json({ error: 'El mensaje no tiene un formato válido o es demasiado largo.' })
  })
  app.use('/api', api)
}
