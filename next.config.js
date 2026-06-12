'use client'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation'
import { useStore } from '@/store'
import { api } from '@/lib/api'
import Navbar from '@/components/Navbar'

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false })

const QUEST_LEVELS = [
  {
    id: 'quest-1',
    level: 1,
    title: '🤖 Помоги роботу!',
    icon: '🤖',
    color: '#4dabf7',
    story: 'Робот застрял в лабиринте! Он понимает только команды print(). Напиши программу которая выводит его маршрут: Север, Восток, Восток, Юг',
    challenge: 'Выведи 4 направления: "Север", "Восток", "Восток", "Юг" — каждое с новой строки',
    starter: '# Помоги роботу!\n# Выведи маршрут через print()\n',
    check: (output: string) => output.includes('Север') && output.includes('Восток') && output.includes('Юг'),
    hint: 'print("Север")\nprint("Восток")',
    xp: 50,
  },
  {
    id: 'quest-2',
    level: 2,
    title: '🔐 Кодовый замок',
    icon: '🔐',
    color: '#ffd43b',
    story: 'Замок открывается только если введён правильный PIN-код. PIN = сумма чисел от 1 до 10. Вычисли его!',
    challenge: 'Посчитай сумму чисел от 1 до 10 используя цикл for и выведи результат',
    starter: '# Вычисли PIN-код\ntotal = 0\n# Используй цикл for и range()\n',
    check: (output: string) => output.includes('55'),
    hint: 'for i in range(1, 11):\n    total += i\nprint(total)',
    xp: 80,
  },
  {
    id: 'quest-3',
    level: 3,
    title: '🚀 Космический корабль',
    icon: '🚀',
    color: '#cc5de8',
    story: 'Ты пилот космического корабля! Корабль взлетает только если топлива > 50 и экипаж >= 3. Проверь готовность к старту.',
    challenge: 'Создай переменные fuel=75, crew=4. Используй if/else чтобы вывести "СТАРТ!" или "Отмена"',
    starter: 'fuel = 75\ncrew = 4\n# Проверь условия и выведи результат\n',
    check: (output: string) => output.toLowerCase().includes('старт') || output.includes('СТАРТ'),
    hint: 'if fuel > 50 and crew >= 3:\n    print("СТАРТ!")\nelse:\n    print("Отмена")',
    xp: 100,
  },
  {
    id: 'quest-4',
    level: 4,
    title: '🏦 Банк будущего',
    icon: '🏦',
    color: '#69db7c',
    story: 'Система банка сломалась! Напиши функцию которая считает финальный баланс после серии транзакций.',
    challenge: 'Создай функцию calculate_balance(start, transactions) которая принимает начальный баланс и список транзакций (+ добавляет, - снимает)',
    starter: 'def calculate_balance(start, transactions):\n    # Твой код здесь\n    pass\n\n# Тест:\nresult = calculate_balance(1000, [200, -50, -300, 100])\nprint("Баланс:", result)  # Должно быть 950\n',
    check: (output: string) => output.includes('950'),
    hint: 'def calculate_balance(start, transactions):\n    balance = start\n    for t in transactions:\n        balance += t\n    return balance',
    xp: 150,
  },
  {
    id: 'quest-5',
    level: 5,
    title: '🧬 Биоморф',
    icon: '🧬',
    color: '#ff6b6b',
    story: 'Ты создаёшь виртуального питомца! Используй ООП чтобы создать класс Pet с именем, здоровьем и методом eat().',
    challenge: 'Создай класс Pet. Метод eat() увеличивает здоровье на 10. Метод status() выводит имя и здоровье.',
    starter: 'class Pet:\n    def __init__(self, name):\n        self.name = name\n        self.health = 50\n    \n    # Добавь методы eat() и status()\n\n# Тест:\npet = Pet("Пиксель")\npet.eat()\npet.eat()\npet.status()  # Пиксель: здоровье 70\n',
    check: (output: string) => output.includes('70') || output.includes('Пиксель'),
    hint: 'def eat(self):\n    self.health += 10\ndef status(self):\n    print(f"{self.name}: здоровье {self.health}")',
    xp: 200,
  },
]

