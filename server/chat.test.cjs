const assert = require('node:assert/strict')
const { test } = require('node:test')
const express = require('express')
const mountApi = require('./api.cjs')
const { guidance } = require('./chat-scope.cjs')

test('el chat separa contexto e historial, registra solo métricas y limita el uso', async t => {
  const localFetch = global.fetch
  const apiKey = process.env.OPENAI_API_KEY
  process.env.OPENAI_API_KEY = 'solo-prueba'
  t.after(() => {
    if (apiKey === undefined) delete process.env.OPENAI_API_KEY
    else process.env.OPENAI_API_KEY = apiKey
  })

  const app = express()
  // Solo el proxy local de esta prueba representa a varios visitantes.
  app.set('trust proxy', 'loopback')
  mountApi(app)
  const server = app.listen(0, '127.0.0.1')
  await new Promise(resolve => server.once('listening', resolve))
  t.after(() => new Promise(resolve => server.close(resolve)))

  let upstreamBody
  let scopeBody
  let decision = JSON.stringify({ topic: 'portfolio', question: '¿Qué ofrece el sistema de inventario de Yuliana?' })
  let scopeStatus = 'completed'
  let answer = JSON.stringify({ action: 'answer', reply: 'Respuesta de prueba.' })
  const upstream = t.mock.method(global, 'fetch', async (_url, options) => {
    const body = JSON.parse(options.body)
    const screening = body.text?.format?.name === 'portfolio_scope'
    if (screening) scopeBody = body
    else upstreamBody = body
    return Response.json({
      status: screening ? scopeStatus : 'completed',
      output: [{ content: [{ type: 'output_text', text: screening ? decision : answer }] }],
      usage: { input_tokens: 100, output_tokens: 10, total_tokens: 110,
        input_tokens_details: { cached_tokens: 20 }, output_tokens_details: { reasoning_tokens: 2 } },
    })
  })
  const log = t.mock.method(console, 'info', () => {})
  const question = { role: 'user', content: '¿Qué hace el sistema de inventario?' }
  async function ask(ip, messages = [question]) {
    return localFetch('http://127.0.0.1:' + server.address().port + '/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip },
      body: JSON.stringify({ messages }),
    })
  }

  const history = { role: 'assistant', content: 'Dato previo sin confirmar.' }
  const firstIp = '192.0.2.1'
  const response = await ask(firstIp, [history, question])
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { reply: 'Respuesta de prueba.' })
  assert.ok(scopeBody.input[0].content.includes(history.content))
  assert.deepEqual(scopeBody.input.at(-1), question)
  assert.equal(upstreamBody.input, JSON.parse(decision).question)
  assert.ok(!upstreamBody.instructions.includes(history.content))
  const data = JSON.parse(upstreamBody.instructions.match(/<portfolio_data>\n(.*?)\n<\/portfolio_data>/s)[1])
  assert.equal(data.profile.contact, undefined)
  assert.ok(data.projects.find(p => p.title === 'Sistema de inventario')?.description)
  const [tag, metrics] = log.mock.calls[0].arguments
  assert.equal(tag, '[OPENAI_USAGE]')
  assert.ok(Date.parse(metrics.timestamp))
  assert.deepEqual(metrics, { timestamp: metrics.timestamp, model: upstreamBody.model, stage: 'scope',
    inputTokens: 100, outputTokens: 10, totalTokens: 110, cachedTokens: 20, reasoningTokens: 2 })
  assert.equal(log.mock.calls[1].arguments[1].stage, 'answer')
  decision = JSON.stringify({ topic: 'employability', question: '¿Cómo preparar un CV?' })
  assert.equal((await ask(firstIp, [{ role: 'user', content: '¿Cómo preparar un CV?' }])).status, 200)
  assert.ok(upstreamBody.instructions.includes('orientador laboral'))
  assert.ok(!upstreamBody.instructions.includes('Bancoomeva'))

  for (const [raw, status] of [
    ['{"topic":"redirect","question":""}', 'completed'],
    ['texto inválido', 'completed'],
    ['{"topic":"otro","question":"Hola"}', 'completed'],
    [decision, 'incomplete'],
  ]) {
    const calls = upstream.mock.callCount()
    decision = raw
    scopeStatus = status
    const denied = await ask(firstIp)
    assert.deepEqual(await denied.json(), { reply: guidance })
    assert.equal(upstream.mock.callCount(), calls + 1)
  }
  scopeStatus = 'completed'
  decision = JSON.stringify({ topic: 'portfolio', question: question.content })
  answer = JSON.stringify({ action: 'redirect', reply: 'Este texto debe descartarse.' })
  assert.deepEqual(await (await ask(firstIp)).json(), { reply: guidance })
  for (let i = 7; i < 10; i++) assert.equal((await ask(firstIp)).status, 200)
  assert.equal((await ask(firstIp)).status, 429)
  for (let i = 0; i < 20; i++) assert.equal((await ask('192.0.2.' + (i + 2))).status, 200)
  const atGlobalLimit = await ask('192.0.2.99')
  assert.equal(atGlobalLimit.status, 429)
  assert.ok(Number(atGlobalLimit.headers.get('Retry-After')) > 0)
  assert.equal(upstream.mock.callCount(), 56)
})
