"use client"

import type React from "react"
import { useState, useEffect } from "react"

interface CategoriaModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: CategoriaData) => void
  initialData?: CategoriaData
}

export interface CategoriaData {
  nomeCategoria: string
}

export function CategoriaModal({ isOpen, onClose, onSave, initialData }: CategoriaModalProps) {
  const [nomeCategoria, setNomeCategoria] = useState("")

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setNomeCategoria(initialData.nomeCategoria)
      } else {
        setNomeCategoria("")
      }
    }
  }, [isOpen, initialData])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!nomeCategoria.trim()) return
    onSave({ nomeCategoria })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg border border-border bg-background p-6">
        <h2 className="mb-6 text-center text-lg font-semibold text-foreground">
          {initialData ? "Editar Categoria" : "Nova Categoria"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Nome da Categoria</label>
            <input
              type="text"
              value={nomeCategoria}
              onChange={(e) => setNomeCategoria(e.target.value)}
              placeholder="Digite o nome da categoria"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!nomeCategoria.trim()}
              className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 disabled:opacity-50"
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
