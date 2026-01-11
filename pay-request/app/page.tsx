"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { SettingsPanel } from "@/components/settings-panel"

export default function Page() {
  const [showSettings, setShowSettings] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        userName="John Doe"
        onSettingsClick={() => setShowSettings(!showSettings)}
        isSettingsActive={showSettings}
      />
      {showSettings && <SettingsPanel onBack={() => setShowSettings(false)} />}
    </div>
  )
}
