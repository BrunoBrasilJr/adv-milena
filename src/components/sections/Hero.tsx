'use client'

import Link from 'next/link'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="inicio">
      <div className={styles.bg}>
        <div className={styles.bgGradient} />
        <div className={styles.bgPattern} />
      </div>

      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.label}>OAB/SP • Sorocaba, SP</span>

          <h1 className={styles.headline}>
            Quando a lei parece
            <br />
            contra você, a Dra.{' '}
            <em className={styles.headlineName}>Milena</em>
            <br />
            está do seu lado.
          </h1>

          <p className={styles.sub}>
            Advogada criminal e cível com 8 anos de atuação em Sorocaba.
            Atendimento direto, estratégia personalizada e respeito pela sua história.
          </p>

          <div className={styles.actions}>
            <div className={styles.ctaGroup}>
              <a
                href="https://wa.me/5515999999999"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPrimary}
              >
                <svg className={styles.btnIcon} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.541 5.878L.057 23.882a.75.75 0 00.92.92l6.004-1.484A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.712 9.712 0 01-4.953-1.356l-.355-.211-3.682.91.926-3.682-.23-.368A9.712 9.712 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
                </svg>
                Falar com a Dra. Milena hoje
              </a>

              <span className={styles.microCopy}>
                Consulta gratuita • Resposta rápida • Sigilo garantido
              </span>
            </div>

            <Link href="#sobre" className={styles.btnSecondary}>
              Ver como posso te ajudar →
            </Link>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={`${styles.statNum} ${styles.statNumDestaque}`}>+500</span>
              <span className={styles.statLabel}>famílias defendidas</span>
            </div>

            <div className={styles.statDivider} />

            <div className={styles.stat}>
              <span className={styles.statNum}>8 anos</span>
              <span className={styles.statLabel}>em Sorocaba</span>
            </div>

            <div className={styles.statDivider} />

            <div className={styles.stat}>
              <span className={styles.statNum}>2h</span>
              <span className={styles.statLabel}>tempo de resposta</span>
            </div>
          </div>
        </div>

        <div className={styles.imageWrapper}>
          <div className={styles.imageFrame}>
            <img
              src="https://advocaciamilenamecho.com.br/wp-content/uploads/2024/01/a80b2dbe-0cec-40b8-94ce-bb686daee2f6.jpg"
              alt="Dra. Milena Mecho"
              className={styles.foto}
            />
            <div className={styles.imageOverlay} />
            <div className={styles.imageAccent} />
          </div>

          <div className={styles.depoimento}>
            <div className={styles.depoimentoStars}>⭐⭐⭐⭐⭐</div>
            <p className={styles.depoimentoTexto}>
              "Primeira vez que um advogado me explicou tudo sem juridiquês."
            </p>
            <span className={styles.depoimentoAutor}>— Ana P., cliente</span>
          </div>
        </div>
      </div>
    </section>
  )
}