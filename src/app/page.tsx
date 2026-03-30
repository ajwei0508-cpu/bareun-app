import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Check approval status
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_approved, full_name')
    .eq('id', user.id)
    .single()

  if (!profile || !profile.is_approved) {
    redirect('/pending')
  }

  return (
    <div className="dashboard-container">
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2>{profile.full_name} 원장님, 환영합니다!</h2>
          <p className="muted">2026년 3월 30일 (월) - 오늘의 진료 현황입니다.</p>
        </div>
        <form action="/auth/signout" method="post">
          <button className="card" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', cursor: 'pointer' }}>로그아웃</button>
        </form>
      </header>

      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="card grad-primary" style={{ color: 'white' }}>
          <span className="stat-label" style={{ color: 'rgba(255,255,255,0.7)' }}>이달의 총 내원객</span>
          <span className="stat-val">535명</span>
          <p className="muted" style={{ color: 'rgba(255,255,255,0.5)' }}>신규 환자 33명 포함</p>
        </div>
        <div className="card">
          <span className="stat-label">이달의 총 진료비</span>
          <span className="stat-val" style={{ color: 'var(--primary)' }}>₩66,907,990</span>
          <p className="muted">전월 대비 긍정적 흐름 유지 중</p>
        </div>
        <div className="card">
          <span className="stat-label">비급여 항목 비중</span>
          <span className="stat-val">53.5%</span>
          <p className="muted">집중 치료 처방 증가 추세</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
        {/* Revenue Breakdown */}
        <div className="card">
          <h3 style={{ marginBottom: '1.2rem', fontSize: '1.1rem', fontWeight: 600 }}>진료 수입 상세</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid #f0f0f0' }}>
              <span className="muted">보험 청구액</span>
              <span style={{ fontWeight: 600 }}>₩16,704,010</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid #f0f0f0' }}>
              <span className="muted">비급여 진료비</span>
              <span style={{ fontWeight: 600 }}>₩35,831,000</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid #f0f0f0' }}>
              <span className="muted">자동차보험/산재</span>
              <span style={{ fontWeight: 600 }}>₩5,987,230</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
              <span style={{ fontWeight: 700 }}>총 합계</span>
              <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>₩66,907,990</span>
            </div>
          </div>
        </div>

        {/* Patient Status Pie Chart Mockup */}
        <div className="card">
          <h3 style={{ marginBottom: '1.2rem', fontSize: '1.1rem', fontWeight: 600 }}>환자 분포</h3>
          <div style={{ 
            height: '200px', 
            borderRadius: '50%', 
            border: '20px solid var(--primary)', 
            borderRightColor: 'var(--accent)',
            borderTopColor: 'var(--primary-light)',
            margin: '0 auto',
            width: '200px',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>Feb '26</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
              <div style={{ width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '2px' }}></div> 재진
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
              <div style={{ width: '10px', height: '10px', background: 'var(--accent)', borderRadius: '2px' }}></div> 초진
            </div>
          </div>
        </div>
      </div>

      {/* Patient Table Mockup */}
      <section style={{ marginTop: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ marginBottom: 0 }}>진료실 상황판</h2>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
             <button className="card" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>필터</button>
             <button className="grad-primary" style={{ border: 'none', color: 'white', padding: '0.5rem 1.2rem', borderRadius: '8px', cursor: 'pointer' }}>신규 접수 +</button>
          </div>
        </div>
        
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f8f9fa', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: '#666' }}>환차 구분</th>
                <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: '#666' }}>이름 (성별/연령)</th>
                <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: '#666' }}>담당의</th>
                <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: '#666' }}>진료 상태</th>
                <th style={{ padding: '1rem 1.5rem', fontSize: '0.85rem', color: '#666' }}>입실 시각</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem 1.5rem' }}><span style={{ color: 'var(--accent)', fontWeight: 700 }}>초진</span></td>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>김한의 (M/45)</td>
                <td style={{ padding: '1rem 1.5rem' }}>홍길동 원장</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ background: '#e3f2fd', color: '#1976d2', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>대기 (5분)</span>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>14:20</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '1rem 1.5rem' }}><span style={{ color: 'var(--primary)', fontWeight: 700 }}>재진</span></td>
                <td style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>이바름 (F/32)</td>
                <td style={{ padding: '1rem 1.5rem' }}>홍길동 원장</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ background: '#e8f5e9', color: '#2e7d32', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600 }}>진료중</span>
                </td>
                <td style={{ padding: '1rem 1.5rem' }}>14:45</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
