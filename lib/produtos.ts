export type Produto = {
  id: number
  nome: string
  marca: string
}

export type ProdutoInput = Omit<Produto, "id">

export const produtosIniciais: Produto[] = [
  { id: 1, nome: "Notebook Inspiron 15", marca: "Dell" },
  { id: 2, nome: "Mouse sem fio MX Master 3", marca: "Logitech" },
  { id: 3, nome: "Monitor 27\" UltraGear", marca: "LG" },
]
