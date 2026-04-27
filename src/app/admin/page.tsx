import { createSupabaseServer } from '@/lib/supabase-server'
import Link from 'next/link'
import styles from './admin.module.css'

export default async function AdminDashboard() {
  const supabase = await createSupabaseServer()

  const [{ count: totalDep }, { count: totalNot }] = await Promise.all([
    supabase.from('depoimentos').select('*', { count: 'exact', head: true }),
    supabase.from('noticias').select('*', { count: 'exact', head: true }),
  ])

  return (
    <>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSub}>Bem-vinda ao painel de gerenciamento do site.</p>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <div>
            <div className={styles.statNum}>{totalDep ?? 0}</div>
            <div className={styles.statLabel}>Depoimentos</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
          </div>
          <div>
            <div className={styles.statNum}>{totalNot ?? 0}</div>
            <div className={styles.statLabel}>Notícias publicadas</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.23h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l1.56-1.56a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </div>
          <div>
            <div className={styles.statNum}>1</div>
            <div className={styles.statLabel}>Canais de contato</div>
          </div>
        </div>
      </div>

      <div className={styles.tableCard}>
        <div className={styles.tableHeader}>
          <span className={styles.tableTitle}>Ações rápidas</span>
        </div>
        <div style={{ padding: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/admin/depoimentos" className={`${styles.btn} ${styles.btnGhost}`}>
            Gerenciar depoimentos
          </Link>
          <Link href="/admin/noticias" className={`${styles.btn} ${styles.btnGhost}`}>
            Gerenciar notícias
          </Link>
          <Link href="/admin/noticias/novo" className={`${styles.btn} ${styles.btnPrimary}`}>
            + Nova notícia
          </Link>
        </div>
      </div>
    </>
  )
}