"use client"

import type React from "react"

import { useState, useEffect } from "react"

const tipoPixOptions = [
  { id: "cpf", label: "CPF" },
  { id: "cnpj", label: "CNPJ" },
  { id: "email", label: "E-mail" },
  { id: "telefone", label: "Telefone" },
  { id: "aleatoria", label: "Chave Aleatória" },
  { id: "copia-cola", label: "Copia e Cola" },
]

const existingNumeros = ["123.456.789-00", "12.345.678/0001-90"]

interface FavorecidoModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: FavorecidoData) => void
  initialData?: FavorecidoData
}

export interface FavorecidoData {
  tipo: "CPF" | "CNPJ"
  numero: string
  nomeFavorecido: string
  tipoPix: string
  chavePix: string
}

function maskCPF(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11)
  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`
}

function maskCNPJ(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 14)
  if (digits.length <= 2) return digits
  if (digits.length <= 5) return `${digits.slice(0, 2)}.${digits.slice(2)}`
  if (digits.length <= 8) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`
  if (digits.length <= 12) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`
  return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12)}`
}

function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11)
  if (digits.length <= 2) return digits.length > 0 ? `(${digits}` : ""
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

export function FavorecidoModal({ isOpen, onClose, onSave, initialData }: FavorecidoModalProps) {
  const [tipo, setTipo] = useState<"CPF" | "CNPJ">("CPF")
  const [numero, setNumero] = useState("")
  const [nomeFavorecido, setNomeFavorecido] = useState("")
  const [tipoPix, setTipoPix] = useState("")
  const [chavePix, setChavePix] = useState("")
  const [numeroError, setNumeroError] = useState("")

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setTipo(initialData.tipo)
        setNumero(initialData.numero)
        setNomeFavorecido(initialData.nomeFavorecido)
        setTipoPix(initialData.tipoPix)
        setChavePix(initialData.chavePix)
        setNumeroError("")
      } else {
        setTipo("CPF")
        setNumero("")
        setNomeFavorecido("")
        setTipoPix("")
        setChavePix("")
        setNumeroError("")
      }
    }
  }, [isOpen, initialData])

  useEffect(() => {
    if ((tipoPix.toUpperCase() === "CPF" && tipo === "CPF") || (tipoPix.toUpperCase() === "CNPJ" && tipo === "CNPJ")) {
      setChavePix(numero)
    }
  }, [tipoPix, tipo, numero])

  useEffect(() => {
    if (!initialData) {
      setNumero("")
      setNumeroError("")
    }
  }, [tipo, initialData])

  function handleNumeroChange(value: string) {
    const masked = tipo === "CPF" ? maskCPF(value) : maskCNPJ(value)
    setNumero(masked)

    if (existingNumeros.includes(masked) && (!initialData || initialData.numero !== masked)) {
      setNumeroError("Esse CPF/CNPJ já está cadastrado")
    } else {
      setNumeroError("")
    }
  }

  function handleChavePixChange(value: string) {
    if (tipoPix.toLowerCase() === "telefone") {
      setChavePix(maskPhone(value))
    } else {
      setChavePix(value)
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (numeroError) return
    onSave({ tipo, numero, nomeFavorecido, tipoPix, chavePix })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg border border-border bg-background p-6">
        <h2 className="mb-6 text-center text-lg font-semibold text-foreground">
          {initialData ? "Editar Favorecido" : "Novo Favorecido"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Tipo Select */}
          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Tipo</label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value as "CPF" | "CNPJ")}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="CPF">CPF</option>
              <option value="CNPJ">CNPJ</option>
            </select>
          </div>

          {/* Número Input */}
          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Número</label>
            <input
              type="text"
              value={numero}
              onChange={(e) => handleNumeroChange(e.target.value)}
              placeholder={tipo === "CPF" ? "000.000.000-00" : "00.000.000/0000-00"}
              className={`w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
                numeroError ? "border-destructive" : "border-border"
              }`}
            />
            {numeroError && <p className="mt-1 text-xs text-destructive">{numeroError}</p>}
          </div>

          {/* Nome do Favorecido Input */}
          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Nome do Favorecido</label>
            <input
              type="text"
              value={nomeFavorecido}
              onChange={(e) => setNomeFavorecido(e.target.value)}
              placeholder="Digite o nome do favorecido"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Tipo de PIX</label>
            <select
              value={tipoPix}
              onChange={(e) => {
                setTipoPix(e.target.value)
                // Reset chavePix when changing tipo to allow proper masking
                if (e.target.value.toLowerCase() !== "telefone") {
                  setChavePix("")
                } else {
                  setChavePix("")
                }
              }}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Selecione...</option>
              {tipoPixOptions.map((option) => (
                <option key={option.id} value={option.label}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Chave PIX</label>
            <input
              type="text"
              value={chavePix}
              onChange={(e) => handleChavePixChange(e.target.value)}
              placeholder={tipoPix.toLowerCase() === "telefone" ? "(00) 00000-0000" : "Digite a chave PIX"}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Actions */}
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
              disabled={!!numeroError}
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
