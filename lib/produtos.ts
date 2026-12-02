export type Produto = {
  id: string
  nome: string
  marca: string
}

export type ProdutoInput = Omit<Produto, "id">

export const API_URL = "https://6b109c721d9340df4e95d111.mockapi.io/produtos"

async function requisitar<T>(url: string, init: RequestInit, mensagemErro: string): Promise<T> {
  let resposta: Response
  try {
    resposta = await fetch(url, {
      ...init,
      headers: { "Content-Type": "application/json", ...init.headers },
    })
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique sua conexão.")
  }

  if (!resposta.ok) {
    if (resposta.status === 404) throw new Error("Registro não encontrado na API.")
    throw new Error(`${mensagemErro} (erro ${resposta.status}).`)
  }

  return (await resposta.json()) as T
}

export async function listarProdutos(): Promise<Produto[]> {
  return requisitar<Produto[]>(API_URL, { method: "GET" }, "Erro ao carregar os produtos")
}

export async function criarProduto(dados: ProdutoInput): Promise<Produto> {
  return requisitar<Produto>(
    API_URL,
    { method: "POST", body: JSON.stringify(dados) },
    "Erro ao cadastrar o produto",
  )
}

export async function atualizarProduto(id: string, dados: ProdutoInput): Promise<Produto> {
  return requisitar<Produto>(
    `${API_URL}/${encodeURIComponent(id)}`,
    { method: "PUT", body: JSON.stringify(dados) },
    "Erro ao atualizar o produto",
  )
}

export async function excluirProduto(id: string): Promise<Produto> {
  return requisitar<Produto>(
    `${API_URL}/${encodeURIComponent(id)}`,
    { method: "DELETE" },
    "Erro ao excluir o produto",
  )
}
