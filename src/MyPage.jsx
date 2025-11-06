import React, { useState } from 'react';
import { User, Award, TrendingUp, Package, Settings, Bell, CreditCard, HelpCircle, LogOut, ChevronRight, CheckCircle, Clock, DollarSign, ShoppingBag, FileText, Star, Phone, Mail, MapPin, Target, Share2, Briefcase } from 'lucide-react';
import Portfolio from './Portfolio';  // ← Portfolio import 추가

export default function MyPage({ quotes = [], onBack }) {
  const [showSettings, setShowSettings] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);  // ← 포트폴리오 상태 추가
  
  // 통계 계산
  const stats = {
    totalQuotes: quotes.length,
    inProgress: quotes.filter(q => q.status === 'accepted').length,
    completed: 0,
    totalAmount: quotes.reduce((sum, q) => sum + q.price, 0)
  };

  // 창업 준비 단계
  const [startupSteps, setStartupSteps] = useState([
    { id: 1, name: '업종 선택', status: 'completed', progress: 100 },
    { id: 2, name: '주방기기 구매', status: 'in-progress', progress: 60 },
    { id: 3, name: '집기/가구 구매', status: 'in-progress', progress: 40 },
    { id: 4, name: '식자재 계약', status: 'pending', progress: 0 },
    { id: 5, name: '인테리어 완료', status: 'pending', progress: 0 },
    { id: 6, name: '오픈 준비', status: 'pending', progress: 0 }
  ]);

  const overallProgress = Math.round(
    startupSteps.reduce((sum, step) => sum + step.progress, 0) / startupSteps.length
  );

  // 프로필 정보
  const [profile, setProfile] = useState({
    name: '김창업',
    email: 'startup@example.com',
    phone: '010-1234-5678',
    businessType: '한식당',
    storeSize: '10평',
    location: '서울시 강남구',
    openDate: '2025-12-01',
    budget: '2000만원'
  });

  // 예산 계산 (포트폴리오용)
  const budget = 25000000; // 2500만원
  const totalSpent = quotes.filter(q => q.status === 'accepted').reduce((sum, q) => sum + q.price, 0);
  const budgetProgress = (totalSpent / budget) * 100;

  const formatPrice = (price) => {
    return Math.round(price / 10000) + '만원';
  };

  // ============ 포트폴리오 화면 ============
  if (showPortfolio) {
    return <Portfolio quotes={quotes} onBack={() => setShowPortfolio(false)} />;
  }

  // ============ 설정 화면 ============
  if (showSettings) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#F8F9FA', paddingBottom: '80px' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', backgroundColor: 'white', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={() => setShowSettings(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronRight size={24} color="#333" style={{ transform: 'rotate(180deg)' }} />
          </button>
          <h2 style={{ fontSize: '20px', fontWeight: '700', margin: 0 }}>설정</h2>
        </div>

        <div style={{ padding: '20px' }}>
          {/* 알림 설정 */}
          <div style={{ backgroundColor: 'white', borderRadius: '12px', marginBottom: '16px', overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #F3F4F6' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>알림 설정</div>
              <div style={{ fontSize: '13px', color: '#6B7280' }}>견적 도착 시 알림을 받습니다</div>
            </div>
            {[
              { label: '푸시 알림', enabled: true },
              { label: '이메일 알림', enabled: true },
              { label: '문자 알림', enabled: false }
            ].map((item, idx) => (
              <div key={idx} style={{ padding: '16px 20px', borderBottom: idx < 2 ? '1px solid #F3F4F6' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '15px' }}>{item.label}</span>
                <div style={{ width: '48px', height: '26px', backgroundColor: item.enabled ? '#4A90E2' : '#E5E7EB', borderRadius: '13px', position: 'relative', cursor: 'pointer' }}>
                  <div style={{ width: '22px', height: '22px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', left: item.enabled ? '24px' : '2px', transition: 'left 0.3s' }} />
                </div>
              </div>
            ))}
          </div>

          {/* 결제 정보 */}
          <div style={{ backgroundColor: 'white', borderRadius: '12px', marginBottom: '16px' }}>
            <button style={{ width: '100%', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CreditCard size={20} color="#6B7280" />
                <div>
                  <div style={{ fontSize: '15px', fontWeight: '600' }}>결제 수단 관리</div>
                  <div style={{ fontSize: '13px', color: '#9CA3AF', marginTop: '2px' }}>카드 1개 등록됨</div>
                </div>
              </div>
              <ChevronRight size={20} color="#9CA3AF" />
            </button>
          </div>

          {/* 고객센터 */}
          <div style={{ backgroundColor: 'white', borderRadius: '12px', marginBottom: '16px', overflow: 'hidden' }}>
            {[
              { icon: HelpCircle, label: '도움말', color: '#6B7280' },
              { icon: FileText, label: '이용약관', color: '#6B7280' },
              { icon: FileText, label: '개인정보처리방침', color: '#6B7280' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <button key={idx} style={{ width: '100%', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'none', border: 'none', borderBottom: idx < 2 ? '1px solid #F3F4F6' : 'none', cursor: 'pointer', textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Icon size={20} color={item.color} />
                    <span style={{ fontSize: '15px' }}>{item.label}</span>
                  </div>
                  <ChevronRight size={20} color="#9CA3AF" />
                </button>
              );
            })}
          </div>

          {/* 로그아웃 */}
          <button style={{ width: '100%', backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', fontSize: '15px', fontWeight: '600', color: '#EF4444' }}>
            <LogOut size={20} />
            로그아웃
          </button>

          {/* 앱 정보 */}
          <div style={{ textAlign: 'center', padding: '24px 0', color: '#9CA3AF', fontSize: '13px' }}>
            <div>RE:PICK BIZ v1.0.0</div>
            <div style={{ marginTop: '4px' }}>© 2025 RE:PICK. All rights reserved.</div>
          </div>
        </div>
      </div>
    );
  }

  // ============ 프로필 수정 화면 ============
  if (showProfile) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#F8F9FA', paddingBottom: '80px' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', backgroundColor: 'white', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button onClick={() => setShowProfile(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <ChevronRight size={24} color="#333" style={{ transform: 'rotate(180deg)' }} />
          </button>
          <h2 style={{ fontSize: '20px', fontWeight: '700', margin: 0 }}>프로필 수정</h2>
        </div>

        <div style={{ padding: '20px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px' }}>
            {[
              { label: '이름', value: profile.name, key: 'name', icon: User },
              { label: '이메일', value: profile.email, key: 'email', icon: Mail },
              { label: '연락처', value: profile.phone, key: 'phone', icon: Phone },
              { label: '업종', value: profile.businessType, key: 'businessType', icon: ShoppingBag },
              { label: '점포 규모', value: profile.storeSize, key: 'storeSize', icon: TrendingUp },
              { label: '위치', value: profile.location, key: 'location', icon: MapPin },
              { label: '오픈 예정일', value: profile.openDate, key: 'openDate', icon: Clock },
              { label: '예산', value: profile.budget, key: 'budget', icon: DollarSign }
            ].map((field, idx) => {
              const Icon = field.icon;
              return (
                <div key={idx} style={{ marginBottom: idx < 7 ? '20px' : 0 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                    <Icon size={16} color="#6B7280" />
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
                    style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px' }}
                  />
                </div>
              );
            })}
          </div>

          <button
            onClick={() => {
              setShowProfile(false);
              alert('프로필이 저장되었습니다!');
            }}
            style={{ width: '100%', backgroundColor: '#4A90E2', color: 'white', border: 'none', borderRadius: '12px', padding: '16px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', marginTop: '20px' }}
          >
            저장하기
          </button>
        </div>
      </div>
    );
  }

  // ============ 메인 마이페이지 ============
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8F9FA', paddingBottom: '80px' }}>
      {/* 헤더 */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', margin: 0 }}>마이페이지</h2>
        <button onClick={() => setShowSettings(true)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <Settings size={24} color="#333" />
        </button>
      </div>

      <div style={{ padding: '20px' }}>
        {/* 프로필 카드 */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', marginBottom: '16px', border: '1px solid #E5E7EB' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <div style={{ width: '64px', height: '64px', backgroundColor: '#DBEAFE', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={32} color="#4A90E2" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '20px', fontWeight: '700', marginBottom: '4px' }}>{profile.name}</div>
              <div style={{ fontSize: '14px', color: '#6B7280', marginBottom: '4px' }}>{profile.businessType} 준비 중</div>
              <div style={{ fontSize: '13px', color: '#9CA3AF' }}>{profile.email}</div>
            </div>
          </div>
          <button
            onClick={() => setShowProfile(true)}
            style={{ width: '100%', backgroundColor: '#F3F4F6', color: '#374151', border: 'none', borderRadius: '10px', padding: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            프로필 수정
            <ChevronRight size={16} />
          </button>
        </div>

        {/* 창업 준비 진행률 */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', marginBottom: '16px', border: '1px solid #E5E7EB' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div style={{ fontSize: '16px', fontWeight: '700' }}>창업 준비 진행률</div>
            <div style={{ fontSize: '20px', fontWeight: '700', color: '#4A90E2' }}>{overallProgress}%</div>
          </div>
          
          {/* 진행률 바 */}
          <div style={{ width: '100%', height: '8px', backgroundColor: '#E5E7EB', borderRadius: '4px', marginBottom: '20px', overflow: 'hidden' }}>
            <div style={{ width: `${overallProgress}%`, height: '100%', backgroundColor: '#4A90E2', borderRadius: '4px', transition: 'width 0.3s' }} />
          </div>

          {/* 단계별 체크리스트 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {startupSteps.map(step => (
              <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: step.status === 'completed' ? '#3B82F6' : step.status === 'in-progress' ? '#4A90E2' : '#E5E7EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {step.status === 'completed' ? (
                    <CheckCircle size={14} color="white" />
                  ) : step.status === 'in-progress' ? (
                    <Clock size={14} color="white" />
                  ) : (
                    <div style={{ width: '8px', height: '8px', backgroundColor: '#9CA3AF', borderRadius: '50%' }} />
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: step.status === 'pending' ? '#9CA3AF' : '#374151' }}>
                    {step.name}
                  </div>
                  {step.status === 'in-progress' && (
                    <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>{step.progress}% 진행 중</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '16px' }}>
          <button
            onClick={() => setShowPortfolio(true)}
            style={{ 
              width: '100%',
              background: 'linear-gradient(135deg, #57c1de 0%, #3b9fc4 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '16px',
              padding: '20px',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 10px 25px rgba(87, 193, 222, 0.35)',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(87, 193, 222, 0.45)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(87, 193, 222, 0.35)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                backgroundColor: 'rgba(255,255,255,0.2)', 
                borderRadius: '10px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                <Briefcase size={22} />
              </div>
              <span>내 창업 포트폴리오 보기</span>
            </div>
            <ChevronRight size={24} />
          </button>
        </div>

        {/* 통계 */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', marginBottom: '16px', border: '1px solid #E5E7EB' }}>
          <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>거래 통계</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {[
              { label: '받은 견적', value: stats.totalQuotes, icon: Package, color: '#4A90E2' },
              { label: '진행 중', value: stats.inProgress, icon: TrendingUp, color: '#60A5FA' },
              { label: '완료', value: stats.completed, icon: CheckCircle, color: '#6366F1' },
              { label: '총 금액', value: formatPrice(stats.totalAmount), icon: DollarSign, color: '#F59E0B', isPrice: true }
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} style={{ backgroundColor: '#F9FAFB', borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                  <div style={{ width: '40px', height: '40px', backgroundColor: `${stat.color}15`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                    <Icon size={20} color={stat.color} />
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: '700', color: stat.color, marginBottom: '4px' }}>
                    {stat.isPrice ? stat.value : stat.value}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6B7280' }}>{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        


        {/* 최근 거래 */}
        {quotes.length > 0 && (
          <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', marginBottom: '16px', border: '1px solid #E5E7EB' }}>
            <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>최근 거래</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {quotes.slice(0, 3).map(quote => (
                <div key={quote.id} style={{ padding: '16px', backgroundColor: '#F9FAFB', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{quote.supplier}</div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>{quote.category}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '16px', fontWeight: '700', color: '#4A90E2', marginBottom: '4px' }}>{quote.priceText}</div>
                    <div style={{ fontSize: '11px', color: quote.status === 'accepted' ? '#60A5FA' : '#6B7280', fontWeight: '600' }}>
                      {quote.status === 'accepted' ? '진행중' : '대기중'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 저장한 공급사 */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', marginBottom: '16px', border: '1px solid #E5E7EB' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div style={{ fontSize: '16px', fontWeight: '700' }}>저장한 공급사</div>
            <div style={{ fontSize: '13px', color: '#6B7280' }}>0개</div>
          </div>
          <div style={{ textAlign: 'center', padding: '20px', color: '#9CA3AF', fontSize: '14px' }}>
            아직 저장한 공급사가 없습니다
          </div>
        </div>

        {/* 추천 */}
        <div style={{ backgroundColor: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)', borderRadius: '16px', padding: '24px', color: 'white', border: '1px solid #E5E7EB', background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <Award size={24} color="white" />
            <div style={{ fontSize: '18px', fontWeight: '700' }}>친구 초대하고 혜택 받기</div>
          </div>
          <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '16px' }}>
            친구가 가입하면 둘 다 5만원 할인 쿠폰!
          </div>
          <button style={{ width: '100%', backgroundColor: 'white', color: '#4A90E2', border: 'none', borderRadius: '10px', padding: '12px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>
            초대 링크 공유하기
          </button>
        </div>
      </div>
    </div>
  );
}