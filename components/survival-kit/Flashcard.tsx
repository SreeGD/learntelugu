'use client'

import { useState } from 'react'
import type { Phrase } from '@/types'

interface FlashcardProps {
  phrase: Phrase
  onGotIt: () => void
  onPracticeMore: () => void
}

export default function Flashcard({ phrase, onGotIt, onPracticeMore }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false)

  const categoryColors: Record<string, string> = {
    greetings: '#059669',
    polite: '#7C3AED',
    food: '#DC2626',
    help: '#2563EB',
    emotions: '#DB2777',
  }
  const color = categoryColors[phrase.category] ?? '#D97706'
  const categoryLabels: Record<string, string> = {
    greetings: 'Greetings & Goodbyes',
    polite: 'Polite Phrases',
    food: 'Food & Numbers',
    help: 'Asking for Help',
    emotions: 'Emotions',
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Card */}
      <button
        onClick={() => setFlipped((f) => !f)}
        className="w-full max-w-sm bg-white rounded-2xl shadow-lg border-2 min-h-48 flex flex-col items-center justify-center p-8 cursor-pointer transition-all hover:shadow-xl active:scale-95"
        style={{ borderColor: flipped ? color : '#FDE68A' }}
      >
        {!flipped ? (
          <div className="text-center">
            <div className="text-sm font-semibold mb-3" style={{ color }}>
              {categoryLabels[phrase.category]}
            </div>
            <div className="text-xl font-bold text-gray-800 mb-2">{phrase.english}</div>
            <div className="text-xs text-gray-400 mt-4">👆 Tap to see Telugu</div>
          </div>
        ) : (
          <div className="text-center">
            <div className="text-sm font-semibold mb-3" style={{ color }}>
              {categoryLabels[phrase.category]}
            </div>
            <div className="telugu-text text-2xl font-bold text-[#78350F] mb-1">
              {phrase.telugu}
            </div>
            <div className="text-sm text-gray-500 italic">{phrase.roman}</div>
            <div className="text-sm text-gray-700 mt-2 font-medium">{phrase.english}</div>
            {/* Audio placeholder */}
            <button className="mt-3 text-xs text-[#D97706] border border-[#D97706] rounded-full px-3 py-1 opacity-50 cursor-not-allowed">
              🔊 Audio coming soon
            </button>
          </div>
        )}
      </button>

      {/* Action buttons — only show after flipping */}
      {flipped && (
        <div className="flex gap-4 w-full max-w-sm">
          <button
            onClick={() => { setFlipped(false); onPracticeMore() }}
            className="flex-1 bg-[#FEE2E2] text-[#991B1B] font-bold py-3 rounded-xl text-sm hover:bg-[#FECACA] transition-colors"
          >
            ↩ Practice More
          </button>
          <button
            onClick={() => { setFlipped(false); onGotIt() }}
            className="flex-1 bg-[#D1FAE5] text-[#065F46] font-bold py-3 rounded-xl text-sm hover:bg-[#A7F3D0] transition-colors"
          >
            ✓ Got it!
          </button>
        </div>
      )}
    </div>
  )
}
