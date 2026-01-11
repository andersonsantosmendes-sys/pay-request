"use client"

import { Settings, LogOut, Plus } from "lucide-react"

interface NavbarProps {
  userName?: string
  onSettingsClick?: () => void
  isSettingsActive?: boolean
}

export function Navbar({ userName = "John Doe", onSettingsClick, isSettingsActive }: NavbarProps) {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-white shadow-sm">
      <div className="flex h-16 w-full items-center justify-between px-4">
        {/* Brand */}
        <div className="flex items-center">
          <span className="text-xl font-bold tracking-tight text-foreground">Solicitação de Pagamentos</span>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 rounded-md bg-foreground px-3 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            <Plus className="size-4" />
            <span className="hidden sm:inline">Solicitar Pagamento</span>
            <span className="sm:hidden">Solicitar</span>
          </button>

          {/* User name */}
          <span className="hidden text-sm font-medium text-foreground/80 sm:block">{userName}</span>

          <button
            onClick={onSettingsClick}
            className={`rounded-md p-1.5 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
              isSettingsActive
                ? "bg-accent text-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
            aria-label="Settings"
          >
            <Settings className="size-5" />
          </button>

          <button
            className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            aria-label="Logout"
          >
            <LogOut className="size-5" />
          </button>
        </div>
      </div>
    </nav>
  )
}
