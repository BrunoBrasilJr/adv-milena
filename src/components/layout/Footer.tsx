import Link from 'next/link'
import styles from './Footer.module.css'

const areas = [
  'Direito Criminal',
  'Direito Civil',
  'Direito de Família',
  'Direito Imobiliário',
  'Direito Empresarial',
]

const links = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Notícias', href: '#noticias' },
  { label: 'Contato', href: '#contato' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.inner}>

          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoMain}>Milena Mecho</span>
              <span className={styles.logoSub}>Advocacia</span>
            </div>

            <p className={styles.tagline}>
              Defesa jurídica comprometida com a sua história.
              Atendimento humanizado, estratégia precisa.
            </p>

            <div className={styles.social}>
              <a
                href="https://instagram.com/milenamechoadvocacia"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              </a>

              <a
                href="https://wa.me/5515999999999"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.541 5.878L.057 23.882a.75.75 0 00.92.92l6.004-1.484A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.712 9.712 0 01-4.953-1.356l-.355-.211-3.682.91.926-3.682-.23-.368A9.712 9.712 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitulo}>Navegação</h4>
            <ul className={styles.colLinks}>
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={styles.colLink}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitulo}>Áreas de Atuação</h4>
            <ul className={styles.colLinks}>
              {areas.map((a) => (
                <li key={a}>
                  <span className={styles.colLink}>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitulo}>Contato</h4>
            <div className={styles.contatoInfo}>
              <div className={styles.contatoItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Sorocaba, SP</span>
              </div>

              <div className={styles.contatoItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
                <span>Seg–Sex: 9h às 18h</span>
              </div>

              <div className={styles.contatoItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="..."/>
                </svg>
                <a href="https://wa.me/5515999999999" className={styles.contatoLink}>
                  (15) 99999-9999
                </a>
              </div>

              <div className={styles.contatoItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href="mailto:contato@milenamecho.adv.br" className={styles.contatoLink}>
                  contato@milenamecho.adv.br
                </a>
              </div>

              <div className={styles.oab}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                <span>OAB/SP — Regularmente inscrita</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Milena Mecho Advocacia. Todos os direitos reservados.
          </p>
          <p className={styles.oabNote}>
            OAB/SP • Este site tem caráter informativo e não constitui consultoria jurídica.
          </p>
        </div>
      </div>
    </footer>
  )
}