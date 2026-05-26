// ─── Content Types ────────────────────────────────────────────────────────────

export type PhraseCategory = 'greetings' | 'polite' | 'food' | 'help' | 'emotions'

export interface Phrase {
  id: string
  telugu: string
  roman: string
  english: string
  category: PhraseCategory
}

export interface VocabWord {
  telugu: string
  roman: string
  english: string
}

export interface Choice {
  telugu: string
  roman: string
  english: string
  correct: boolean
  hint?: string
}

export interface Reaction {
  speaker: string
  speakerEmoji: string
  telugu: string
  roman: string
  english: string
}

export interface DialogueStep {
  type: 'dialogue'
  speaker: string
  speakerEmoji: string
  telugu: string
  roman: string
  english: string
}

export interface ChoiceStep {
  type: 'choice'
  prompt: string
  choices: Choice[]
  correctReaction: Reaction
  wrongReaction: Reaction
  vocab: VocabWord[]
}

export type LessonStep = DialogueStep | ChoiceStep

export interface Lesson {
  id: string
  title: string
  scene: string
  steps: LessonStep[]
}

export interface Module {
  id: string
  slug: string
  title: string
  emoji: string
  color: string
  lessons: Lesson[]
}

// ─── Progress Types ───────────────────────────────────────────────────────────

export interface PhraseProgress {
  id: string
  gotIt: boolean
  nextReview: number // unix timestamp ms
}

export interface LessonProgress {
  id: string
  completed: boolean
  xp: number
}

export interface ModuleProgress {
  slug: string
  lessons: Record<string, LessonProgress>
}

export interface AppProgress {
  survivalKit: Record<string, PhraseProgress>
  modules: Record<string, ModuleProgress>
  xp: number
  streak: {
    count: number
    lastActiveDate: string // YYYY-MM-DD
  }
  lives: {
    count: number
    lastRegenTime: number // unix timestamp ms
  }
}
