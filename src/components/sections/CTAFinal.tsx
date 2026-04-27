import styles from './CTAFinal.module.css'

export default function CTAFinal() {
  return (
    <section className={styles.section} id="contato">
      <div className={styles.bg}>
        <div className={styles.bgGradient} />
        <div className={styles.bgPattern} />
      </div>

      <div className={styles.inner}>
        <div className={styles.content}>
          <span className="section-label">Fale conosco</span>
          <div className="gold-line" />

          <h2 className={styles.titulo}>
            Seu problema tem solução.
            <br />
            <em>Vamos conversar?</em>
          </h2>

          <p className={styles.sub}>
            A primeira conversa é gratuita. Entre em contato agora e descubra
            como podemos ajudar você a resolver sua situação com segurança e
            tranquilidade.
          </p>

          <div className={styles.contatos}>
            <a
              href="https://wa.me/5515999999999"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contatoWhats}
            >
              <div className={styles.contatoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.541 5.878L.057 23.882a.75.75 0 00.92.92l6.004-1.484A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.712 9.712 0 01-4.953-1.356l-.355-.211-3.682.91.926-3.682-.23-.368A9.712 9.712 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
                </svg>
              </div>

              <div>
                <strong>WhatsApp</strong>
                <span>(15) 99999-9999</span>
              </div>

              <svg className={styles.arrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <a
              href="mailto:contato@milenamecho.adv.br"
              className={styles.contatoEmail}
            >
              <div className={styles.contatoIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>

              <div>
                <strong>E-mail</strong>
                <span>contato@milenamecho.adv.br</span>
              </div>

              <svg className={styles.arrow} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className={styles.horario}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>

            <span>Atendimento: Segunda a Sexta, das 9h às 18h</span>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>

            <div>
              <strong>Consulta inicial gratuita</strong>
              <span>Sem compromisso</span>
            </div>
          </div>

          <div className={styles.cardItems}>
            {[
              'Análise do seu caso',
              'Orientação jurídica inicial',
              'Estratégia personalizada',
              'Orçamento transparente',
            ].map((item, i) => (
              <div key={i} className={styles.cardItem}>
                <div className={styles.check}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>

                <span>{item}</span>
              </div>
            ))}
          </div>

          <a
            href="https://wa.me/5515999999999"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cardBtn}
          >
            Agendar consulta gratuita
          </a>
        </div>
      </div>
    </section>
  )
}