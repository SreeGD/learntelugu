import type { DialogueStep } from '@/types'

interface DialogueBubbleProps {
  step: DialogueStep
  isAdvaith?: boolean
}

export default function DialogueBubble({ step, isAdvaith = false }: DialogueBubbleProps) {
  if (isAdvaith) {
    return (
      <div className="flex items-end gap-2 flex-row-reverse">
        <span className="text-2xl flex-shrink-0">{step.speakerEmoji}</span>
        <div className="bg-[#F59E0B] text-white rounded-2xl rounded-br-sm px-4 py-3 max-w-[75%]">
          <p className="telugu-text font-semibold">{step.telugu}</p>
          <p className="text-xs opacity-80 mt-0.5 italic">{step.roman}</p>
          <p className="text-xs opacity-90 mt-1">{step.english}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-end gap-2">
      <span className="text-2xl flex-shrink-0">{step.speakerEmoji}</span>
      <div className="bg-white border border-[#FDE68A] rounded-2xl rounded-bl-sm px-4 py-3 max-w-[75%] shadow-sm">
        <p className="telugu-text font-semibold text-[#78350F]">{step.telugu}</p>
        <p className="text-xs text-gray-400 italic mt-0.5">{step.roman}</p>
        <div className="bg-[#FEF3C7] rounded-lg px-3 py-1.5 mt-2">
          <p className="text-xs text-[#92400E]">
            <span className="font-semibold">💡 {step.speaker} says:</span> {step.english}
          </p>
        </div>
        {/* Audio placeholder */}
        <button className="mt-1 text-xs text-[#D97706] opacity-50 cursor-not-allowed">
          🔊 tap to hear
        </button>
      </div>
    </div>
  )
}
