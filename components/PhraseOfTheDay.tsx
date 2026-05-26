import type { Phrase } from '@/types'

interface PhraseOfTheDayProps {
  phrase: Phrase
}

export default function PhraseOfTheDay({ phrase }: PhraseOfTheDayProps) {
  return (
    <div className="bg-white rounded-xl p-4 border-l-4 border-[#F59E0B] shadow-sm">
      <div className="text-xs font-bold text-[#F59E0B] uppercase tracking-widest mb-2">
        ☀️ Phrase of the Day
      </div>
      <p className="telugu-text font-bold text-[#78350F] text-xl">{phrase.telugu}</p>
      <p className="text-sm text-gray-500 italic mt-0.5">{phrase.roman}</p>
      <p className="text-sm text-gray-700 mt-1 font-medium">{phrase.english}</p>
    </div>
  )
}
