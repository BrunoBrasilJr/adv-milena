'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Depoimento } from '@/types'
import styles from '../admin.module.css'

export default function AdminDepoimentos() {
  const [depoimentos, setDepoimentos] = useState<Depoimento[]>([])
  const [loading, setLoading] = useState(true)
  const [editando, setEditando] = useState<Depoimento | null>(null)
  const [novo, setNovo] = useState(false)
  const [form, setForm] = useState({ nome: '', cargo: '', texto: '' })
  const [msg, setMsg] = useState<{ tipo: 'ok' | 'erro'; texto: string } | null>(null)
  const [salvando, setSalvando] = useState(false)

  async function carregar() {
    setLoading(true)
    const { data } = await supabase
      .from('depoimentos')
      .select('*')
      .order('criado_em', { ascending: false })
    setDepoimentos(data || [])
    setLoading(false)
  }

  useEffect(() => { carregar() }, [])

  function abrirNovo() {
    setForm({ nome: '', cargo: '', texto: '' })
    setEditando(null)
    setNovo(true)
    setMsg(null)
  }

  function abrirEditar(d: Depoimento) {
    setForm({ nome: d.nome, cargo: d.cargo || '', texto: d.texto })
    setEditando(d)
    setNovo(false)
    setMsg(null)
  }

  function fechar() {
    setEditando(null)
    setNovo(false)
    setMsg(null)
  }

  async function salvar() {
    if (!form.nome || !form.texto) {
      setMsg({ tipo: 'erro', texto: 'Nome e depoimento são obrigatórios.' })
      return
    }
    setSalvando(true)

    if (novo) {
      const { error } = await supabase.from('depoimentos').insert({
        nome: form.nome,
        cargo: form.cargo || null,
        texto: form.texto,
        ativo: true,
      })
      if (error) {
        setMsg({ tipo: 'erro', texto: 'Erro ao salvar. Tente novamente.' })
      } else {
        setMsg({ tipo: 'ok', texto: 'Depoimento adicionado com sucesso!' })
        await carregar()
        setTimeout(fechar, 1500)
      }
    } else if (editando) {
      const { error } = await supabase
        .from('depoimentos')
        .update({ nome: form.nome, cargo: form.cargo || null, texto: form.texto })
        .eq('id', editando.id)
      if (error) {
        setMsg({ tipo: 'erro', texto: 'Erro ao atualizar. Tente novamente.' })
      } else {
        setMsg({ tipo: 'ok', texto: 'Depoimento atualizado!' })
        await carregar()
        setTimeout(fechar, 1500)
      }
    }
    setSalvando(false)
  }

  async function toggleAtivo(d: Depoimento) {
    await supabase
      .from('depoimentos')
      .update({ ativo: !d.ativo })
      .eq('id', d.id)
    carregar()
  }

  async function excluir(id: string) {
    if (!confirm('Excluir este depoimento?')) return
    await supabase.from('depoimentos').delete().eq('id', id)
    carregar()
  }

  return (
    <>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Depoimentos</h1>
          <p className={styles.pageSub}>Gerencie os depoimentos exibidos no site.</p>
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={abrirNovo}>
          + Novo depoimento
        </button>
      </div>

      {(novo || editando) && (
        <div className={styles.formCard} style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--navy-900)', marginBottom: '1.25rem' }}>
            {novo ? 'Novo depoimento' : 'Editar depoimento'}
          </h2>

          {msg && (
            <div className={msg.tipo === 'ok' ? styles.formSuccess : styles.formError}>
              {msg.texto}
            </div>
          )}

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Nome *</label>
              <input
                className={styles.formInput}
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
                placeholder="Nome do cliente"
              />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Cargo / Profissão</label>
              <input
                className={styles.formInput}
                value={form.cargo}
                onChange={(e) => setForm({ ...form, cargo: e.target.value })}
                placeholder="Ex: Empresário, Professora..."
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Depoimento *</label>
            <textarea
              className={styles.formTextarea}
              value={form.texto}
              onChange={(e) => setForm({ ...form, texto: e.target.value })}
              placeholder="Escreva o depoimento do cliente..."
            />
          </div>

          <div className={styles.formActions}>
            <button
              className={`${styles.btn} ${styles.btnPrimary}`}
              onClick={salvar}
              disabled={salvando}
            >
              {salvando ? 'Salvando...' : 'Salvar depoimento'}
            </button>
            <button className={`${styles.btn} ${styles.btnGhost}`} onClick={fechar}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <span className={styles.tableTitle}>
            {loading ? 'Carregando...' : `${depoimentos.length} depoimentos`}
          </span>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Cargo</th>
              <th>Depoimento</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {depoimentos.map((d) => (
              <tr key={d.id}>
                <td><strong style={{ color: 'var(--navy-900)' }}>{d.nome}</strong></td>
                <td>{d.cargo || '—'}</td>
                <td style={{ maxWidth: 300 }}>
                  <span style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {d.texto}
                  </span>
                </td>
                <td>
                  <span className={`${styles.badge} ${d.ativo ? styles.badgeAtivo : styles.badgeInativo}`}>
                    {d.ativo ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      className={`${styles.btn} ${styles.btnGhost} ${styles.btnSm}`}
                      onClick={() => abrirEditar(d)}
                    >
                      Editar
                    </button>
                    <button
                      className={`${styles.btn} ${styles.btnGhost} ${styles.btnSm}`}
                      onClick={() => toggleAtivo(d)}
                    >
                      {d.ativo ? 'Desativar' : 'Ativar'}
                    </button>
                    <button
                      className={`${styles.btn} ${styles.btnDanger} ${styles.btnSm}`}
                      onClick={() => excluir(d.id)}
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