import { supabase } from '@/lib/supabase'
import { Noticia } from '@/types'
import Link from 'next/link'
import styles from './Noticias.module.css'

async function getNoticias(): Promise<Noticia[]> {
  const { data, error } = await supabase
    .from('noticias')
    .select('*')
    .eq('ativo', true)
    .order('publicado_em', { ascending: false })
    .limit(3)

  if (error) {
    console.error('Erro ao buscar noticias:', error)
    return []
  }
  return data || []
}

function formatarData(data: string) {
  return new Date(data).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export default async function Noticias() {
  const noticias = await getNoticias()

  return (
    <section className={styles.section} id="noticias">
      <div className={styles.inner}>
        <div className={styles.headerRow}>
          <div>
            <span className="section-label">Conteudo juridico</span>
            <div className="gold-line" />
            <h2 className="section-title">
              Noticias e<br />
              <em style={{ fontStyle: 'italic', color: 'var(--gold-500)' }}>Artigos</em>
            </h2>
          </div>
          <p className={styles.headerSub}>
            Informacao juridica de qualidade para ajudar voce a entender seus direitos
            e tomar decisoes mais seguras.
          </p>
        </div>

        {noticias.length === 0 ? (
          <p className={styles.empty}>Nenhum artigo publicado ainda.</p>
        ) : (
          <div className={styles.grid}>
            {noticias.map((n, i) => (
              <Link key={n.id} href={`/noticias/${n.slug}`} className={`${styles.card} ${i === 0 ? styles.cardDestaque : ''}`}>
                <div className={styles.cardImagem}>
                  {n.imagem_url ? (
                    <img src={n.imagem_url} alt={n.titulo} />
                  ) : (
                    <div className={styles.imagemPlaceholder}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                      </svg>
                    </div>
                  )}
                  <div className={styles.cardTag}>Artigo</div>
                </div>
                <div className={styles.cardBody}>
                  <time className={styles.data}>{formatarData(n.publicado_em)}</time>
                  <h3 className={styles.titulo}>{n.titulo}</h3>
                  <p className={styles.resumo}>{n.resumo}</p>
                  <span className={styles.lerMais}>
                    Ler artigo completo
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
