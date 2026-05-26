interface SceneSetterProps {
  scene: string
}

export default function SceneSetter({ scene }: SceneSetterProps) {
  return (
    <div className="bg-[#FEF9EC] border-b border-[#FDE68A] px-4 py-3">
      <div className="text-xs font-bold text-[#D97706] uppercase tracking-widest mb-1">
        📍 The Scene
      </div>
      <p className="text-sm text-[#78350F]">{scene}</p>
    </div>
  )
}
