"use client"

interface SettingsCardProps {
  title: string
  onClick: () => void
}

export function SettingsCard({ title, onClick }: SettingsCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-xl border border-slate-200/50 bg-white p-6 text-center font-medium text-foreground transition-colors hover:bg-[#8E9DAB] hover:text-white focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
    >
      {title}
    </button>
  )
}
