"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"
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
  onConfirmar: (id: string) => Promise<void>
}

export function ExcluirProdutoDialog({ produto, onFechar, onConfirmar }: ExcluirProdutoDialogProps) {
  const [excluindo, setExcluindo] = useState(false)

  async function confirmar(e: React.MouseEvent) {
    e.preventDefault()
    if (!produto || excluindo) return
    setExcluindo(true)
    await onConfirmar(produto.id)
    setExcluindo(false)
  }

  return (
    <AlertDialog
      open={produto !== null}
      onOpenChange={(aberto) => !aberto && !excluindo && onFechar()}
    >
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
          <AlertDialogCancel disabled={excluindo}>Cancelar</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={confirmar} disabled={excluindo}>
            {excluindo && <Loader2 className="animate-spin" aria-hidden="true" />}
            {excluindo ? "Excluindo..." : "Excluir"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
