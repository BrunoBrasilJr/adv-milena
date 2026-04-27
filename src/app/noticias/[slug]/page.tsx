import { createSupabaseServer } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import styles from './page.module.css'

export default async function ArtigoPage({ params }) {
  const { slug } = await params
  const supabase = await createSupabaseServer()

  const { data: artigo } = await supabase
    .from('noticias')
    .select('*')
    .eq('slug', slug)
    .eq('ativo', true)
    .single()

  if (!artigo) notFound()

  const { data: relacionados } = await supabase
    .from('noticias')
    .select('id, titulo, resumo, slug, publicado_em')
    .eq('ativo', true)
    .neq('slug', slug)
    .limit(3)

  function formatarData(data) {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
  }

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <Link href="/#noticias" className={styles.voltar}>
            Voltar para noticias
          </Link>
          <div className={styles.heroCategorias}>
            <span className={styles.tag}>Artigo juridico</span>
          </div>
          <h1 className={styles.titulo}>{artigo.titulo}</h1>
          <p className={styles.resumo}>{artigo.resumo}</p>
          <div className={styles.meta}>
            <div className={styles.metaAutor}>
              <div className={styles.metaAvatar}>M</div>
              <div>
                <strong>Dra. Milena Mecho</strong>
                <span>Advogada OAB/SP</span>
              </div>
            </div>
            <time className={styles.metaData}>{formatarData(artigo.publicado_em)}</time>
          </div>
        </div>
      </div>

      <div className={styles.conteudoWrapper}>
        <div className={styles.conteudoInner}>
          <article className={styles.conteudo}>
            {artigo.conteudo.split('\n').map((paragrafo, i) =>
              paragrafo.trim() ? <p key={i}>{paragrafo}</p> : null
            )}
          </article>

          <aside className={styles.sidebar}>
            <div className={styles.sidebarCard}>
              <h3 className={styles.sidebarTitulo}>Precisa de ajuda juridica?</h3>
              <p className={styles.sidebarTexto}>
                A Dra. Milena Mecho pode orientar voce nessa situacao. Consulta inicial gratuita.
              </p>
              <a href="https://wa.me/5515999999999" target="_blank" rel="noopener noreferrer" className={styles.sidebarBtn}>
                Falar no WhatsApp
              </a>
            </div>

            <div className={styles.sidebarCard} style={{ marginTop: '1rem' }}>
              <h3 className={styles.sidebarTitulo} style={{ fontSize: '0.9rem' }}>Areas de atuacao</h3>
              <div className={styles.sidebarAreas}>
                {['Direito Criminal', 'Direito Civil', 'Direito de Familia', 'Direito Imobiliario', 'Direito Empresarial'].map((a) => (
                  <Link key={a} href="/#areas" className={styles.sidebarArea}>{a}</Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {relacionados && relacionados.length > 0 && (
        <div className={styles.relacionados}>
          <div className={styles.relacionadosInner}>
            <h2 className={styles.relacionadosTitulo}>Outros artigos</h2>
            <div className={styles.relacionadosGrid}>
              {relacionados.map((r) => (
                <Link key={r.id} href={`/noticias/${r.slug}`} className={styles.relacionadoCard}>
                  <time className={styles.relacionadoData}>{formatarData(r.publicado_em)}</time>
                  <h3 className={styles.relacionadoTitulo}>{r.titulo}</h3>
                  <p className={styles.relacionadoResumo}>{r.resumo}</p>
                  <span className={styles.relacionadoLink}>Ler artigo</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={styles.footerCta}>
        <div className={styles.footerCtaInner}>
          <p>Ficou com duvidas? A Dra. Milena pode ajudar voce.</p>
          <a href="https://wa.me/5515999999999" target="_blank" rel="noopener noreferrer" className={styles.footerCtaBtn}>
            Agendar consulta gratuita
          </a>
        </div>
      </div>
    </div>
  )
}
