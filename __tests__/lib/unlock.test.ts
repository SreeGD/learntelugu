import { describe, it, expect } from 'vitest'
import { isModuleUnlocked, SURVIVAL_KIT_UNLOCK_THRESHOLD, MODULE_UNLOCK_THRESHOLD } from '@/lib/unlock'
import { defaultProgress, markPhraseGotIt, markLessonComplete } from '@/lib/progress'

const lessonCounts: Record<string, number> = {
  '01-family': 3,
  '02-college': 2,
  '03-sports': 2,
  '04-spirituality': 2,
  '05-food': 2,
  '06-emotions': 2,
}

describe('isModuleUnlocked — 01-family', () => {
  it('is locked when survival kit is below 50%', () => {
    // Mark 24 of 50 phrases (48%) as got-it
    let p = defaultProgress()
    for (let i = 1; i <= 24; i++) p = markPhraseGotIt(p, `sk-${String(i).padStart(3, '0')}`)
    expect(isModuleUnlocked('01-family', p, lessonCounts)).toBe(false)
  })

  it('is unlocked when survival kit reaches 50%', () => {
    // Mark 25 of 50 phrases (50%) as got-it
    let p = defaultProgress()
    for (let i = 1; i <= 25; i++) p = markPhraseGotIt(p, `sk-${String(i).padStart(3, '0')}`)
    expect(isModuleUnlocked('01-family', p, lessonCounts)).toBe(true)
  })
})

describe('isModuleUnlocked — 02-college', () => {
  it('is locked when 01-family is below 60%', () => {
    // 01-family has 3 lessons; complete 1 (33%)
    let p = defaultProgress()
    p = markLessonComplete(p, '01-family', 'family-001')
    expect(isModuleUnlocked('02-college', p, lessonCounts)).toBe(false)
  })

  it('is unlocked when 01-family reaches 60%', () => {
    // 01-family has 3 lessons; complete 2 (66%)
    let p = defaultProgress()
    p = markLessonComplete(p, '01-family', 'family-001')
    p = markLessonComplete(p, '01-family', 'family-002')
    expect(isModuleUnlocked('02-college', p, lessonCounts)).toBe(true)
  })
})

describe('isModuleUnlocked — unknown slug', () => {
  it('returns false for an unrecognised slug', () => {
    expect(isModuleUnlocked('99-unknown', defaultProgress(), lessonCounts)).toBe(false)
  })
})
