'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import styles from '../../admin.module.css'

function gerarSlug(titulo: string) {
  return titulo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export default function NovaNoticia() {
  const router = useRouter()
  const [form, setForm] = useState({
    titulo: '',
    slug: '',
    resumo: '',
    conteudo: '',
    imagem_url: '',
    ativo: true,
  })
  const [msg, setMsg] = useState<{ tipo: 'ok' | 'erro'; texto: string } | null>(null)
  const [salvando, setSalvando] = useState(false)

  function handleTitulo(titulo: string) {
    setForm({ ...form, titulo, slug: gerarSlug(titulo) })
  }

  async function salvar() {
    if (!form.titulo || !form.resumo || !form.conteudo || !form.slug) {
      setMsg({ tipo: 'erro', texto: 'Título, resumo, slug e conteúdo são obrigatórios.' })
      return
    }
    setSalvando(true)

    const { error } = await supabase.from('noticias').insert({
      titulo: form.titulo,
      slug: form.slug,
      resumo: form.resumo,
      conteudo: form.conteudo,
      imagem_url: form.imagem_url || null,
      ativo: form.ativo,
    })

    if (error) {
      setMsg({ tipo: 'erro', texto: error.message.includes('unique') ? 'Este slug já existe. Altere o título.' : 'Erro ao salvar. Tente novamente.' })
      setSalvando(false)
      return
    }

    setMsg({ tipo: 'ok', texto: 'Notícia publicada com sucesso!' })
    setTimeout(() => router.push('/admin/noticias'), 1500)
    setSalvando(false)
  }

  return (
    <>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Nova notícia</h1>
          <p className={styles.pageSub}>Preencha os campos para publicar um novo artigo.</p>
        </div>
        <Link href="/admin/noticias" className={`${styles.btn} ${styles.btnGhost}`}>
          ← Voltar
        </Link>
      </div>

      <div className={styles.formCard}>
        {msg && (
          <div className={msg.tipo === 'ok' ? styles.formSuccess : styles.formError}>
            {msg.texto}
          </div>
        )}

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Título *</label>
          <input
            className={styles.formInput}
            value={form.titulo}
            onChange={(e) => handleTitulo(e.target.value)}
            placeholder="Ex: Seus direitos em caso de prisão em flagrante"
          />
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Slug (URL) *</label>
            <input
              className={styles.formInput}
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="gerado-automaticamente"
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.formLabel}>URL da imagem</label>
            <input
              className={styles.formInput}
              value={form.imagem_url}
              onChange={(e) => setForm({ ...form, imagem_url: e.target.value })}
              placeholder="https://..."
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Resumo * (aparece na listagem)</label>
          <textarea
            className={styles.formTextarea}
            style={{ minHeight: 80 }}
            value={form.resumo}
            onChange={(e) => setForm({ ...form, resumo: e.target.value })}
            placeholder="Breve descrição do artigo..."
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Conteúdo completo *</label>
          <textarea
            className={styles.formTextarea}
            style={{ minHeight: 280 }}
            value={form.conteudo}
            onChange={(e) => setForm({ ...form, conteudo: e.target.value })}
            placeholder="Escreva o artigo completo aqui..."
          />
        </div>

        <div className={styles.formGroup}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={form.ativo}
              onChange={(e) => setForm({ ...form, ativo: e.target.checked })}
            />
            <span className={styles.formLabel} style={{ margin: 0 }}>Publicar imediatamente</span>
          </label>
        </div>

        <div className={styles.formActions}>
          <button
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={salvar}
            disabled={salvando}
          >
            {salvando ? 'Publicando...' : 'Publicar notícia'}
          </button>
          <Link href="/admin/noticias" className={`${styles.btn} ${styles.btnGhost}`}>
            Cancelar
          </Link>
        </div>
      </div>
    </>
  )
}