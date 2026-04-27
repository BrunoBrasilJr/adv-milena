import styles from './PorQueEscolher.module.css'

const pilares = [
  {
    numero: '01',
    titulo: 'Atendimento Humanizado',
    descricao: 'Cada cliente é tratado como pessoa, não como número de processo. Escuta genuína e respeito em cada contato.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    numero: '02',
    titulo: 'Experiência Comprovada',
    descricao: 'Mais de 8 anos de atuação em Sorocaba e região, com centenas de casos resolvidos nas mais diversas áreas do direito.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
  {
    numero: '03',
    titulo: 'Comunicação Clara',
    descricao: 'Sem juridiquês. Você entende exatamente o que está acontecendo no seu caso, em cada etapa do processo.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    numero: '04',
    titulo: 'Sigilo Absoluto',
    descricao: 'Confidencialidade total garantida pelo sigilo profissional. Suas informações são tratadas com máxima discrição.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
]

export default function PorQueEscolher() {
  return (
    <section className={styles.section} id="diferenciais">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className="section-label">Nossos diferenciais</span>
          <div className="gold-line" />

          <h2 className="section-title">
            Por que escolher a
            <br />
            <em style={{ fontStyle: 'italic', color: 'var(--gold-500)' }}>
              Milena Mecho Advocacia?
            </em>
          </h2>

          <p className={styles.headerSub}>
            Quatro pilares que guiam cada atendimento e constroem
            relações de confiança duradouras com nossos clientes.
          </p>
        </div>

        <div className={styles.grid}>
          {pilares.map((pilar, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.numero}>{pilar.numero}</span>
                <div className={styles.icon}>{pilar.icon}</div>
              </div>

              <h3 className={styles.titulo}>{pilar.titulo}</h3>
              <p className={styles.descricao}>{pilar.descricao}</p>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <p className={styles.ctaTexto}>
            Pronto para dar o primeiro passo?
          </p>

          <a
            href="https://wa.me/5515999999999"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
          >
            Falar com a Dra. Milena

            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}