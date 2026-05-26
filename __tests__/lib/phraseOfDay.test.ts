import { describe, it, expect } from 'vitest'
import { getPhraseOfDay, getDayOfYear } from '@/lib/phraseOfDay'
import type { Phrase } from '@/types'

const makePhrases = (n: number): Phrase[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `sk-${i + 1}`,
    telugu: `word${i}`,
    roman: `roman${i}`,
    english: `english${i}`,
    category: 'greetings' as const,
  }))

describe('getDayOfYear', () => {
  it('returns 1 for Jan 1', () => {
    expect(getDayOfYear(new Date(2026, 0, 1))).toBe(1)
  })

  it('returns 365 for Dec 31 non-leap year', () => {
    expect(getDayOfYear(new Date(2026, 11, 31))).toBe(365)
  })
})

describe('getPhraseOfDay', () => {
  it('throws when phrases array is empty', () => {
    expect(() => getPhraseOfDay([], new Date())).toThrow('must not be empty')
  })

  it('returns a phrase from the array', () => {
    const phrases = makePhrases(50)
    const result = getPhraseOfDay(phrases, new Date(2026, 0, 1))
    expect(phrases).toContain(result)
  })

  it('returns different phrases for different days', () => {
    const phrases = makePhrases(50)
    const day1 = getPhraseOfDay(phrases, new Date(2026, 0, 1))
    const day2 = getPhraseOfDay(phrases, new Date(2026, 0, 2))
    expect(day1).not.toBe(day2)
  })

  it('cycles back to start after all phrases used', () => {
    const phrases = makePhrases(3)
    const day1 = getPhraseOfDay(phrases, new Date(2026, 0, 1)) // index 1 % 3 = 1
    const day4 = getPhraseOfDay(phrases, new Date(2026, 0, 4)) // index 4 % 3 = 1
    expect(day1).toBe(day4)
  })
})
