export interface User {
  id: number
  username: string
  email?: string
  xp: number
  level: number
  streak: number
}

export interface Lesson {
  id: string
  title: string
  type: 'theory' | 'practice' | 'quiz'
  xp: number
  theory?: string
  example?: string
  task?: {
    description: string
    hint: string
    starter: string
    validation: string
  }
}

export interface Module {
  id: string
  title: string
  icon: string
  color: string
  description: string
  xp: number
  lessons: Lesson[]
}

export interface LessonProgress {
  lesson_id: string
  status: 'not_started' | 'in_progress' | 'completed'
  attempts: number
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked?: boolean
}

export interface RunResult {
  output: string
  error: string
  success: boolean
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface QuestLevel {
  id: string
  level: number
  title: string
  story: string
  challenge: string
  starter: string
  hints: string[]
  solution_check: string
  xp: number
  unlocked: boolean
}
