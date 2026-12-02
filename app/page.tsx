import { Boxes } from "lucide-react"
import { CadastroProdutos } from "@/components/cadastro-produtos"

export default function Page() {
  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Boxes className="size-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-semibold leading-tight">Cadastro de Produtos</p>
            <p className="text-sm text-muted-foreground leading-tight">Painel de gerenciamento</p>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-balance">Produtos</h1>
          <p className="text-muted-foreground text-pretty">
            Cadastre, visualize, edite e exclua os produtos do sistema.
          </p>
        </div>
        <CadastroProdutos />
      </main>
    </div>
  )
}
