import React, { useState } from 'react';
import { X, Shield, CheckCircle, Star, Package, Clock, Truck, AlertCircle, ChevronRight, Award, Camera } from 'lucide-react';

const ProductDetailPage = ({ product, onBack, onMakeOffer }) => {
  const [showFullImages, setShowFullImages] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [offerPrice, setOfferPrice] = useState('');

  // 검수 항목들
  const inspectionItems = [
    { 
      category: '외관 상태', 
      items: [
        { name: '긁힘 및 찌그러짐', status: 'pass', note: '사용감 있음' },
        { name: '도색 상태', status: 'pass', note: '양호' },
        { name: '부품 완전성', status: 'pass', note: '모든 부품 확인' }
      ]
    },
    { 
      category: '작동 테스트', 
      items: [
        { name: '전원 작동', status: 'pass', note: '정상' },
        { name: '기능 테스트', status: 'pass', note: '모든 기능 정상' },
        { name: '소음 확인', status: 'pass', note: '정상 범위' }
      ]
    },
    { 
      category: '청결도', 
      items: [
        { name: '내부 청소', status: 'pass', note: '완료' },
        { name: '외부 청소', status: 'pass', note: '완료' },
        { name: '소독 처리', status: 'pass', note: '완료' }
      ]
    },
    { 
      category: '안전 점검', 
      items: [
        { name: '전기 안전', status: 'pass', note: '정상' },
        { name: '구조적 안전', status: 'pass', note: '이상 없음' },
        { name: '위생 상태', status: 'pass', note: '양호' }
      ]
    }
  ];

  const handleOfferSubmit = () => {
    if (!offerPrice || parseInt(offerPrice) < product.minPrice) {
      alert(`최소 입찰가는 ${product.minPrice.toLocaleString()}원 입니다.`);
      return;
    }
    onMakeOffer({
      productId: product.id,
      offerPrice: parseInt(offerPrice),
      product: product
    });
    alert('가격 제안이 전송되었습니다!');
    onBack();
  };

  return (
    <div style={{ 
      position: 'fixed', 
      inset: 0, 
      backgroundColor: '#F8F9FA', 
      zIndex: 1000, 
      overflowY: 'auto',
      maxWidth: '390px',
      margin: '0 auto'
    }}>
      {/* 헤더 */}
      <div style={{ 
        position: 'sticky',
        top: 0,
        backgroundColor: 'white', 
        padding: '16px 20px', 
        borderBottom: '1px solid #E5E7EB',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        zIndex: 10
      }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <X size={24} color="#333" />
        </button>
        <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0, flex: 1 }}>검수 상세</h2>
        <div style={{
          background: 'linear-gradient(135deg, #57c1de, #3b9fc4)',
          color: 'white',
          padding: '6px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '700',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Shield size={14} />
          리픽 검수완료
        </div>
      </div>

      {/* 상품 이미지 */}
      <div style={{ position: 'relative', backgroundColor: '#F3F4F6' }}>
        <img 
          src={product.image} 
          alt={product.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          background: 'linear-gradient(135deg, #EF4444, #DC2626)',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '14px',
          fontWeight: '700',
          boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
        }}>
          {product.discount}% 할인
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        {/* 상품 정보 */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
          <div style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px', color: '#111827' }}>
            {product.name}
          </div>
          <div style={{ fontSize: '14px', color: '#6B7280', marginBottom: '16px' }}>
            {product.condition} · {product.origin}
          </div>
          
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '12px' }}>
            <div style={{ fontSize: '13px', color: '#9CA3AF', textDecoration: 'line-through' }}>
              {product.originalPrice.toLocaleString()}원
            </div>
            <div style={{ fontSize: '28px', fontWeight: '700', color: '#EF4444' }}>
              {product.discountedPrice.toLocaleString()}원
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px',
            padding: '16px',
            backgroundColor: '#F9FAFB',
            borderRadius: '12px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>검수 등급</div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#57c1de' }}>A+</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>입찰 수</div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#F59E0B' }}>{product.bidCount}건</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '4px' }}>남은 시간</div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#10B981' }}>{product.timeLeft}</div>
            </div>
          </div>
        </div>

        {/* 검수 인증서 */}
        <div style={{ 
          background: 'linear-gradient(135deg, #57c1de 0%, #3b9fc4 100%)',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '16px',
          color: 'white'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Award size={28} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>
                리픽 검수 인증서
              </div>
              <div style={{ fontSize: '13px', opacity: 0.9 }}>
                검수일: {new Date().toLocaleDateString('ko-KR')}
              </div>
            </div>
          </div>
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.15)',
            padding: '12px',
            borderRadius: '12px',
            fontSize: '13px',
            lineHeight: '1.6'
          }}>
            본 제품은 리픽의 전문 검수팀이 엄격한 기준에 따라 검수를 완료하였으며, 
            모든 항목이 정상 작동함을 확인합니다.
          </div>
        </div>

        {/* 검수 체크리스트 */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
          <div style={{ 
            fontSize: '18px', 
            fontWeight: '700', 
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <CheckCircle size={24} color="#57c1de" />
            검수 체크리스트
          </div>

          {inspectionItems.map((category, catIdx) => (
            <div key={catIdx} style={{ marginBottom: catIdx < inspectionItems.length - 1 ? '24px' : 0 }}>
              <div style={{
                fontSize: '15px',
                fontWeight: '700',
                color: '#374151',
                marginBottom: '12px',
                paddingBottom: '8px',
                borderBottom: '2px solid #E5E7EB'
              }}>
                {category.category}
              </div>
              
              {category.items.map((item, itemIdx) => (
                <div 
                  key={itemIdx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px',
                    backgroundColor: '#F9FAFB',
                    borderRadius: '10px',
                    marginBottom: itemIdx < category.items.length - 1 ? '8px' : 0
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ 
                      fontSize: '14px', 
                      fontWeight: '600', 
                      color: '#111827',
                      marginBottom: '4px'
                    }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6B7280' }}>
                      {item.note}
                    </div>
                  </div>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: item.status === 'pass' ? '#10B981' : '#EF4444',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    flexShrink: 0
                  }}>
                    {item.status === 'pass' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* 검수 사진 */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', marginBottom: '16px' }}>
          <div style={{ 
            fontSize: '18px', 
            fontWeight: '700', 
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Camera size={24} color="#57c1de" />
            검수 사진
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div 
                key={num}
                style={{
                  aspectRatio: '1',
                  background: '#F3F4F6',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  cursor: 'pointer',
                  border: '2px solid #E5E7EB',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.borderColor = '#57c1de';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.borderColor = '#E5E7EB';
                }}
              >
                📷
              </div>
            ))}
          </div>
        </div>

        {/* 배송 정보 */}
        <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', marginBottom: '80px' }}>
          <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>
            배송 정보
          </div>
          
          {[
            { icon: <Truck size={20} />, label: '배송비', value: '무료' },
            { icon: <Clock size={20} />, label: '배송 기간', value: '1-2일' },
            { icon: <Package size={20} />, label: '배송 방법', value: '택배 배송' }
          ].map((info, idx) => (
            <div 
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 0',
                borderBottom: idx < 2 ? '1px solid #F3F4F6' : 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#6B7280' }}>
                {info.icon}
                <span style={{ fontSize: '14px' }}>{info.label}</span>
              </div>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
                {info.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 하단 가격 제안 바 */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        maxWidth: '390px',
        margin: '0 auto',
        backgroundColor: 'white',
        padding: '16px 20px',
        borderTop: '1px solid #E5E7EB',
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        boxShadow: '0 -4px 12px rgba(0, 0, 0, 0.05)'
      }}>
        <input
          type="number"
          placeholder={`최소 ${product.minPrice.toLocaleString()}원`}
          value={offerPrice}
          onChange={(e) => setOfferPrice(e.target.value)}
          style={{
            flex: 1,
            padding: '14px',
            border: '2px solid #E5E7EB',
            borderRadius: '12px',
            fontSize: '15px',
            fontWeight: '600',
            outline: 'none'
          }}
          onFocus={(e) => e.target.style.borderColor = '#57c1de'}
          onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
        />
        <button
          onClick={handleOfferSubmit}
          style={{
            background: 'linear-gradient(135deg, #57c1de 0%, #3b9fc4 100%)',
            color: 'white',
            border: 'none',
            padding: '14px 24px',
            borderRadius: '12px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(87, 193, 222, 0.3)',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(87, 193, 222, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(87, 193, 222, 0.3)';
          }}
        >
          가격 제안
        </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;