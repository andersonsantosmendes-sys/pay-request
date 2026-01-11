"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Eye, EyeOff } from "lucide-react"

interface UsuarioModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (data: UsuarioData) => void
  onResetPassword?: (id: string) => void
  initialData?: UsuarioData & { id?: string }
}

export interface UsuarioData {
  primeiroNome: string
  sobrenome: string
  cpf: string
  senha: string
  nivel: "Master" | "Solicitante"
}

const existingCpfs = ["123.456.789-00"]

function maskCPF(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11)
  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`
}

export function UsuarioModal({ isOpen, onClose, onSave, onResetPassword, initialData }: UsuarioModalProps) {
  const [primeiroNome, setPrimeiroNome] = useState("")
  const [sobrenome, setSobrenome] = useState("")
  const [cpf, setCpf] = useState("")
  const [senha, setSenha] = useState("")
  const [repitaSenha, setRepitaSenha] = useState("")
  const [nivel, setNivel] = useState<"Master" | "Solicitante">("Solicitante")
  const [showPassword, setShowPassword] = useState(false)
  const [showRepitaSenha, setShowRepitaSenha] = useState(false)
  const [cpfError, setCpfError] = useState("")

  const passwordMismatch = senha !== repitaSenha && repitaSenha.length > 0

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setPrimeiroNome(initialData.primeiroNome)
        setSobrenome(initialData.sobrenome)
        setCpf(initialData.cpf)
        setSenha(initialData.senha)
        setRepitaSenha(initialData.senha)
        setNivel(initialData.nivel)
        setCpfError("")
      } else {
        setPrimeiroNome("")
        setSobrenome("")
        setCpf("")
        setSenha("")
        setRepitaSenha("")
        setNivel("Solicitante")
        setCpfError("")
      }
      setShowPassword(false)
      setShowRepitaSenha(false)
    }
  }, [isOpen, initialData])

  function handleCpfChange(value: string) {
    const masked = maskCPF(value)
    setCpf(masked)

    if (existingCpfs.includes(masked) && (!initialData || initialData.cpf !== masked)) {
      setCpfError("Esse CPF já está cadastrado")
    } else {
      setCpfError("")
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (cpfError || passwordMismatch) return
    onSave({ primeiroNome, sobrenome, cpf, senha, nivel })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg border border-border bg-background p-6">
        <h2 className="mb-6 text-center text-lg font-semibold text-foreground">
          {initialData ? "Editar Usuário" : "Novo Usuário"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Primeiro Nome</label>
            <input
              type="text"
              value={primeiroNome}
              onChange={(e) => setPrimeiroNome(e.target.value)}
              placeholder="Digite o primeiro nome"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Sobrenome</label>
            <input
              type="text"
              value={sobrenome}
              onChange={(e) => setSobrenome(e.target.value)}
              placeholder="Digite o sobrenome"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">CPF</label>
            <input
              type="text"
              value={cpf}
              onChange={(e) => handleCpfChange(e.target.value)}
              placeholder="000.000.000-00"
              className={`w-full rounded-md border bg-background px-3 py-2 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
                cpfError ? "border-destructive" : "border-border"
              }`}
            />
            {cpfError && <p className="mt-1 text-xs text-destructive">{cpfError}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Senha</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Digite a senha"
                className="w-full rounded-md border border-border bg-background px-3 py-2 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Repita Senha</label>
            <div className="relative">
              <input
                type={showRepitaSenha ? "text" : "password"}
                value={repitaSenha}
                onChange={(e) => setRepitaSenha(e.target.value)}
                placeholder="Repita a senha"
                className={`w-full rounded-md border bg-background px-3 py-2 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring ${
                  passwordMismatch ? "border-destructive" : "border-border"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowRepitaSenha(!showRepitaSenha)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showRepitaSenha ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {passwordMismatch && <p className="mt-1 text-xs text-destructive">As senhas não conferem</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-foreground">Nível</label>
            <select
              value={nivel}
              onChange={(e) => setNivel(e.target.value as "Master" | "Solicitante")}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="Master">Master</option>
              <option value="Solicitante">Solicitante</option>
            </select>
          </div>

          {initialData && initialData.id && onResetPassword && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onResetPassword(initialData.id!)}
                className="w-full rounded-md border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                Reset Password
              </button>
            </div>
          )}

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
              disabled={!!cpfError || passwordMismatch}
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
