export interface Depoimento {
  id: string
  nome: string
  texto: string
  cargo?: string
  foto_url?: string
  criado_em: string
  ativo: boolean
}

export interface Noticia {
  id: string
  titulo: string
  resumo: string
  conteudo: string
  slug: string
  imagem_url?: string
  publicado_em: string
  ativo: boolean
}