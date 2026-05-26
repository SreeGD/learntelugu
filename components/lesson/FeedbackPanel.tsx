import type { Reaction, VocabWord } from '@/types'

interface FeedbackCorrectProps {
  type: 'correct'
  reaction: Reaction
  vocab: VocabWord[]
  xpEarned: number
  onNext: () => void
}

interface FeedbackWrongProps {
  type: 'wrong'
  reaction: Reaction
  correctChoice: { telugu: string; roman: string; english: string }
  livesLeft: number
  onRetry: () => void
}

interface FeedbackOutOfLivesProps {
  type: 'out-of-lives'
  onLeave: () => void
}

type FeedbackPanelProps = FeedbackCorrectProps | FeedbackWrongProps | FeedbackOutOfLivesProps

export default function FeedbackPanel(props: FeedbackPanelProps) {
  if (props.type === 'correct') {
    const { reaction, vocab, xpEarned, onNext } = props
    return (
      <div className="mt-4 rounded-2xl overflow-hidden border-2 border-[#34D399]">
        {/* Celebration header */}
        <div className="bg-gradient-to-r from-[#D1FAE5] to-[#A7F3D0] px-4 py-3 text-center">
          <div className="text-2xl mb-1">🎉</div>
          <p className="telugu-text font-bold text-[#065F46] text-lg">చాలా బాగుంది!</p>
          <p className="text-xs text-[#047857]">Chaala baagundi — That&apos;s great!</p>
        </div>

        {/* Reaction bubble */}
        <div className="bg-white px-4 py-3">
          <div className="flex items-start gap-2 mb-3">
            <span className="text-xl">{reaction.speakerEmoji}</span>
            <div className="bg-[#FEF3C7] rounded-xl rounded-tl-sm px-3 py-2 flex-1">
              <p className="telugu-text font-semibold text-[#78350F] text-sm">{reaction.telugu}</p>
              <p className="text-xs text-gray-500 italic">{reaction.roman}</p>
              <p className="text-xs text-gray-600 mt-0.5">{reaction.english}</p>
            </div>
          </div>

          {/* Vocab breakdown */}
          {vocab.length > 0 && (
            <div className="bg-[#FEF3C7] rounded-xl p-3 mb-3">
              <div className="text-xs font-bold text-[#D97706] uppercase tracking-wide mb-2">
                📖 Words you just used
              </div>
              <div className="space-y-1.5">
                {vocab.map((w, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="bg-[#F59E0B] text-white text-xs px-2 py-0.5 rounded font-semibold">
                      {w.telugu}
                    </span>
                    <span className="text-xs text-gray-500 italic">{w.roman}</span>
                    <span className="text-xs text-gray-700">— {w.english}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* XP */}
          <div className="flex items-center justify-between text-sm mb-3">
            <span className="text-[#D97706] font-semibold">⭐ +{xpEarned} XP</span>
          </div>

          <button
            onClick={onNext}
            className="w-full bg-[#F59E0B] text-white font-bold py-3 rounded-xl hover:bg-[#D97706] transition-colors"
          >
            Next Step →
          </button>
        </div>
      </div>
    )
  }

  if (props.type === 'wrong') {
    const { reaction, correctChoice, livesLeft, onRetry } = props
    const hearts = '❤️'.repeat(livesLeft) + '🖤'.repeat(Math.max(0, 3 - livesLeft))
    return (
      <div className="mt-4 rounded-2xl overflow-hidden border-2 border-[#FCA5A5]">
        {/* Oops header */}
        <div className="bg-gradient-to-r from-[#FEF2F2] to-[#FEE2E2] px-4 py-3 text-center">
          <div className="text-2xl mb-1">😅</div>
          <p className="telugu-text font-bold text-[#991B1B] text-lg">దాదాపు సరిగ్గా!</p>
          <p className="text-xs text-[#B91C1C]">Almost right — try again!</p>
          <p className="text-sm mt-1">{hearts}</p>
        </div>

        <div className="bg-white px-4 py-3">
          {/* Character reaction */}
          <div className="flex items-start gap-2 mb-3">
            <span className="text-xl">{reaction.speakerEmoji}</span>
            <div className="bg-[#FEF3C7] rounded-xl rounded-tl-sm px-3 py-2 flex-1">
              <p className="telugu-text font-semibold text-[#78350F] text-sm">{reaction.telugu}</p>
              <p className="text-xs text-gray-500 italic">{reaction.roman}</p>
              <p className="text-xs text-gray-600 mt-0.5">{reaction.english}</p>
            </div>
          </div>

          {/* Correct answer revealed */}
          <div className="bg-[#F0FDF4] border border-[#34D399] rounded-xl p-3 mb-3">
            <div className="text-xs font-bold text-[#059669] uppercase tracking-wide mb-1">
              ✅ Correct answer
            </div>
            <p className="telugu-text font-semibold text-[#065F46]">{correctChoice.telugu}</p>
            <p className="text-xs text-gray-500 italic">{correctChoice.roman}</p>
            <p className="text-xs text-gray-600 mt-0.5">{correctChoice.english}</p>
          </div>

          <button
            onClick={onRetry}
            className="w-full bg-[#EF4444] text-white font-bold py-3 rounded-xl hover:bg-[#DC2626] transition-colors"
          >
            Try Again 🔄
          </button>
        </div>
      </div>
    )
  }

  // out-of-lives
  const { onLeave } = props
  return (
    <div className="mt-4 rounded-2xl overflow-hidden border-2 border-[#FCA5A5] bg-white">
      <div className="bg-gradient-to-r from-[#FEF2F2] to-[#FEE2E2] px-4 py-6 text-center">
        <div className="text-4xl mb-2">💔</div>
        <p className="font-bold text-[#991B1B] text-lg">Out of lives!</p>
        <p className="text-sm text-[#B91C1C] mt-1">
          Take a 30-minute break — lives regenerate automatically.
        </p>
        <p className="text-xs text-gray-400 mt-1">No worries, you&apos;ll get it! 💪</p>
      </div>
      <div className="px-4 py-4">
        <button
          onClick={onLeave}
          className="w-full bg-[#F59E0B] text-white font-bold py-3 rounded-xl hover:bg-[#D97706] transition-colors"
        >
          ← Back to Modules
        </button>
      </div>
    </div>
  )
}
