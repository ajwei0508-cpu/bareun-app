'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (loginError) {
      setError('로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.')
      setLoading(false)
      return
    }

    // Check approval status
    const { data: profile } = await supabase
      .from('profiles')
      .select('is_approved')
      .eq('id', data.user.id)
      .single()

    if (profile && !profile.is_approved) {
      router.push('/pending')
    } else {
      router.push('/')
      router.refresh()
    }
  }

  return (
    <div className="auth-container" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'var(--bg)',
      margin: 0,
    }}>
      <div className="card glass" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem' }}>
        <h1 style={{ textAlign: 'center', color: 'var(--primary-dark)', marginBottom: '0.5rem', fontWeight: 800 }}>BARUN</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>스마트 진료 시스템 로그인</p>
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>이메일</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem' }}
              placeholder="doctor@example.com"
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>비밀번호</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
              style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem' }}
              placeholder="••••••••"
            />
          </div>

          {error && <p style={{ color: '#d32f2f', fontSize: '0.85rem', textAlign: 'center' }}>{error}</p>}

          <button 
            type="submit" 
            disabled={loading}
            className="grad-primary" 
            style={{ 
              color: 'white', 
              border: 'none', 
              padding: '1rem', 
              borderRadius: '8px', 
              fontSize: '1rem', 
              fontWeight: 700, 
              cursor: 'pointer',
              marginTop: '1rem'
            }}
          >
            {loading ? '로그인 중...' : '로그인'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>또는</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border)' }}></div>
        </div>

        <button 
          onClick={async () => {
            const supabase = createClient()
            await supabase.auth.signInWithOAuth({
              provider: 'kakao',
              options: {
                redirectTo: `${window.location.origin}/auth/callback`,
                scopes: 'profile_nickname profile_image',
              },
            })
          }}
          style={{ 
            width: '100%',
            backgroundColor: '#FEE500', 
            color: '#191919', 
            border: 'none', 
            padding: '0.8rem', 
            borderRadius: '8px', 
            fontSize: '0.95rem', 
            fontWeight: 700, 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
        >
          <span style={{ fontSize: '1.2rem' }}>💬</span> 카카오 로그인
        </button>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          계정이 없으신가요? <a href="/signup" style={{ color: 'var(--primary)', fontWeight: 600 }}>회원가입</a>
        </p>
      </div>
    </div>
  )
}
