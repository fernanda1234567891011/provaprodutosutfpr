"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Produto } from "@/lib/produtos"

type ExcluirProdutoDialogProps = {
  produto: Produto | null
  onFechar: () => void
  onConfirmar: (id: number) => void
}

export function ExcluirProdutoDialog({ produto, onFechar, onConfirmar }: ExcluirProdutoDialogProps) {
  return (
    <AlertDialog open={produto !== null} onOpenChange={(aberto) => !aberto && onFechar()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir produto?</AlertDialogTitle>
          <AlertDialogDescription>
            {produto
              ? `O produto "${produto.nome}" (${produto.marca}) será removido permanentemente.`
              : "Esta ação não pode ser desfeita."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => produto && onConfirmar(produto.id)}
          >
            Excluir
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
