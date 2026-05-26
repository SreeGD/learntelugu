'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import ModuleCard from '@/components/ModuleCard'
import PhraseOfTheDay from '@/components/PhraseOfTheDay'
import ProgressBar from '@/components/ProgressBar'
import { getProgress, saveProgress, getSurvivalKitPercent, getModulePercent } from '@/lib/progress'
import { isModuleUnlocked } from '@/lib/unlock'
import { updateStreak } from '@/lib/streak'
import type { Module, Phrase, AppProgress } from '@/types'

const TOTAL_PHRASES = 50

interface HomeClientProps {
  modules: Module[]
  phrases: Phrase[]
  phraseOfDay: Phrase
}

export default function HomeClient({ modules, phrases, phraseOfDay }: HomeClientProps) {
  const [progress, setProgress] = useState<AppProgress | null>(null)

  useEffect(() => {
    const p = updateStreak(getProgress())
    saveProgress(p)
    setProgress(p)
  }, [])

  if (!progress) return null // hydration guard

  const survivalPercent = getSurvivalKitPercent(progress, TOTAL_PHRASES)
  const survivalDone = Math.round((survivalPercent / 100) * TOTAL_PHRASES)

  const moduleLessonCounts = Object.fromEntries(
    modules.map((m) => [m.slug, m.lessons.length]),
  )

  const overallPercent = Math.round(
    (survivalPercent +
      modules.reduce(
        (acc, m) => acc + getModulePercent(progress, m.slug, m.lessons.length),
        0,
      )) /
      (modules.length + 1),
  )

  return (
    <div className="min-h-screen bg-[#FFFBEB]">
      <Navbar streakCount={progress.streak.count} xp={progress.xp} />

      {/* Hero */}
      <div className="bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] px-4 py-8 text-center border-b-4 border-[#F59E0B]">
        <div className="text-4xl mb-2">🪔</div>
        <h1 className="text-2xl font-bold text-[#78350F]">నమస్తే, Advaith!</h1>
        <p className="text-[#92400E] text-sm mt-1 mb-4">Ready to speak Telugu today?</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link
            href="/survival-kit"
            className="bg-[#F59E0B] text-white font-bold px-6 py-2.5 rounded-full text-sm hover:bg-[#D97706] transition-colors shadow"
          >
            🚀 Continue Learning
          </Link>
          <Link
            href="/survival-kit"
            className="bg-white text-[#92400E] font-semibold px-6 py-2.5 rounded-full text-sm border-2 border-[#F59E0B] hover:bg-[#FEF3C7] transition-colors"
          >
            ⚡ Survival Kit
          </Link>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Overall progress */}
        <div className="bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
          <span className="text-sm font-semibold text-[#92400E] whitespace-nowrap">
            Overall Progress
          </span>
          <ProgressBar percent={overallPercent} className="flex-1" />
          <span className="text-xs text-gray-500 whitespace-nowrap">{overallPercent}%</span>
        </div>

        {/* Survival Kit banner */}
        <div className="bg-[#D97706] rounded-xl p-4 text-white flex items-center justify-between gap-3">
          <div>
            <div className="font-bold text-base">⚡ Survival Kit</div>
            <div className="text-sm opacity-90 mt-0.5">
              50 must-know phrases · {survivalDone} done
            </div>
            <ProgressBar percent={survivalPercent} className="mt-2 w-40" color="white" />
          </div>
          <Link
            href="/survival-kit"
            className="bg-white text-[#D97706] font-bold text-sm px-4 py-2 rounded-full whitespace-nowrap hover:bg-[#FEF3C7] transition-colors"
          >
            Continue →
          </Link>
        </div>

        {/* Module grid */}
        <div>
          <h2 className="text-[#78350F] font-bold text-lg mb-3">📚 Modules</h2>
          <div className="grid grid-cols-3 gap-3">
            {modules.map((module) => (
              <ModuleCard
                key={module.slug}
                module={module}
                percent={getModulePercent(progress, module.slug, module.lessons.length)}
                unlocked={isModuleUnlocked(module.slug, progress, moduleLessonCounts)}
                lessonCount={module.lessons.length}
              />
            ))}
          </div>
        </div>

        {/* Phrase of the Day */}
        <PhraseOfTheDay phrase={phraseOfDay} />
      </div>
    </div>
  )
}
