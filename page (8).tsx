'use client'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useStore } from '@/store'

const NAV_LINKS = [
  { href: '/dashboard', label: 'Главная', icon: '🏠' },
  { href: '/learn', label: 'Курс', icon: '📚' },
  { href: '/quest', label: 'Квест', icon: '🎮' },
  { href: '/practice', label: 'Практика', icon: '⚡' },
]

export default function Navbar() {
  const { user, logout } = useStore()
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="flex items-center gap-2 font-black text-lg">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-py-blue to-py-yellow flex items-center justify-center text-sm">🐍</span>
            PyPath
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <Link key={link.href} href={link.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname.startsWith(link.href)
                    ? 'bg-surface text-white border border-border'
                    : 'text-text-muted hover:text-white hover:bg-surface/50'
                }`}>
                <span>{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-sm font-mono text-py-yellow font-bold">{user.xp} XP</span>
              <span className="text-xs text-text-muted">·</span>
              <span className="text-sm text-text-muted">Ур. {user.level}</span>
            </div>
            <button onClick={handleLogout}
              className="text-xs text-text-muted hover:text-white transition-colors">
              Выйти
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
