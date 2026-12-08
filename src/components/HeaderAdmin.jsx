import { useState } from 'react'
import { headerFields } from '../content/headerFields'

const inputClass = 'focus-ring mt-1 block w-full rounded-lg border border-navy-200 bg-white px-3 py-2 text-navy-950'
const buttonClass = 'focus-ring rounded-full bg-navy-950 px-5 py-2.5 text-sm font-bold text-white'

export default function HeaderAdmin({ header, onSave }) {
  const [auth, setAuth] = useState('')
  const [draft, setDraft] = useState(header)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  async function submit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setMessage('')
    try {
      const credentials = auth || 'Basic ' + btoa(Array.from(
        new TextEncoder().encode(form.get('username') + ':' + form.get('password')),
        byte => String.fromCharCode(byte),
      ).join(''))
      const response = await fetch(auth ? '/api/header' : '/api/header/login', {
        method: auth ? 'PUT' : 'POST',
        headers: { Authorization: credentials, 'Content-Type': 'application/json' },
        body: auth ? JSON.stringify(draft) : undefined,
      })
      if (!response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('Open this editor on the project’s Node server to edit the header.')
      }
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Request failed. Please try again.')
      if (auth) {
        onSave(result)
        setDraft(result)
        setMessage('Header saved.')
      } else {
        const current = await fetch('/api/header', { cache: 'no-store' })
        if (!current.ok) throw new Error('Could not load the header. Please try again.')
        setDraft(await current.json())
        setAuth(credentials)
      }
    } catch (error) {
      setMessage(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="mx-auto max-w-lg px-5 py-12 text-navy-950">
      <a href="#hero" className="focus-ring rounded text-sm font-bold text-navy-600">← Back to website</a>
      <section className="premium-panel mt-6 p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold">{auth ? 'Edit header' : 'Admin sign in'}</h1>
        <form key={auth ? 'edit' : 'login'} onSubmit={submit} className="mt-6 grid gap-4">
          {auth ? headerFields.map(field => (
            <label key={field.name} className="text-sm font-semibold">
              {field.label}
              <input className={inputClass} type={field.type} name={field.name} required
                maxLength={field.maxLength} pattern={field.pattern} value={draft[field.name]}
                onChange={event => {
                  setDraft({ ...draft, [field.name]: event.target.value })
                  setMessage('')
                }} />
            </label>
          )) : (
            <>
              <label className="text-sm font-semibold">Username
                <input className={inputClass} name="username" autoComplete="username" required />
              </label>
              <label className="text-sm font-semibold">Password
                <input className={inputClass} name="password" type="password" autoComplete="current-password" required />
              </label>
            </>
          )}
          <div className="flex items-center justify-between">
            <button className={buttonClass} disabled={busy}>{auth ? 'Save header' : 'Sign in'}</button>
            {auth && <button type="button" className="focus-ring rounded text-sm font-semibold" disabled={busy}
              onClick={() => { setAuth(''); setMessage('') }}>Sign out</button>}
          </div>
        </form>
        <p role="status" className="mt-3 text-sm text-navy-700 empty:hidden">{message}</p>
      </section>
    </main>
  )
}
