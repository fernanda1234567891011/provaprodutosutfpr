"use client"

import { useId, useState } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { ProdutoInput } from "@/lib/produtos"

type ProdutoFormProps = {
  valoresIniciais?: ProdutoInput
  textoBotao: string
  textoEnviando?: string
  onSubmit: (dados: ProdutoInput) => Promise<boolean>
  onCancelar?: () => void
  limparAoEnviar?: boolean
}

export function ProdutoForm({
  valoresIniciais = { nome: "", marca: "" },
  textoBotao,
  textoEnviando = "Salvando...",
  onSubmit,
  onCancelar,
  limparAoEnviar = false,
}: ProdutoFormProps) {
  const idBase = useId()
  const [nome, setNome] = useState(valoresIniciais.nome)
  const [marca, setMarca] = useState(valoresIniciais.marca)
  const [erros, setErros] = useState<{ nome?: string; marca?: string }>({})
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (enviando) return
    const nomeLimpo = nome.trim()
    const marcaLimpa = marca.trim()
    const novosErros: typeof erros = {}
    if (!nomeLimpo) novosErros.nome = "Informe o nome do produto."
    if (!marcaLimpa) novosErros.marca = "Informe a marca do produto."
    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    setEnviando(true)
    const sucesso = await onSubmit({ nome: nomeLimpo, marca: marcaLimpa })
    setEnviando(false)
    if (sucesso && limparAoEnviar) {
      setNome("")
      setMarca("")
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${idBase}-nome`}>Nome</Label>
        <Input
          id={`${idBase}-nome`}
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Ex.: Teclado mecânico"
          maxLength={100}
          aria-invalid={!!erros.nome}
          aria-describedby={erros.nome ? `${idBase}-nome-erro` : undefined}
        />
        {erros.nome && (
          <p id={`${idBase}-nome-erro`} className="text-sm text-destructive">
            {erros.nome}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${idBase}-marca`}>Marca</Label>
        <Input
          id={`${idBase}-marca`}
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          placeholder="Ex.: Redragon"
          maxLength={60}
          aria-invalid={!!erros.marca}
          aria-describedby={erros.marca ? `${idBase}-marca-erro` : undefined}
        />
        {erros.marca && (
          <p id={`${idBase}-marca-erro`} className="text-sm text-destructive">
            {erros.marca}
          </p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        {onCancelar && (
          <Button type="button" variant="outline" onClick={onCancelar} disabled={enviando}>
            Cancelar
          </Button>
        )}
        <Button type="submit" className={onCancelar ? "" : "w-full"} disabled={enviando}>
          {enviando && <Loader2 className="animate-spin" aria-hidden="true" />}
          {enviando ? textoEnviando : textoBotao}
        </Button>
      </div>
    </form>
  )
}
