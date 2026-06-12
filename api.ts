'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useStore } from '@/store'
import { api } from '@/lib/api'

export default function RegisterPage() {
  const router = useRouter()
  const { setUser, setToken } = useStore()
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const data = await api.register(form)
      setUser(data.user)
      setToken(data.token)
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-2xl font-black mb-4">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-py-blue to-py-yellow flex items-center justify-center">🐍</span>
            PyPath
          </Link>
          <h1 className="text-3xl font-black">Создай аккаунт</h1>
          <p className="text-text-muted mt-2">Начни учиться бесплатно</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-8">
          {error && (
            <div className="bg-accent-red/10 border border-accent-red/30 rounded-lg p-3 mb-4 text-sm text-accent-red">
              {error}
            </div>
          )}
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Имя пользователя</label>
              <input
                type="text"
                required
                className="w-full bg-card border border-border rounded-xl px-4 py-3 text-white placeholder-text-muted focus:border-py-blue outline-none transition-colors"
                placeholder="alexey_dev"
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                required
                className="w-full bg-card border border-border rounded-xl px-4 py-3 text-white placeholder-text-muted focus:border-py-blue outline-none transition-colors"
                placeholder="alex@example.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Пароль</label>
              <input
                type="password"
                required
                minLength={6}
                className="w-full bg-card border border-border rounded-xl px-4 py-3 text-white placeholder-text-muted focus:border-py-blue outline-none transition-colors"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-py-yellow text-bg font-bold py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? 'Создаём аккаунт...' : 'Зарегистрироваться 🚀'}
            </button>
          </form>
          <p className="text-center text-sm text-text-muted mt-6">
            Уже есть аккаунт?{' '}
            <Link href="/auth/login" className="text-py-blue hover:underline">Войти</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