export default function QuestPage() {
  const router = useRouter()
  const { user, addXP } = useStore()
  const [selectedLevel, setSelectedLevel] = useState<typeof QUEST_LEVELS[0] | null>(null)
  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [running, setRunning] = useState(false)
  const [passed, setPassed] = useState(false)
  const [completedLevels, setCompletedLevels] = useState<Set<string>>(new Set())
  const [showHint, setShowHint] = useState(false)

  const openLevel = (level: typeof QUEST_LEVELS[0]) => {
    const idx = QUEST_LEVELS.indexOf(level)
    if (idx > 0 && !completedLevels.has(QUEST_LEVELS[idx - 1].id)) return
    setSelectedLevel(level)
    setCode(level.starter)
    setOutput('')
    setError('')
    setPassed(completedLevels.has(level.id))
    setShowHint(false)
  }

  const runCode = async () => {
    if (!selectedLevel) return
    setRunning(true)
    const res = await api.runCode(code)
    setOutput(res.output)
    setError(res.error)
    
    if (res.success && selectedLevel.check(res.output) && !passed) {
      setPassed(true)
      setCompletedLevels(prev => new Set([...prev, selectedLevel.id]))
      if (user) addXP(selectedLevel.xp)
    }
    setRunning(false)
  }

  if (!user) {
    if (typeof window !== 'undefined') router.push('/auth/login')
    return null
  }

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-black mb-2">🎮 Режим Квест</h1>
          <p className="text-text-muted">Проходи уровни как в игре. Каждый уровень — новая задача на Python.</p>
        </div>

        {!selectedLevel ? (
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {QUEST_LEVELS.map((level, idx) => {
              const isLocked = idx > 0 && !completedLevels.has(QUEST_LEVELS[idx - 1].id)
              const isCompleted = completedLevels.has(level.id)

              return (
                <button key={level.id}
                  onClick={() => !isLocked && openLevel(level)}
                  className={`relative flex flex-col items-center p-6 rounded-2xl border transition-all ${
                    isLocked ? 'border-border opacity-40 cursor-not-allowed' :
                    isCompleted ? 'border-accent-green/50 bg-accent-green/5 hover:bg-accent-green/10' :
                    'border-border hover:border-py-blue/50 hover:scale-105 cursor-pointer'
                  }`}
                  style={!isLocked && !isCompleted ? { borderColor: level.color + '40' } : {}}>

                  {isCompleted && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent-green text-bg text-xs flex items-center justify-center font-bold">✓</div>
                  )}

                  <div className="text-4xl mb-3">{isLocked ? '🔒' : level.icon}</div>
                  <div className="text-sm font-bold text-center mb-1">Уровень {level.level}</div>
                  <div className="text-xs text-center text-text-muted">{level.title.replace(/^.+? /, '')}</div>
                  <div className="mt-3 text-xs font-mono text-py-yellow">+{level.xp} XP</div>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Quest info */}
            <div className="flex flex-col gap-4">
              <button onClick={() => setSelectedLevel(null)}
                className="text-text-muted text-sm hover:text-white transition-colors self-start">
                ← Все уровни
              </button>

              <div className="bg-surface border rounded-2xl p-6" style={{ borderColor: selectedLevel.color + '40' }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{selectedLevel.icon}</div>
                  <div>
                    <div className="text-xs text-text-muted uppercase tracking-widest">Уровень {selectedLevel.level}</div>
                    <div className="text-xl font-black">{selectedLevel.title}</div>
                  </div>
                </div>

                <div className="bg-card rounded-xl p-4 mb-4">
                  <p className="text-sm text-text-muted leading-relaxed">{selectedLevel.story}</p>
                </div>

                <div className="border rounded-xl p-4 mb-4" style={{ borderColor: selectedLevel.color + '40', background: selectedLevel.color + '10' }}>
                  <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: selectedLevel.color }}>Задача</p>
                  <p className="text-sm">{selectedLevel.challenge}</p>
                </div>

                <button onClick={() => setShowHint(!showHint)}
                  className="text-sm text-text-muted hover:text-white transition-colors">
                  {showHint ? '▲ Скрыть подсказку' : '💡 Показать подсказку'}
                </button>

                {showHint && (
                  <pre className="mt-3 bg-[#0a0c10] border border-border rounded-lg p-3 text-xs font-mono text-[#c9d0e0] overflow-x-auto">
                    {selectedLevel.hint}
                  </pre>
                )}
              </div>

              {passed && (
                <div className="bg-accent-green/10 border border-accent-green/30 rounded-2xl p-6 text-center">
                  <div className="text-4xl mb-2">🏆</div>
                  <div className="text-xl font-black text-accent-green">Уровень пройден!</div>
                  <div className="text-py-yellow font-bold mt-1">+{selectedLevel.xp} XP</div>
                  {QUEST_LEVELS.indexOf(selectedLevel) < QUEST_LEVELS.length - 1 && (
                    <button onClick={() => openLevel(QUEST_LEVELS[QUEST_LEVELS.indexOf(selectedLevel) + 1])}
                      className="mt-4 bg-accent-green text-bg font-bold px-6 py-2.5 rounded-xl hover:opacity-90 transition-opacity">
                      Следующий уровень →
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Editor */}
            <div className="flex flex-col">
              <div className="bg-card border border-border rounded-t-xl flex items-center justify-between px-4 py-2.5">
                <span className="text-xs font-mono text-text-muted">quest_{selectedLevel.level}.py</span>
                <button onClick={runCode} disabled={running || passed}
                  className="flex items-center gap-1.5 text-xs font-bold px-4 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                  style={{
                    background: selectedLevel.color + '20',
                    color: selectedLevel.color,
                    borderColor: selectedLevel.color + '40',
                    border: '1px solid',
                  }}>
                  {running ? '⏳ Запуск...' : passed ? '✅ Пройдено' : '▶ Запустить'}
                </button>
              </div>

              <div className="flex-1" style={{ height: '350px' }}>
                <MonacoEditor
                  height="350px"
                  language="python"
                  theme="vs-dark"
                  value={code}
                  onChange={v => setCode(v || '')}
                  options={{
                    fontSize: 13,
                    fontFamily: "'JetBrains Mono', monospace",
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 4,
                    padding: { top: 12 },
                  }}
                />
              </div>

              {(output || error) && (
                <div className="border border-t-0 border-border rounded-b-xl bg-[#0a0c10]">
                  <div className="px-4 py-2 border-b border-border flex items-center gap-2">
                    <span className={`text-xs font-bold ${error ? 'text-accent-red' : passed ? 'text-accent-green' : 'text-text-muted'}`}>
                      {error ? '✗ Ошибка' : passed ? '✓ Задача решена!' : '○ Вывод'}
                    </span>
                  </div>
                  <pre className={`px-4 py-3 text-sm font-mono overflow-x-auto max-h-32 ${error ? 'text-accent-red' : 'text-accent-green'}`}>
                    {error || output || '(нет вывода)'}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
