"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ProdutoForm } from "@/components/produto-form"
import type { Produto, ProdutoInput } from "@/lib/produtos"

type EditarProdutoDialogProps = {
  produto: Produto | null
  onFechar: () => void
  onSalvar: (id: string, dados: ProdutoInput) => Promise<boolean>
}

export function EditarProdutoDialog({ produto, onFechar, onSalvar }: EditarProdutoDialogProps) {
  return (
    <Dialog open={produto !== null} onOpenChange={(aberto) => !aberto && onFechar()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Editar produto</DialogTitle>
          <DialogDescription>
            {produto ? `Alterando o registro #${produto.id}.` : "Alterando o registro."}
          </DialogDescription>
        </DialogHeader>
        {produto && (
          <ProdutoForm
            key={produto.id}
            valoresIniciais={{ nome: produto.nome, marca: produto.marca }}
            textoBotao="Salvar alterações"
            onCancelar={onFechar}
            onSubmit={(dados) => onSalvar(produto.id, dados)}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
