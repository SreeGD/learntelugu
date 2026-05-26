import { describe, it, expect, beforeEach, vi } from 'vitest'
import {
  defaultProgress,
  getSurvivalKitPercent,
  getModulePercent,
  getCurrentLives,
  markPhraseGotIt,
  markPhrasePracticeMore,
  markLessonComplete,
  addXP,
  loseLife,
  MAX_LIVES,
  LIVES_REGEN_MS,
  XP_PER_LESSON,
} from '@/lib/progress'
import type { AppProgress } from '@/types'

describe('defaultProgress', () => {
  it('returns full lives and zero XP', () => {
    const p = defaultProgress()
    expect(p.lives.count).toBe(MAX_LIVES)
    expect(p.xp).toBe(0)
    expect(p.streak.count).toBe(0)
  })
})

describe('getSurvivalKitPercent', () => {
  it('returns 0 when nothing marked got-it', () => {
    expect(getSurvivalKitPercent(defaultProgress(), 50)).toBe(0)
  })

  it('returns 100 when all phrases marked got-it', () => {
    let p = defaultProgress()
    for (let i = 1; i <= 10; i++) p = markPhraseGotIt(p, `sk-${i}`)
    expect(getSurvivalKitPercent(p, 10)).toBe(100)
  })

  it('returns 50 when half marked got-it', () => {
    let p = defaultProgress()
    for (let i = 1; i <= 5; i++) p = markPhraseGotIt(p, `sk-${i}`)
    expect(getSurvivalKitPercent(p, 10)).toBe(50)
  })

  it('returns 0 for totalPhrases of 0 to avoid division by zero', () => {
    expect(getSurvivalKitPercent(defaultProgress(), 0)).toBe(0)
  })
})

describe('getModulePercent', () => {
  it('returns 0 for unknown module slug', () => {
    expect(getModulePercent(defaultProgress(), '01-family', 3)).toBe(0)
  })

  it('returns 100 when all lessons complete', () => {
    let p = defaultProgress()
    p = markLessonComplete(p, '01-family', 'family-001')
    p = markLessonComplete(p, '01-family', 'family-002')
    expect(getModulePercent(p, '01-family', 2)).toBe(100)
  })
})

describe('getCurrentLives', () => {
  it('returns full lives when no time has passed', () => {
    const p = defaultProgress()
    expect(getCurrentLives(p)).toBe(MAX_LIVES)
  })

  it('regenerates 1 life after LIVES_REGEN_MS ms', () => {
    let p = defaultProgress()
    p = loseLife(loseLife(p)) // lose 2 lives
    const regenTime = p.lives.lastRegenTime
    // simulate 1 regen period elapsed
    vi.spyOn(Date, 'now').mockReturnValue(regenTime + LIVES_REGEN_MS + 1)
    expect(getCurrentLives(p)).toBe(2)
    vi.restoreAllMocks()
  })

  it('never exceeds MAX_LIVES', () => {
    const p = defaultProgress() // already full
    vi.spyOn(Date, 'now').mockReturnValue(Date.now() + LIVES_REGEN_MS * 10)
    expect(getCurrentLives(p)).toBe(MAX_LIVES)
    vi.restoreAllMocks()
  })
})

describe('markPhraseGotIt', () => {
  it('marks phrase as gotIt and sets nextReview to ~1 day ahead', () => {
    const before = Date.now()
    const p = markPhraseGotIt(defaultProgress(), 'sk-001')
    expect(p.survivalKit['sk-001'].gotIt).toBe(true)
    expect(p.survivalKit['sk-001'].nextReview).toBeGreaterThan(before + 23 * 3600 * 1000)
  })
})

describe('markPhrasePracticeMore', () => {
  it('marks phrase as not gotIt and sets nextReview to ~10 min ahead', () => {
    const before = Date.now()
    const p = markPhrasePracticeMore(defaultProgress(), 'sk-001')
    expect(p.survivalKit['sk-001'].gotIt).toBe(false)
    expect(p.survivalKit['sk-001'].nextReview).toBeGreaterThan(before + 9 * 60 * 1000)
    expect(p.survivalKit['sk-001'].nextReview).toBeLessThan(before + 11 * 60 * 1000)
  })
})

describe('markLessonComplete', () => {
  it('marks lesson complete and adds XP_PER_LESSON to total XP', () => {
    const p = markLessonComplete(defaultProgress(), '01-family', 'family-001')
    expect(p.modules['01-family'].lessons['family-001'].completed).toBe(true)
    expect(p.xp).toBe(XP_PER_LESSON)
  })

  it('accumulates XP across multiple lessons', () => {
    let p = defaultProgress()
    p = markLessonComplete(p, '01-family', 'family-001')
    p = markLessonComplete(p, '01-family', 'family-002')
    expect(p.xp).toBe(XP_PER_LESSON * 2)
  })
})

describe('addXP', () => {
  it('adds given amount to existing XP', () => {
    const p = addXP(defaultProgress(), 10)
    expect(p.xp).toBe(10)
  })
})

describe('loseLife', () => {
  it('decrements lives by 1', () => {
    const p = loseLife(defaultProgress())
    expect(getCurrentLives(p)).toBe(MAX_LIVES - 1)
  })

  it('never goes below 0', () => {
    let p = defaultProgress()
    for (let i = 0; i < 10; i++) p = loseLife(p)
    expect(getCurrentLives(p)).toBe(0)
  })
})
