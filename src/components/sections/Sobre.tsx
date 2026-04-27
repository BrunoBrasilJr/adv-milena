import styles from './Sobre.module.css'

export default function Sobre() {
  const diferenciais = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      titulo: 'Ética acima de tudo',
      texto: 'Atuação pautada pela transparência e pelos princípios da OAB em cada caso.',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      titulo: 'Resposta ágil',
      texto: 'Comunicação clara e rápida. Você nunca fica sem saber o que está acontecendo.',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      titulo: 'Atendimento personalizado',
      texto: 'Cada caso é único. Estratégia construída especialmente para a sua situação.',
    },
  ]

  return (
    <section className={styles.sobre} id="sobre">
      <div className={styles.inner}>
        <div className={styles.imageCol}>
          <div className={styles.imageFrame}>
            <div className={styles.imagePlaceholder}>
              <span>Foto profissional</span>
              <span>Dra. Milena Mecho</span>
            </div>

            <div className={styles.frameAccent} />
            <div className={styles.frameAccent2} />
          </div>

          <div className={styles.oabBadge}>
            <div className={styles.oabIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>

            <div>
              <strong>OAB/SP Registrada</strong>
              <span>Advogada regularmente inscrita</span>
            </div>
          </div>
        </div>

        <div className={styles.contentCol}>
          <span className="section-label">Sobre a advogada</span>
          <div className="gold-line" />

          <h2 className="section-title">
            Mais de 8 anos defendendo
            <br />
            <em style={{ fontStyle: 'italic', color: 'var(--gold-500)' }}>
              quem mais precisa
            </em>
          </h2>

          <p className={styles.bio}>
            Formada em Direito e inscrita na OAB/SP, Milena Mecho construiu sua carreira
            com um propósito claro: oferecer defesa jurídica de excelência sem abrir mão
            do atendimento humano. Com atuação em Sorocaba e região, já orientou centenas
            de famílias e empresas em momentos decisivos de suas vidas.
          </p>

          <p className={styles.bio}>
            Sua abordagem combina rigor técnico e escuta genuína — porque entender a
            história do cliente é o primeiro passo para construir uma defesa eficaz.
            Cada caso recebe atenção integral, estratégia personalizada e comunicação
            transparente do início ao fim.
          </p>

          <div className={styles.diferenciais}>
            {diferenciais.map((d, i) => (
              <div key={i} className={styles.diferencial}>
                <div className={styles.diferencialIcon}>{d.icon}</div>

                <div>
                  <strong className={styles.diferencialTitulo}>
                    {d.titulo}
                  </strong>
                  <p className={styles.diferencialTexto}>{d.texto}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="https://wa.me/5515999999999"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            Agendar uma conversa

            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}