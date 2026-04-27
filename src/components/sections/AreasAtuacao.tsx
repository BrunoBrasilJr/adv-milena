import styles from './AreasAtuacao.module.css'

const areas = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    titulo: 'Direito Criminal',
    descricao: 'Defesa técnica e humanizada em processos criminais, inquéritos policiais, habeas corpus e recursos. Presença ativa em todas as fases do processo.',
    temas: ['Defesa criminal', 'Habeas corpus', 'Recursos', 'Inquéritos'],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    titulo: 'Direito Civil',
    descricao: 'Resolução de conflitos patrimoniais, contratuais e indenizatórios com foco em resultado rápido e eficaz, dentro ou fora do judiciário.',
    temas: ['Contratos', 'Indenizações', 'Responsabilidade civil', 'Cobranças'],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    titulo: 'Direito de Família',
    descricao: 'Divórcio, guarda de filhos, pensão alimentícia e inventário com sensibilidade para momentos delicados. Mediação sempre que possível.',
    temas: ['Divórcio', 'Guarda', 'Alimentos', 'Inventário'],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    titulo: 'Direito Imobiliário',
    descricao: 'Compra, venda e locação de imóveis com segurança jurídica. Análise contratual, regularização de documentos e resolução de disputas.',
    temas: ['Compra e venda', 'Locação', 'Usucapião', 'Regularização'],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      </svg>
    ),
    titulo: 'Direito Empresarial',
    descricao: 'Assessoria jurídica para empresas de todos os portes: contratos, sociedades, recuperação de crédito e prevenção de litígios.',
    temas: ['Contratos empresariais', 'Sociedades', 'Recuperação de crédito', 'Compliance'],
  },
]

export default function AreasAtuacao() {
  return (
    <section className={styles.areas} id="areas">
      <div className={styles.inner}>
        <div className={styles.header}>
          <span className="section-label">Especialidades</span>
          <div className="gold-line" />
          <h2 className="section-title section-title-light">
            Áreas de Atuação
          </h2>
          <p className={styles.headerSub}>
            Atuação especializada nas principais frentes do direito,
            com estratégia personalizada para cada situação.
          </p>
        </div>

        <div className={styles.grid}>
          {areas.map((area, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardIcon}>{area.icon}</div>
              <h3 className={styles.cardTitulo}>{area.titulo}</h3>
              <p className={styles.cardDescricao}>{area.descricao}</p>
              <ul className={styles.temas}>
                {area.temas.map((tema, j) => (
                  <li key={j} className={styles.tema}>{tema}</li>
                ))}
              </ul>
              <div className={styles.cardLine} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}