import { supabase } from '@/lib/supabase'
import { Depoimento } from '@/types'
import styles from './Depoimentos.module.css'

async function getDepoimentos(): Promise<Depoimento[]> {
  const { data, error } = await supabase
    .from('depoimentos')
    .select('*')
    .eq('ativo', true)
    .order('criado_em', { ascending: false })
    .limit(6)

  if (error) {
    console.error('Erro ao buscar depoimentos:', error)
    return []
  }
  return data || []
}

export default async function Depoimentos() {
  const depoimentos = await getDepoimentos()

  return (
    <section className={styles.section} id="depoimentos">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className="section-label">Depoimentos</span>
          <div className="gold-line" />
          <h2 className="section-title section-title-light">
            O que dizem nossos<br />
            <em style={{ fontStyle: 'italic', color: 'var(--gold-300)' }}>clientes</em>
          </h2>
          <p className={styles.headerSub}>
            Histórias reais de pessoas que confiaram seu caso à Dra. Milena Mecho.
          </p>
        </div>

        {depoimentos.length === 0 ? (
          <p className={styles.empty}>Nenhum depoimento disponível no momento.</p>
        ) : (
          <div className={styles.grid}>
            {depoimentos.map((d) => (
              <div key={d.id} className={styles.card}>
                <div className={styles.aspas}>"</div>
                <p className={styles.texto}>{d.texto}</p>
                <div className={styles.autor}>
                  <div className={styles.avatar}>
                    {d.foto_url ? (
                      <img src={d.foto_url} alt={d.nome} />
                    ) : (
                      <span>{d.nome.charAt(0)}</span>
                    )}
                  </div>
                  <div>
                    <strong className={styles.nome}>{d.nome}</strong>
                    {d.cargo && <span className={styles.cargo}>{d.cargo}</span>}
                  </div>
                  <div className={styles.stars}>
                    {'★★★★★'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}