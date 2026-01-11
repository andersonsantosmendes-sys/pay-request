"use client"

import { useState, useMemo } from "react"
import { Plus } from "lucide-react"
import { SettingsCard } from "./settings-card"
import { FavorecidoModal, type FavorecidoData } from "./favorecido-modal"
import { CategoriaModal, type CategoriaData } from "./categoria-modal"
import { UsuarioModal, type UsuarioData } from "./usuario-modal"

interface FavorecidoWithId extends FavorecidoData {
  id: string
  archived: boolean
}

interface CategoriaWithId extends CategoriaData {
  id: string
  archived: boolean
}

interface UsuarioWithId extends UsuarioData {
  id: string
  blocked: boolean
}

const settingsItems = [
  { id: "favorecidos", title: "Favorecidos" },
  { id: "categorias", title: "Categorias" },
  { id: "usuarios", title: "Usuários" },
]

interface SettingsPanelProps {
  onBack: () => void
  onUserChange?: (userName: string) => void
}

export function SettingsPanel({ onBack, onUserChange }: SettingsPanelProps) {
  const [activeTable, setActiveTable] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [favorecidos, setFavorecidos] = useState<FavorecidoWithId[]>([])
  const [editingFavorecido, setEditingFavorecido] = useState<FavorecidoWithId | null>(null)
  const [categorias, setCategorias] = useState<CategoriaWithId[]>([])
  const [editingCategoria, setEditingCategoria] = useState<CategoriaWithId | null>(null)
  const [isCategoriaModalOpen, setIsCategoriaModalOpen] = useState(false)
  const [usuarios, setUsuarios] = useState<UsuarioWithId[]>([])
  const [editingUsuario, setEditingUsuario] = useState<UsuarioWithId | null>(null)
  const [isUsuarioModalOpen, setIsUsuarioModalOpen] = useState(false)

  function sortAlphabetically<T>(items: T[], key: keyof T): T[] {
    return [...items].sort((a, b) => {
      const valueA = String(a[key]).toLowerCase()
      const valueB = String(b[key]).toLowerCase()
      return valueA.localeCompare(valueB, "pt-BR")
    })
  }

  function sortUsuariosByNome(items: UsuarioWithId[]): UsuarioWithId[] {
    return [...items].sort((a, b) => {
      const nomeA = `${a.primeiroNome} ${a.sobrenome}`.toLowerCase()
      const nomeB = `${b.primeiroNome} ${b.sobrenome}`.toLowerCase()
      return nomeA.localeCompare(nomeB, "pt-BR")
    })
  }

  function handleSaveFavorecido(data: FavorecidoData) {
    if (editingFavorecido) {
      setFavorecidos((prev) =>
        prev.map((fav) => (fav.id === editingFavorecido.id ? { ...data, id: fav.id, archived: fav.archived } : fav)),
      )
      setEditingFavorecido(null)
    } else {
      setFavorecidos((prev) => [...prev, { ...data, id: crypto.randomUUID(), archived: false }])
    }
  }

  function handleArchive(id: string) {
    setFavorecidos((prev) => prev.map((fav) => (fav.id === id ? { ...fav, archived: true } : fav)))
  }

  function handleEdit(fav: FavorecidoWithId) {
    setEditingFavorecido(fav)
    setIsModalOpen(true)
  }

  function handleSaveCategoria(data: CategoriaData) {
    if (editingCategoria) {
      setCategorias((prev) =>
        prev.map((cat) => (cat.id === editingCategoria.id ? { ...data, id: cat.id, archived: cat.archived } : cat)),
      )
      setEditingCategoria(null)
    } else {
      setCategorias((prev) => [...prev, { ...data, id: crypto.randomUUID(), archived: false }])
    }
  }

  function handleArchiveCategoria(id: string) {
    setCategorias((prev) => prev.map((cat) => (cat.id === id ? { ...cat, archived: true } : cat)))
  }

  function handleEditCategoria(cat: CategoriaWithId) {
    setEditingCategoria(cat)
    setIsCategoriaModalOpen(true)
  }

  function handleSaveUsuario(data: UsuarioData) {
    if (editingUsuario) {
      setUsuarios((prev) =>
        prev.map((usr) => (usr.id === editingUsuario.id ? { ...data, id: usr.id, blocked: usr.blocked } : usr)),
      )
      setEditingUsuario(null)
    } else {
      setUsuarios((prev) => [...prev, { ...data, id: crypto.randomUUID(), blocked: false }])
    }
    if (onUserChange && data.primeiroNome) {
      onUserChange(data.primeiroNome)
    }
  }

  function handleBlockUsuario(id: string) {
    setUsuarios((prev) => prev.map((usr) => (usr.id === id ? { ...usr, blocked: !usr.blocked } : usr)))
  }

  function handleEditUsuario(usr: UsuarioWithId) {
    setEditingUsuario(usr)
    setIsUsuarioModalOpen(true)
  }

  function handleResetPassword(id: string) {
    // Reset password logic placeholder
    console.log("Reset password for user:", id)
  }

  const activeFavorecidos = useMemo(() => {
    const filtered = favorecidos.filter((fav) => !fav.archived)
    return sortAlphabetically(filtered, "nomeFavorecido")
  }, [favorecidos])

  const activeCategorias = useMemo(() => {
    const filtered = categorias.filter((cat) => !cat.archived)
    return sortAlphabetically(filtered, "nomeCategoria")
  }, [categorias])

  const activeUsuarios = useMemo(() => {
    return sortUsuariosByNome(usuarios)
  }, [usuarios])

  if (activeTable) {
    const activeItem = settingsItems.find((item) => item.id === activeTable)

    if (activeTable === "favorecidos") {
      return (
        <div className="px-4 py-8 pt-20">
          <div className="mb-6 flex items-center">
            <h2 className="flex-1 text-center text-xl font-semibold text-foreground">{activeItem?.title}</h2>
            <div className="flex items-center justify-end gap-4">
              <button
                onClick={() => {
                  setEditingFavorecido(null)
                  setIsModalOpen(true)
                }}
                className="flex items-center gap-2 rounded-md bg-foreground px-3 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                <Plus className="size-4" />
                Favorecido
              </button>
              <button
                onClick={() => setActiveTable(null)}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {"< Voltar"}
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto rounded-xl border border-slate-200/50 bg-white">
            {activeFavorecidos.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">Nenhum dado disponível</div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200/50 bg-slate-50/50">
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">Tipo</th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">
                      Número (CPF/CNPJ)
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">
                      Nome do Favorecido
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">
                      Chave PIX
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {activeFavorecidos.map((fav) => (
                    <tr key={fav.id} className="border-b border-slate-200/50 last:border-0 hover:bg-slate-50/50">
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">{fav.tipo}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">{fav.numero}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">{fav.nomeFavorecido}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">{fav.chavePix}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(fav)}
                            className="rounded border border-slate-200 px-3 py-1 text-sm font-medium text-foreground transition-colors hover:bg-slate-50"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleArchive(fav.id)}
                            className="rounded border border-slate-200 px-3 py-1 text-sm font-medium text-muted-foreground transition-colors hover:bg-slate-50 hover:text-foreground"
                          >
                            Arquivar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <FavorecidoModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false)
              setEditingFavorecido(null)
            }}
            onSave={handleSaveFavorecido}
            initialData={editingFavorecido || undefined}
          />
        </div>
      )
    }

    if (activeTable === "categorias") {
      return (
        <div className="px-4 py-8 pt-20">
          <div className="mb-6 flex items-center">
            <h2 className="flex-1 text-center text-xl font-semibold text-foreground">{activeItem?.title}</h2>
            <div className="flex items-center justify-end gap-4">
              <button
                onClick={() => {
                  setEditingCategoria(null)
                  setIsCategoriaModalOpen(true)
                }}
                className="flex items-center gap-2 rounded-md bg-foreground px-3 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                <Plus className="size-4" />
                Categoria
              </button>
              <button
                onClick={() => setActiveTable(null)}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {"< Voltar"}
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto rounded-xl border border-slate-200/50 bg-white">
            {activeCategorias.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">Nenhum dado disponível</div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200/50 bg-slate-50/50">
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">
                      Nome da Categoria
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {activeCategorias.map((cat) => (
                    <tr key={cat.id} className="border-b border-slate-200/50 last:border-0 hover:bg-slate-50/50">
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">{cat.nomeCategoria}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditCategoria(cat)}
                            className="rounded border border-slate-200 px-3 py-1 text-sm font-medium text-foreground transition-colors hover:bg-slate-50"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleArchiveCategoria(cat.id)}
                            className="rounded border border-slate-200 px-3 py-1 text-sm font-medium text-muted-foreground transition-colors hover:bg-slate-50 hover:text-foreground"
                          >
                            Arquivar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <CategoriaModal
            isOpen={isCategoriaModalOpen}
            onClose={() => {
              setIsCategoriaModalOpen(false)
              setEditingCategoria(null)
            }}
            onSave={handleSaveCategoria}
            initialData={editingCategoria || undefined}
          />
        </div>
      )
    }

    if (activeTable === "usuarios") {
      return (
        <div className="px-4 py-8 pt-20">
          <div className="mb-6 flex items-center">
            <h2 className="flex-1 text-center text-xl font-semibold text-foreground">{activeItem?.title}</h2>
            <div className="flex items-center justify-end gap-4">
              <button
                onClick={() => {
                  setEditingUsuario(null)
                  setIsUsuarioModalOpen(true)
                }}
                className="flex items-center gap-2 rounded-md bg-foreground px-3 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                <Plus className="size-4" />
                Usuário
              </button>
              <button
                onClick={() => setActiveTable(null)}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {"< Voltar"}
              </button>
            </div>
          </div>

          <div className="w-full overflow-x-auto rounded-xl border border-slate-200/50 bg-white">
            {activeUsuarios.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">Nenhum dado disponível</div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200/50 bg-slate-50/50">
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">
                      Nome Completo
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">CPF</th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">Nível</th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">
                      Status
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-left text-sm font-medium text-foreground">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {activeUsuarios.map((usr) => (
                    <tr key={usr.id} className="border-b border-slate-200/50 last:border-0 hover:bg-slate-50/50">
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">
                        {usr.primeiroNome} {usr.sobrenome}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">{usr.cpf}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">{usr.nivel}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm">
                        <span
                          className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                            usr.blocked
                              ? "bg-destructive/10 text-destructive"
                              : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          }`}
                        >
                          {usr.blocked ? "Bloqueado" : "Ativo"}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditUsuario(usr)}
                            className="rounded border border-slate-200 px-3 py-1 text-sm font-medium text-foreground transition-colors hover:bg-slate-50"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleBlockUsuario(usr.id)}
                            className={`rounded border border-slate-200 px-3 py-1 text-sm font-medium transition-colors hover:bg-slate-50 ${
                              usr.blocked ? "text-green-600 hover:text-green-700" : "text-destructive"
                            }`}
                          >
                            {usr.blocked ? "Desbloquear" : "Bloquear"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <UsuarioModal
            isOpen={isUsuarioModalOpen}
            onClose={() => {
              setIsUsuarioModalOpen(false)
              setEditingUsuario(null)
            }}
            onSave={handleSaveUsuario}
            onResetPassword={handleResetPassword}
            initialData={editingUsuario || undefined}
          />
        </div>
      )
    }

    return (
      <div className="px-4 py-8 pt-20">
        <div className="mb-6 flex items-center">
          <h2 className="flex-1 text-center text-xl font-semibold text-foreground">{activeItem?.title}</h2>
          <button
            onClick={() => setActiveTable(null)}
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {"< Voltar"}
          </button>
        </div>
        <div className="w-full rounded-xl border border-slate-200/50 bg-white">
          <div className="p-8 text-center text-sm text-muted-foreground">Nenhum dado disponível</div>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 py-8 pt-20">
      <div className="mb-6 flex items-center">
        <h1 className="flex-1 text-center text-xl font-semibold text-foreground">Painel de Configurações</h1>
        <button
          onClick={onBack}
          className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {"< Voltar"}
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {settingsItems.map((item) => (
          <SettingsCard key={item.id} title={item.title} onClick={() => setActiveTable(item.id)} />
        ))}
      </div>
    </div>
  )
}
