'use client'
import Link from 'next/link'
import { useStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const FEATURES = [
  { icon: '🐍', title: '20+ модулей Python', desc: 'От Hello World до Django и Async' },
  { icon: '⚡', title: 'Онлайн редактор кода', desc: 'VS Code в браузере с Monaco Editor' },
  { icon: '🤖', title: 'AI-наставник 24/7', desc: 'Объяснит ошибки и даст подсказки' },
  { icon: '🎮', title: 'Режим Квест', desc: 'Учись через игровые уровни и задания' },
  { icon: '🏆', title: 'Геймификация', desc: 'XP, достижения, ежедневные задачи' },
  { icon: '📊', title: 'Аналитика прогресса', desc: 'Видишь сильные и слабые стороны' },
]

const TESTIMONIALS = [
  { name: 'Азиз К.', city: 'Ташкент', text: 'За месяц дошёл до ООП! Лучший способ учиться — через практику.', avatar: '👨‍💻' },
  { name: 'Малика Р.', city: 'Самарканд', text: 'AI-наставник объяснил мне IndentationError за 10 секунд. Магия!', avatar: '👩‍🎓' },
  { name: 'Тимур А.', city: 'Бишкек', text: 'Квест с роботом-лабиринтом — это гениально. Не мог остановиться.', avatar: '🧑‍🚀' },
]

export default function HomePage() {
  const { user } = useStore()
  const router = useRouter()

  useEffect(() => {
    if (user) router.push('/dashboard')
  }, [user, router])

  return (
    <div className="min-h-screen bg-bg">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-border sticky top-0 bg-bg/90 backdrop-blur z-50">
        <div className="flex items-center gap-2 font-bold text-xl">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-py-blue to-py-yellow flex items-center justify-center text-sm">🐍</span>
          PyPath
        </div>
        <div className="flex gap-3">
          <Link href="/auth/login" className="px-4 py-2 text-sm text-text-muted hover:text-white transition-colors">
            Войти
          </Link>
          <Link href="/auth/register" className="px-4 py-2 text-sm bg-py-yellow text-bg font-bold rounded-lg hover:opacity-90 transition-opacity">
            Начать бесплатно
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-2 text-sm text-text-muted mb-8">
          <span className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
          Новый модуль: Async Python + FastAPI
        </div>
        <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tight mb-6">
          Выучи{' '}
          <span className="bg-gradient-to-r from-py-blue to-py-yellow bg-clip-text text-transparent">
            Python
          </span>
          <br />с нуля до профи
        </h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto mb-10">
          Интерактивный курс с AI-наставником, редактором кода прямо в браузере
          и игровыми квестами. Никакой скуки — только практика.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth/register"
            className="px-8 py-4 bg-py-yellow text-bg font-bold text-lg rounded-xl hover:opacity-90 transition-all hover:scale-105">
            🚀 Начать бесплатно
          </Link>
          <Link href="/demo"
            className="px-8 py-4 bg-surface border border-border text-white font-bold text-lg rounded-xl hover:border-py-blue transition-colors">
            ▶ Попробовать демо
          </Link>
        </div>
        <p className="mt-4 text-sm text-text-muted">Бесплатно · Без кредитки · 5 минут до первой программы</p>
      </section>

      {/* Code preview */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-2xl">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-card">
            <div className="w-3 h-3 rounded-full bg-accent-red" />
            <div className="w-3 h-3 rounded-full bg-py-yellow" />
            <div className="w-3 h-3 rounded-full bg-accent-green" />
            <span className="ml-3 text-xs text-text-muted font-mono">lesson_02_variables.py</span>
          </div>
          <div className="grid md:grid-cols-2 divide-x divide-border">
            <div className="p-6 font-mono text-sm leading-relaxed">
              <p className="text-text-muted mb-4"># Урок 2: Переменные</p>
              <p><span className="text-accent-purple">name</span> = <span className="text-accent-green">"Алексей"</span></p>
              <p><span className="text-accent-purple">age</span> = <span className="text-py-yellow">25</span></p>
              <p><span className="text-accent-purple">city</span> = <span className="text-accent-green">"Ташкент"</span></p>
              <p className="mt-4"><span className="text-py-blue">print</span>(<span className="text-accent-green">f"Привет, я {'{'}name{'}'}"</span>)</p>
              <p><span className="text-py-blue">print</span>(<span className="text-accent-green">f"Мне {'{'}age{'}'} лет"</span>)</p>
              <p><span className="text-py-blue">print</span>(<span className="text-accent-green">f"Живу в {'{'}city{'}'}"</span>)</p>
            </div>
            <div className="p-6 bg-[#0a0c10]">
              <p className="text-xs text-text-muted mb-3 uppercase tracking-widest">Вывод</p>
              <p className="text-accent-green font-mono text-sm">Привет, я Алексей</p>
              <p className="text-accent-green font-mono text-sm">Мне 25 лет</p>
              <p className="text-accent-green font-mono text-sm">Живу в Ташкент</p>
              <div className="mt-6 p-3 bg-surface rounded-lg border border-py-yellow/30">
                <p className="text-xs text-py-yellow font-bold mb-1">🤖 AI-наставник</p>
                <p className="text-xs text-text-muted">Отлично! Ты освоил переменные. Попробуй теперь создать переменную <code className="text-py-yellow">hobby</code> и добавить её в вывод!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-black text-center mb-12">Всё что нужно для обучения</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {FEATURES.map(f => (
            <div key={f.title} className="bg-surface border border-border rounded-xl p-6 hover:border-py-blue/50 transition-colors">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-bold mb-1">{f.title}</h3>
              <p className="text-sm text-text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-4xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-black text-center mb-12">Что говорят студенты</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="bg-surface border border-border rounded-xl p-6">
              <p className="text-3xl mb-3">{t.avatar}</p>
              <p className="text-sm text-text-muted mb-4 italic">"{t.text}"</p>
              <p className="font-bold text-sm">{t.name}</p>
              <p className="text-xs text-text-muted">{t.city}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-2xl mx-auto px-6 pb-20 text-center">
        <h2 className="text-4xl font-black mb-4">Готов начать?</h2>
        <p className="text-text-muted mb-8">Первый урок — через 30 секунд. Регистрация бесплатная.</p>
        <Link href="/auth/register"
          className="inline-block px-10 py-4 bg-py-yellow text-bg font-black text-xl rounded-xl hover:opacity-90 transition-all hover:scale-105">
          Начать изучать Python 🐍
        </Link>
      </section>
    </div>
  )
}
