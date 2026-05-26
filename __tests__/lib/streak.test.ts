import { describe, it, expect, vi, afterEach } from 'vitest'
import { updateStreak, todayISO, yesterdayISO } from '@/lib/streak'
import { defaultProgress } from '@/lib/progress'

afterEach(() => vi.restoreAllMocks())

describe('updateStreak', () => {
  it('starts streak at 1 on first activity', () => {
    const p = updateStreak(defaultProgress())
    expect(p.streak.count).toBe(1)
    expect(p.streak.lastActiveDate).toBe(todayISO())
  })

  it('does not increment streak if already updated today', () => {
    const p1 = updateStreak(defaultProgress())
    const p2 = updateStreak(p1)
    expect(p2.streak.count).toBe(1)
  })

  it('increments streak when previous activity was yesterday', () => {
    const yesterday = yesterdayISO()
    const p = {
      ...defaultProgress(),
      streak: { count: 5, lastActiveDate: yesterday },
    }
    const updated = updateStreak(p)
    expect(updated.streak.count).toBe(6)
    expect(updated.streak.lastActiveDate).toBe(todayISO())
  })

  it('resets streak to 1 when previous activity was 2+ days ago', () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10)
    const p = {
      ...defaultProgress(),
      streak: { count: 10, lastActiveDate: twoDaysAgo },
    }
    const updated = updateStreak(p)
    expect(updated.streak.count).toBe(1)
  })
})
