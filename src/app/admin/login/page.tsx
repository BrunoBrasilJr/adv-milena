'use client'

import { useState } from 'react'
import styles from '../admin.module.css'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    setLoading(true)
    setErro('')

    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    })

    if (error) {
      setErro('E-mail ou senha incorretos.')
      setLoading(false)
      return
    }

    window.location.href = '/admin'
  }

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginCard}>
        <div className={styles.loginLogo}>
          <span className={styles.loginLogoMain}>Milena Mecho</span>
          <span className={styles.loginLogoSub}>Advocacia • Admin</span>
        </div>

        <h1 className={styles.loginTitle}>Área restrita</h1>
        <p className={styles.loginSub}>Entre com suas credenciais para acessar o painel.</p>

        {erro && <div className={styles.formError}>{erro}</div>}

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>E-mail</label>
          <input
            type="email"
            className={styles.formInput}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.formLabel}>Senha</label>
          <input
            type="password"
            className={styles.formInput}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="••••••••"
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <button
          className={`${styles.btn} ${styles.btnPrimary}`}
          onClick={handleLogin}
          disabled={loading}
          style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
        >
          {loading ? 'Entrando...' : 'Entrar no painel'}
        </button>
      </div>
    </div>
  )
}