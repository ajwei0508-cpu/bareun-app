'use client'

import { useState, useEffect, Suspense } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter, useSearchParams } from 'next/navigation'

function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [licenseNumber, setLicenseNumber] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const searchParams = useSearchParams()
  const isCompleteMode = searchParams.get('mode') === 'complete'
  const supabase = createClient()

  useEffect(() => {
    if (isCompleteMode) {
      const fetchUser = async () => {
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          setEmail(user.email || '')
          setFullName(user.user_metadata.full_name || user.user_metadata.name || '')
        }
      }
      fetchUser()
    }
  }, [isCompleteMode, supabase])

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    if (isCompleteMode) {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { error: updateError } = await supabase
          .from('profiles')
          .update({
            full_name: fullName,
            license_number: licenseNumber,
            updated_at: new Date().toISOString(),
          })
          .eq('id', user.id)

        if (updateError) {
          setError('프로필 업데이트 중 오류가 발생했습니다.')
          setLoading(false)
          return
        }
        router.push('/pending')
      }
      return
    }

    const { data: authData, error: signupError } = await supabase.auth.signUp({
      email,
      password,
    })

    if (signupError) {
      setError(signupError.message)
      setLoading(false)
      return
    }

    if (authData.user) {
      // Create profile
      const { error: profileError } = await supabase.from('profiles').insert({
        id: authData.user.id,
        full_name: fullName,
        license_number: licenseNumber,
        is_approved: false,
      })

      if (profileError) {
        setError('프로필 생성 중 오류가 발생했습니다.')
        setLoading(false)
        return
      }

      router.push('/pending')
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
      <div className="card glass" style={{ width: '100%', maxWidth: '450px', padding: '2.5rem' }}>
        <h1 style={{ textAlign: 'center', color: 'var(--primary-dark)', marginBottom: '0.5rem', fontWeight: 800 }}>BARUN</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
          {isCompleteMode ? '추가 정보 입력' : '한의사 회원가입'}
        </p>
        
        <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>성함</label>
            <input 
              type="text" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required 
              style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem' }}
              placeholder="홍길동"
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>한의사 면허번호</label>
            <input 
              type="text" 
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              required 
              style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem' }}
              placeholder="12345"
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>이메일</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              disabled={isCompleteMode}
              style={{ padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '1rem', backgroundColor: isCompleteMode ? '#f5f5f5' : 'white' }}
              placeholder="doctor@example.com"
            />
          </div>
          {!isCompleteMode && (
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
          )}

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
            {loading ? '처리 중...' : (isCompleteMode ? '정보 저장 및 신청' : '회원가입 신청')}
          </button>
        </form>

        {!isCompleteMode && (
          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            이미 계정이 있으신가요? <a href="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>로그인</a>
          </p>
        )}
      </div>
    </div>
  )
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignupForm />
    </Suspense>
  )
}
