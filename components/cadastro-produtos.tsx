"use client"

import { useState } from "react"
import useSWR from "swr"
import { toast } from "sonner"
import { AlertCircle, Loader2, RefreshCw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { EditarProdutoDialog } from "@/components/editar-produto-dialog"
import { ExcluirProdutoDialog } from "@/components/excluir-produto-dialog"
import { ProdutoForm } from "@/components/produto-form"
import { ProdutosTabela } from "@/components/produtos-tabela"
import {
  API_URL,
  type Produto,
  type ProdutoInput,
  atualizarProduto,
  criarProduto,
  excluirProduto,
  listarProdutos,
} from "@/lib/produtos"

function mensagemDe(erro: unknown) {
  return erro instanceof Error ? erro.message : "Ocorreu um erro inesperado."
}

export function CadastroProdutos() {
  const { data, error, isLoading, isValidating, mutate } = useSWR(API_URL, listarProdutos)
  const produtos = data ?? []
  const [emEdicao, setEmEdicao] = useState<Produto | null>(null)
  const [emExclusao, setEmExclusao] = useState<Produto | null>(null)

  async function cadastrar(dados: ProdutoInput) {
    try {
      await criarProduto(dados)
      await mutate()
      toast.success("Produto cadastrado com sucesso.")
      return true
    } catch (erro) {
      toast.error(mensagemDe(erro))
      return false
    }
  }

  async function salvarEdicao(id: string, dados: ProdutoInput) {
    try {
      await atualizarProduto(id, dados)
      await mutate()
      setEmEdicao(null)
      toast.success("Produto atualizado com sucesso.")
      return true
    } catch (erro) {
      toast.error(mensagemDe(erro))
      return false
    }
  }

  async function excluir(id: string) {
    try {
      await excluirProduto(id)
      await mutate()
      setEmExclusao(null)
      toast.success("Produto excluído com sucesso.")
    } catch (erro) {
      toast.error(mensagemDe(erro))
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr] lg:items-start">
      <Card>
        <CardHeader>
          <CardTitle>Novo produto</CardTitle>
          <CardDescription>Preencha os campos para cadastrar um registro.</CardDescription>
        </CardHeader>
        <CardContent>
          <ProdutoForm
            textoBotao="Cadastrar produto"
            textoEnviando="Cadastrando..."
            onSubmit={cadastrar}
            limparAoEnviar
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Produtos cadastrados</CardTitle>
            <CardDescription>Gerencie os registros existentes.</CardDescription>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {data && (
              <Badge variant="secondary">
                {produtos.length} {produtos.length === 1 ? "registro" : "registros"}
              </Badge>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => mutate()}
              disabled={isValidating}
              aria-label="Recarregar lista"
            >
              <RefreshCw className={isValidating ? "animate-spin" : ""} aria-hidden="true" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div
              role="status"
              className="flex items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-12 text-sm text-muted-foreground"
            >
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Carregando produtos...
            </div>
          ) : error && !data ? (
            <div
              role="alert"
              className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-destructive/40 px-6 py-12 text-center"
            >
              <AlertCircle className="size-8 text-destructive" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-medium">Não foi possível carregar os produtos</p>
                <p className="text-sm text-muted-foreground">{mensagemDe(error)}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => mutate()}>
                Tentar novamente
              </Button>
            </div>
          ) : (
            <ProdutosTabela produtos={produtos} onEditar={setEmEdicao} onExcluir={setEmExclusao} />
          )}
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
