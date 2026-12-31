import render from './main.js'

const parentElement = document.getElementById('cafe')
const loading = document.getElementById('loading')
let data
let history = []

function mount(result) {
  render({ parentElement, data: { ...data, result }, setTriggerValue: submit })
}

async function submit(_, command) {
  const reset = command.action === 'reset'
  let result = { token: command.token, ok: false, message: 'Falha de conexão. Tente novamente.' }
  try {
    const response = await fetch('/api/cafe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ history: reset ? [] : history, command, day: data.today }),
      signal: AbortSignal.timeout(18000),
    })
    const snapshot = await response.json()
    if (response.ok) {
      data = snapshot
      if (reset) history = []
      else history.push({ command, at: snapshot.at })
    }
    result = { ...result, ok: response.ok, message: snapshot.message }
  } catch {
    // Mantém o último estado confirmado para permitir uma nova tentativa.
  }
  mount(result)
}

try {
  const response = await fetch('/api/cafe', { cache: 'no-store', signal: AbortSignal.timeout(22000) })
  if (!response.ok) throw new Error('API indisponível')
  data = await response.json()
  mount()
  loading.hidden = true
} catch {
  loading.querySelector('span').textContent = 'Não foi possível carregar a demonstração.'
  loading.querySelector('a').hidden = false
}
