"use client"

import { PackageOpen, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Produto } from "@/lib/produtos"

type ProdutosTabelaProps = {
  produtos: Produto[]
  onEditar: (produto: Produto) => void
  onExcluir: (produto: Produto) => void
}

export function ProdutosTabela({ produtos, onEditar, onExcluir }: ProdutosTabelaProps) {
  if (produtos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-12 text-center">
        <PackageOpen className="size-8 text-muted-foreground" aria-hidden="true" />
        <p className="font-medium">Nenhum produto cadastrado</p>
        <p className="text-sm text-muted-foreground">
          Use o formulário ao lado para adicionar o primeiro registro.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/60 hover:bg-muted/60">
            <TableHead className="w-16">ID</TableHead>
            <TableHead>Nome</TableHead>
            <TableHead className="hidden sm:table-cell">Marca</TableHead>
            <TableHead className="w-28 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {produtos.map((produto) => (
            <TableRow key={produto.id}>
              <TableCell className="font-mono text-muted-foreground">
                {String(produto.id).padStart(3, "0")}
              </TableCell>
              <TableCell className="max-w-48 whitespace-normal">
                <span className="font-medium">{produto.nome}</span>
                <span className="block text-sm text-muted-foreground sm:hidden">
                  {produto.marca}
                </span>
              </TableCell>
              <TableCell className="hidden sm:table-cell">{produto.marca}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEditar(produto)}
                    aria-label={`Editar ${produto.nome}`}
                  >
                    <Pencil aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => onExcluir(produto)}
                    aria-label={`Excluir ${produto.nome}`}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
