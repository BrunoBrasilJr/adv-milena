'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Noticia } from '@/types'
import styles from '../admin.module.css'

function formatarData(data: string) {
  return new Date(data).toLocaleDateString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  })
}

export default function AdminNoticias() {
  const [noticias, setNoticias] = useState<Noticia[]>([])
  const [loading, setLoading] = useState(true)

  async function carregar() {
    setLoading(true)
    const { data } = await supabase
      .from('noticias')
      .select('*')
      .order('publicado_em', { ascending: false })
    setNoticias(data || [])
    setLoading(false)
  }

  useEffect(() => { carregar() }, [])

  async function toggleAtivo(n: Noticia) {
    await supabase.from('noticias').update({ ativo: !n.ativo }).eq('id', n.id)
    carregar()
  }

  async function excluir(id: string) {
    if (!confirm('Excluir esta notícia?')) return
    await supabase.from('noticias').delete().eq('id', id)
    carregar()
  }

  return (
    <>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Notícias</h1>
          <p className={styles.pageSub}>Gerencie os artigos e notícias do site.</p>
        </div>
        <Link href="/admin/noticias/novo" className={`${styles.btn} ${styles.btnPrimary}`}>
          + Nova notícia
        </Link>
      </div>

      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <span className={styles.tableTitle}>
            {loading ? 'Carregando...' : `${noticias.length} notícias`}
          </span>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Título</th>
              <th>Slug</th>
              <th>Publicado em</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {noticias.map((n) => (
              <tr key={n.id}>
                <td>
                  <strong style={{ color: 'var(--navy-900)', display: 'block' }}>{n.titulo}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{n.resumo.slice(0, 60)}...</span>
                </td>
                <td>
                  <code style={{ fontSize: '0.75rem', background: '#f3f4f6', padding: '0.2rem 0.4rem', borderRadius: 4 }}>
                    {n.slug}
                  </code>
                </td>
                <td>{formatarData(n.publicado_em)}</td>
                <td>
                  <span className={`${styles.badge} ${n.ativo ? styles.badgeAtivo : styles.badgeInativo}`}>
                    {n.ativo ? 'Publicado' : 'Rascunho'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Link
                      href={`/admin/noticias/${n.slug}`}
                      className={`${styles.btn} ${styles.btnGhost} ${styles.btnSm}`}
                    >
                      Editar
                    </Link>
                    <button
                      className={`${styles.btn} ${styles.btnGhost} ${styles.btnSm}`}
                      onClick={() => toggleAtivo(n)}
                    >
                      {n.ativo ? 'Despublicar' : 'Publicar'}
                    </button>
                    <button
                      className={`${styles.btn} ${styles.btnDanger} ${styles.btnSm}`}
                      onClick={() => excluir(n.id)}
                    >
                      Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}