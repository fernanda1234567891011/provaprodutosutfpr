"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EditarProdutoDialog } from "@/components/editar-produto-dialog"
import { ExcluirProdutoDialog } from "@/components/excluir-produto-dialog"
import { ProdutoForm } from "@/components/produto-form"
import { ProdutosTabela } from "@/components/produtos-tabela"
import { type Produto, type ProdutoInput, produtosIniciais } from "@/lib/produtos"

export function CadastroProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>(produtosIniciais)
  const [emEdicao, setEmEdicao] = useState<Produto | null>(null)
  const [emExclusao, setEmExclusao] = useState<Produto | null>(null)

  function cadastrar(dados: ProdutoInput) {
    setProdutos((atuais) => {
      const proximoId = atuais.reduce((max, p) => Math.max(max, p.id), 0) + 1
      return [...atuais, { id: proximoId, ...dados }]
    })
    toast.success("Produto cadastrado com sucesso.")
  }

  function salvarEdicao(id: number, dados: ProdutoInput) {
    setProdutos((atuais) => atuais.map((p) => (p.id === id ? { ...p, ...dados } : p)))
    setEmEdicao(null)
    toast.success("Produto atualizado.")
  }

  function excluir(id: number) {
    setProdutos((atuais) => atuais.filter((p) => p.id !== id))
    setEmExclusao(null)
    toast.success("Produto excluído.")
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr] lg:items-start">
      <Card>
        <CardHeader>
          <CardTitle>Novo produto</CardTitle>
          <CardDescription>Preencha os campos para cadastrar um registro.</CardDescription>
        </CardHeader>
        <CardContent>
          <ProdutoForm textoBotao="Cadastrar produto" onSubmit={cadastrar} limparAoEnviar />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Produtos cadastrados</CardTitle>
            <CardDescription>Gerencie os registros existentes.</CardDescription>
          </div>
          <Badge variant="secondary" className="shrink-0">
            {produtos.length} {produtos.length === 1 ? "registro" : "registros"}
          </Badge>
        </CardHeader>
        <CardContent>
          <ProdutosTabela produtos={produtos} onEditar={setEmEdicao} onExcluir={setEmExclusao} />
        </CardContent>
      </Card>

      <EditarProdutoDialog
        produto={emEdicao}
        onFechar={() => setEmEdicao(null)}
        onSalvar={salvarEdicao}
      />
      <ExcluirProdutoDialog
        produto={emExclusao}
        onFechar={() => setEmExclusao(null)}
        onConfirmar={excluir}
      />
    </div>
  )
}
