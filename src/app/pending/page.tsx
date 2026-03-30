import Link from 'next/link'

export default function PendingPage() {
  return (
    <div className="auth-container" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'var(--bg)',
      margin: 0,
    }}>
      <div className="card glass" style={{ width: '100%', maxWidth: '500px', padding: '3rem', textAlign: 'center' }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          background: '#fff3e0', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          margin: '0 auto 1.5rem auto'
        }}>
          <span style={{ fontSize: '2.5rem' }}>⏳</span>
        </div>
        
        <h1 style={{ color: 'var(--primary-dark)', marginBottom: '1rem', fontWeight: 800 }}>가입 승인 대기 중</h1>
        <p style={{ color: 'var(--text-main)', marginBottom: '0.5rem', lineHeight: 1.6 }}>
          회원가입 신청이 완료되었습니다.<br />
          한의사 면허 확인 및 관리자 승인 후 원활한 서비스 이용이 가능합니다.
        </p>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
          승인 시 등록하신 이메일로 안내 메일이 발송됩니다.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link href="/login" className="card" style={{ 
            padding: '0.8rem 1.5rem', 
            fontSize: '0.9rem', 
            fontWeight: 600,
            textDecoration: 'none',
            color: 'var(--text-main)'
          }}>
            로그인 화면으로
          </Link>
          <a href="mailto:support@barunclinic.com" className="grad-primary" style={{ 
            padding: '0.8rem 1.5rem', 
            fontSize: '0.9rem', 
            fontWeight: 600,
            borderRadius: '8px',
            color: 'white',
            textDecoration: 'none'
          }}>
            문의하기
          </a>
        </div>
      </div>
    </div>
  )
}
