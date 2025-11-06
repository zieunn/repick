import React, { useState, useEffect } from 'react';
import { ArrowLeft, Shield, CheckCircle, Star, Package, Zap, Award, Lock, MessageCircle, Bell, Settings as SettingsIcon } from 'lucide-react';

const Portfolio = ({ quotes, onBack }) => {
  const [metricValues, setMetricValues] = useState({ rating: 0, completion: 0, delivery: 0 });

  // 카운터 애니메이션
  useEffect(() => {
    const animateValue = (key, start, end, duration, isFloat = false) => {
      const startTime = Date.now();
      const timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = progress * (end - start) + start;
        
        setMetricValues(prev => ({
          ...prev,
          [key]: isFloat ? value.toFixed(1) : Math.floor(value)
        }));

        if (progress >= 1) clearInterval(timer);
      }, 16);
    };

    animateValue('rating', 0, 4.8, 2000, true);
    animateValue('completion', 0, 98, 2000);
    animateValue('delivery', 0, 1.2, 2000, true);
  }, []);

  // 카드 클릭 애니메이션
  const handleCardClick = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
      card.style.transform = '';
    }, 200);
  };

  // 버튼 리플 효과
  const handleButtonClick = (e) => {
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }

    const button = e.currentTarget;
    const ripple = document.createElement('div');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      background: rgba(255,255,255,0.5);
      border-radius: 50%;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      pointer-events: none;
      animation: ripple 0.6s ease-out;
    `;

    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  // 플로팅 버튼 클릭
  const handleFloatClick = (e) => {
    const btn = e.currentTarget;
    btn.style.transform = 'scale(1.2) rotate(360deg)';
    setTimeout(() => {
      btn.style.transform = '';
    }, 300);
  };

  return (
    <>
      <style>
        {`
          @keyframes slideDown {
            from {
              transform: translateY(-100px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }

          @keyframes shimmer {
            100% { left: 100%; }
          }

          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(0.8); }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

          @keyframes ripple {
            to {
              transform: scale(20);
              opacity: 0;
            }
          }

          .phone-frame-portfolio::-webkit-scrollbar {
            width: 0;
            display: none;
          }
        `}
      </style>

      {/* Phone Frame */}
      <div 
        className="phone-frame-portfolio"
        style={{ 
          position: 'fixed',
          inset: 0,
          backgroundColor: '#f8f9fa',
          zIndex: 1000,
          maxWidth: '390px',
          margin: '0 auto',
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: '15px 12px'
        }}
      >
        {/* Dynamic Island 헤더 */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9), rgba(30, 30, 30, 0.95))',
          borderRadius: '35px',
          padding: '12px 20px',
          marginBottom: '15px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
          animation: 'slideDown 0.6s ease-out',
          position: 'relative',
          overflow: 'hidden',
          minHeight: '45px'
        }}>
          {/* Shimmer 효과 */}
          <div style={{
            content: '',
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
            animation: 'shimmer 3s infinite'
          }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', position: 'relative', zIndex: 1 }}>
            <button 
              onClick={onBack}
              style={{
                width: '30px',
                height: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                color: 'white',
                cursor: 'pointer',
                border: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <ArrowLeft size={18} />
            </button>
            <div style={{ color: 'white', fontSize: '18px', fontWeight: '600' }}>내 포트폴리오</div>
          </div>

          <div style={{ display: 'flex', gap: '8px', position: 'relative', zIndex: 1 }}>
            <div style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: '#57c1de',
              animation: 'pulse 2s infinite',
              animationDelay: '0s'
            }} />
            <div style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: '#3b9fc4',
              animation: 'pulse 2s infinite',
              animationDelay: '0.3s'
            }} />
            <div style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: '#71d4e8',
              animation: 'pulse 2s infinite',
              animationDelay: '0.6s'
            }} />
          </div>
        </div>

        {/* 신뢰 배너 */}
        <div style={{
          background: 'linear-gradient(135deg, #57c1de 0%, #3b9fc4 100%)',
          borderRadius: '20px',
          padding: '20px',
          marginBottom: '15px',
          color: 'white',
          boxShadow: '0 10px 30px rgba(87, 193, 222, 0.3)',
          animation: 'fadeIn 0.8s ease-out'
        }}>
          <div style={{
            fontSize: '16px',
            fontWeight: '700',
            marginBottom: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Shield size={20} />
            <span>리픽이 직접 확인한 상품만 거래됩니다</span>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '10px',
            marginTop: '12px'
          }}>
            {[
              '✓ 전문가 검수',
              '✓ 품질 보증',
              '✓ 에스크로 결제',
              '✓ 거래 투명화'
            ].map((feature, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                background: 'rgba(255, 255, 255, 0.15)',
                padding: '8px 10px',
                borderRadius: '10px',
                backdropFilter: 'blur(10px)'
              }}>
                {feature}
              </div>
            ))}
          </div>
        </div>

        {/* Content Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '28px',
          padding: '20px',
          marginBottom: '15px',
          boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
          animation: 'fadeIn 0.8s ease-out',
          transition: 'transform 0.3s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          {/* 기본 정보 */}
          <div style={{ display: 'grid', gap: '12px', marginBottom: '20px' }}>
            {[
              { label: '업종', value: '음식점' },
              { label: '상세 업종', value: '김치찌개' },
              { label: '매장 유형', value: '소형 매장' },
              { label: '예산', value: '2500만원 ~ 3000만원' }
            ].map((info, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '13px 15px',
                  background: 'linear-gradient(135deg, rgba(87, 193, 222, 0.08), rgba(87, 193, 222, 0.12))',
                  borderRadius: '14px',
                  transition: 'all 0.3s ease',
                  border: '1px solid rgba(87, 193, 222, 0.2)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(87, 193, 222, 0.12), rgba(87, 193, 222, 0.18))';
                  e.currentTarget.style.transform = 'translateX(5px)';
                  e.currentTarget.style.boxShadow = '-5px 0 15px rgba(87, 193, 222, 0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(87, 193, 222, 0.08), rgba(87, 193, 222, 0.12))';
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  color: '#6b7280',
                  fontSize: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#57c1de'
                  }} />
                  {info.label}
                </div>
                <div style={{ color: '#1f2937', fontWeight: '600', fontSize: '15px' }}>
                  {info.value}
                </div>
              </div>
            ))}
          </div>

          {/* 신뢰 지표 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            marginBottom: '20px'
          }}>
            {[
              { icon: '⭐', value: metricValues.rating, label: '평균 평점', suffix: '' },
              { icon: '📦', value: metricValues.completion, label: '거래 완료율', suffix: '%' },
              { icon: '⚡', value: metricValues.delivery, label: '평균 배송', suffix: '일' }
            ].map((metric, idx) => (
              <div
                key={idx}
                style={{
                  background: 'linear-gradient(135deg, rgba(87, 193, 222, 0.08), rgba(87, 193, 222, 0.12))',
                  borderRadius: '15px',
                  padding: '12px',
                  textAlign: 'center',
                  border: '1px solid rgba(87, 193, 222, 0.2)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(87, 193, 222, 0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ fontSize: '20px', marginBottom: '6px' }}>{metric.icon}</div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: '#57c1de', marginBottom: '2px' }}>
                  {metric.value}{metric.suffix}
                </div>
                <div style={{ fontSize: '10px', color: '#6b7280' }}>{metric.label}</div>
              </div>
            ))}
          </div>

          {/* 식자재 납품 섹션 헤더 */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '15px',
            padding: '12px 15px',
            background: 'linear-gradient(135deg, rgba(87, 193, 222, 0.1), rgba(87, 193, 222, 0.15))',
            borderRadius: '18px',
            borderLeft: '4px solid #57c1de'
          }}>
            <div style={{
              width: '38px',
              height: '38px',
              background: '#57c1de',
              borderRadius: '11px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '19px',
              boxShadow: '0 5px 15px rgba(87, 193, 222, 0.35)'
            }}>
              🥬
            </div>
            <div style={{ fontSize: '17px', fontWeight: '700', color: '#1f2937', flex: 1 }}>
              식자재 납품
            </div>
            <div style={{
              background: '#57c1de',
              color: 'white',
              padding: '4px 10px',
              borderRadius: '12px',
              fontSize: '11px',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <CheckCircle size={12} />
              <span>검증완료</span>
            </div>
          </div>

          {/* 업체 신뢰도 */}
          <div style={{
            background: '#ffffff',
            borderRadius: '15px',
            padding: '15px',
            marginBottom: '20px',
            border: '1px solid rgba(87, 193, 222, 0.2)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px'
            }}>
              <div style={{ fontSize: '14px', fontWeight: '700', color: '#1f2937' }}>
                신선식품 공급센터
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                background: 'linear-gradient(135deg, #57c1de, #3b9fc4)',
                color: 'white',
                padding: '4px 10px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: '700'
              }}>
                <Star size={12} fill="white" />
                <span>4.9</span>
              </div>
            </div>
            <div style={{
              display: 'flex',
              gap: '10px',
              fontSize: '11px',
              color: '#6b7280'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span>📊</span>
                <span>거래 1,234건</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span>⚡</span>
                <span>당일배송</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span>🎖️</span>
                <span>리픽 인증</span>
              </div>
            </div>
          </div>

          {/* 식자재 카드 그리드 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
            marginBottom: '20px'
          }}>
            {[
              { emoji: '🌶️', name: '고추가루', desc: '전문가 검수완료', badge: '리픽 검수 A+', bg: '#f0fdf4' },
              { emoji: '🥬', name: '배추', desc: '당일 배송', badge: '오늘 수확', bg: '#ecfdf5' },
              { emoji: '🧄', name: '마늘', desc: '국산 100%', badge: '인증업체', bg: '#fef3c7' },
              { emoji: '🥩', name: '돼지고기', desc: '1등급 한우', badge: '품질보증', bg: '#fef2f2' }
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={handleCardClick}
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05) rotate(-2deg)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(87, 193, 222, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
                }}
              >
                {/* 배경 오버레이 */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(135deg, rgba(87, 193, 222, 0.7), rgba(87, 193, 222, 0.85))',
                  zIndex: 1,
                  transition: 'opacity 0.3s ease'
                }} />

                {/* 배지 */}
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'rgba(255, 255, 255, 0.95)',
                  color: '#57c1de',
                  padding: '5px 12px',
                  borderRadius: '20px',
                  fontSize: '11px',
                  fontWeight: '700',
                  zIndex: 3,
                  boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)'
                }}>
                  {item.badge}
                </div>

                {/* 이미지 영역 */}
                <div style={{
                  width: '100%',
                  height: '130px',
                  background: item.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '48px'
                }}>
                  {item.emoji}
                </div>

                {/* 오버레이 텍스트 */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '12px',
                  zIndex: 2,
                  background: 'linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent)'
                }}>
                  <div style={{
                    color: 'white',
                    fontWeight: '700',
                    fontSize: '15px',
                    marginBottom: '4px',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'
                  }}>
                    {item.name}
                  </div>
                  <div style={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    ✓ {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 에스크로 안내 */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.15))',
            padding: '12px 15px',
            borderRadius: '15px',
            marginBottom: '15px',
            border: '1px solid rgba(16, 185, 129, 0.3)'
          }}>
            <div style={{
              width: '35px',
              height: '35px',
              background: '#10b981',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '18px'
            }}>
              <Lock size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#10b981', marginBottom: '2px' }}>
                안전한 에스크로 결제
              </div>
              <div style={{ fontSize: '11px', color: '#6b7280' }}>
                돈은 안전하게, 거래는 투명하게
              </div>
            </div>
          </div>

          {/* 액션 버튼들 */}
          <div style={{ display: 'grid', gap: '12px' }}>
            {[

              { icon: '🛠️', label: '서비스', color: '#57c1de', isService: true },

            ].map((btn, idx) => (
              <button
                key={idx}
                onClick={handleButtonClick}
                style={{
                  background: btn.isService 
                    ? 'rgba(87, 193, 222, 0.08)' 
                    : (idx === 2 ? 'linear-gradient(135deg, #3b9fc4 0%, #2d8bb0 100%)' : btn.color),
                  backdropFilter: btn.isService ? 'blur(10px)' : 'none',
                  border: btn.isService ? '1.5px solid #57c1de' : 'none',
                  color: btn.isService ? '#57c1de' : 'white',
                  padding: '18px',
                  borderRadius: '18px',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s ease',
                  boxShadow: btn.isService 
                    ? '0 5px 15px rgba(87, 193, 222, 0.15)' 
                    : (idx === 2 ? '0 10px 25px rgba(59, 159, 196, 0.35)' : '0 10px 25px rgba(87, 193, 222, 0.35)'),
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = btn.isService 
                    ? '0 10px 25px rgba(87, 193, 222, 0.25)' 
                    : (idx === 2 ? '0 15px 35px rgba(59, 159, 196, 0.45)' : '0 15px 35px rgba(87, 193, 222, 0.45)');
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = btn.isService 
                    ? '0 5px 15px rgba(87, 193, 222, 0.15)' 
                    : (idx === 2 ? '0 10px 25px rgba(59, 159, 196, 0.35)' : '0 10px 25px rgba(87, 193, 222, 0.35)');
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 1 }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    background: btn.isService ? 'none' : 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '9px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px'
                  }}>
                    {btn.icon}
                  </div>
                  <span>{btn.label}</span>
                </div>
                <div style={{ fontSize: '20px', transition: 'transform 0.3s ease' }}>
                  →
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 진행 상태 표시 */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          margin: '15px 0',
          paddingBottom: '10px'
        }}>
          {[true, false, false].map((active, idx) => (
            <div
              key={idx}
              style={{
                width: active ? '30px' : '8px',
                height: '8px',
                borderRadius: active ? '4px' : '50%',
                background: active ? '#57c1de' : 'rgba(87, 193, 222, 0.2)',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>

      {/* 플로팅 메뉴 */}
      <div style={{
        position: 'fixed',
        bottom: '25px',
        right: '25px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        zIndex: 1001
      }}>
        {[
          { icon: MessageCircle, label: '채팅' },
          { icon: Bell, label: '알림' },
          { icon: SettingsIcon, label: '설정' }
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              onClick={handleFloatClick}
              title={item.label}
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: '#57c1de',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '22px',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(87, 193, 222, 0.4)',
                transition: 'all 0.3s ease',
                animation: 'float 3s ease-in-out infinite',
                animationDelay: `${idx * 0.2}s`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(87, 193, 222, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(87, 193, 222, 0.4)';
              }}
            >
              <Icon size={24} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Portfolio;