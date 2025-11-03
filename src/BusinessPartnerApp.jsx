import React, { useState, useEffect, useRef } from 'react';
import { Store, Package, Wrench, Utensils, Palette, TrendingUp, CheckCircle, X, ChevronRight, User, Home, Menu, Bell, Search, Calendar, MessageCircle, Send, Star, Download, FileText, ShoppingCart, DollarSign, Award, Zap, AlertCircle, Filter, Building, Coffee, Beef, Lamp, Check } from 'lucide-react';
import MyPage from './MyPage';

export default function RepickBizApp() {
  // ===== 상태 관리 =====
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showQuoteDetail, setShowQuoteDetail] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [businessType, setBusinessType] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [quotes, setQuotes] = useState([]);
  const [compareMode, setCompareMode] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  
  // 검색 관련 상태
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef(null);
  
  // 역경매 요청 폼
  const [requestForm, setRequestForm] = useState({
    businessType: '',
    storeSize: '',
    budget: '',
    location: '',
    openDate: '',
    items: [],
    details: '',
    isNewBusiness: true
  });

  // ===== 창업 업종 데이터 =====
  const BUSINESS_TYPES = [
    { id: 'korean', name: '한식당', icon: Utensils, color: '#FF6B6B', examples: '김치찌개, 불고기, 정식' },
    { id: 'cafe', name: '카페', icon: Coffee, color: '#8B4513', examples: '커피, 디저트' },
    { id: 'chicken', name: '치킨', icon: Beef, color: '#FF8C00', examples: '프라이드, 양념' },
    { id: 'franchise', name: '프랜차이즈', icon: Store, color: '#4A90E2', examples: '가맹점' },
    { id: 'bakery', name: '베이커리', icon: Package, color: '#FFA500', examples: '빵, 케이크' },
    { id: 'restaurant', name: '일반음식점', icon: Building, color: '#6366F1', examples: '분식, 중식' }
  ];

  // ===== 카테고리 데이터 (창업 필수 품목) =====
  const CATEGORIES = [
    {
      id: 'equipment',
      name: '주방기기',
      icon: Wrench,
      color: '#EF4444',
      items: ['냉장고', '가스레인지', '후드', '작업대', '싱크대', '제빙기'],
      avgPrice: '300만원~'
    },
    {
      id: 'furniture',
      name: '집기/가구',
      icon: Package,
      color: '#8B5CF6',
      items: ['테이블', '의자', '수납장', '진열대', '카운터'],
      avgPrice: '200만원~',
      hasUsed: true
    },
    {
      id: 'ingredients',
      name: '식자재납품',
      icon: ShoppingCart,
      color: '#14B8A6',
      items: ['채소', '육류', '해산물', '양념', '쌀', '냉동식품'],
      avgPrice: '월 150만원~',
      isRecurring: true
    },
    {
      id: 'interior',
      name: '인테리어',
      icon: Palette,
      color: '#F59E0B',
      items: ['바닥공사', '천장', '벽지', '조명', '간판'],
      avgPrice: '500만원~'
    },
    {
      id: 'pos',
      name: 'POS/결제',
      icon: DollarSign,
      color: '#06B6D4',
      items: ['포스기', '카드단말기', '키오스크', '주문시스템'],
      avgPrice: '월 5만원~',
      isRecurring: true
    },
    {
      id: 'signage',
      name: '간판/광고',
      icon: Lamp,
      color: '#EC4899',
      items: ['외부간판', '메뉴판', '현수막', '전단지'],
      avgPrice: '100만원~'
    }
  ];

  // ===== 더미 견적 데이터 =====
  const DEMO_QUOTES = [
    {
      id: 2025110301,
      category: '주방기기',
      items: '냉장고(업소용 600L), 가스레인지(5구)',
      supplier: '주방나라',
      price: 3200000,
      priceText: '320만원',
      deliveryDays: 7,
      rating: 4.8,
      reviews: 156,
      description: '10년 경력 주방기기 전문',
      features: ['무료설치', '1년 A/S', '중고교환 가능'],
      condition: 'new',
      isWithinBudget: true,
      validUntil: '2025-11-10',
      status: 'received',
      messages: [],
      reviewList: [
        {
          id: 1,
          author: '김*준',
          rating: 5,
          date: '2025-10-28',
          content: '친절하고 꼼꼼하게 설치해주셨어요. 제품 상태도 완벽하고 A/S 설명도 자세히 해주셔서 만족합니다!',
          helpful: 24,
          businessType: '한식당'
        },
        {
          id: 2,
          author: '이*영',
          rating: 5,
          date: '2025-10-25',
          content: '가격 대비 정말 좋아요. 10년 경력이라고 하시더니 정말 전문가시네요. 배송도 빠르고 설치도 깔끔합니다.',
          helpful: 18,
          businessType: '카페'
        },
        {
          id: 3,
          author: '박*수',
          rating: 5,
          date: '2025-10-20',
          content: '냉장고 온도 세팅까지 다 해주시고, 사용법도 알려주셔서 감사했습니다. 추천합니다!',
          helpful: 15,
          businessType: '분식집'
        },
        {
          id: 4,
          author: '최*미',
          rating: 4,
          date: '2025-10-15',
          content: '좋은데 배송이 하루 늦어졌어요. 그래도 제품은 만족스럽습니다.',
          helpful: 8,
          businessType: '치킨집'
        }
      ]
    },
    {
      id: 2025110302,
      category: '주방기기',
      items: '냉장고(업소용 600L), 가스레인지(5구)',
      supplier: '프로주방',
      price: 2800000,
      priceText: '280만원',
      deliveryDays: 5,
      rating: 4.9,
      reviews: 203,
      description: '최저가 보장, 빠른 배송',
      features: ['당일견적', '설치포함', 'AS 2년'],
      condition: 'new',
      isWithinBudget: true,
      validUntil: '2025-11-08',
      status: 'received',
      messages: [],
      reviewList: [
        {
          id: 1,
          author: '정*호',
          rating: 5,
          date: '2025-10-30',
          content: '최저가 보장이라고 해서 반신반의했는데 진짜네요! 다른 곳보다 50만원 저렴했어요. 품질도 좋습니다.',
          helpful: 32,
          businessType: '한식당'
        },
        {
          id: 2,
          author: '강*희',
          rating: 5,
          date: '2025-10-26',
          content: '배송 정말 빨라요! 주문하고 3일만에 설치까지 완료됐습니다. 급하신 분들께 추천!',
          helpful: 28,
          businessType: '카페'
        },
        {
          id: 3,
          author: '윤*철',
          rating: 5,
          date: '2025-10-22',
          content: 'AS 2년이라는 게 정말 마음에 들어요. 장기적으로 봤을 때 가성비 최고입니다.',
          helpful: 19,
          businessType: '일식집'
        },
        {
          id: 4,
          author: '송*아',
          rating: 5,
          date: '2025-10-18',
          content: '전화 상담도 친절하고 현장 기사님도 전문적이에요. 재구매 의사 100%!',
          helpful: 22,
          businessType: '베이커리'
        },
        {
          id: 5,
          author: '한*민',
          rating: 4,
          date: '2025-10-12',
          content: '가격은 좋은데 설치 시간이 좀 걸렸어요. 그래도 만족합니다.',
          helpful: 11,
          businessType: '분식집'
        }
      ]
    },
    {
      id: 2025110303,
      category: '집기/가구',
      items: '테이블 10개, 의자 40개',
      supplier: '중고마켓플러스',
      price: 1200000,
      priceText: '120만원',
      deliveryDays: 3,
      rating: 4.6,
      reviews: 89,
      description: '폐점 매입 중고 집기 전문',
      features: ['중고A급', '품질보증', '교환가능'],
      condition: 'used',
      isWithinBudget: false,
      validUntil: '2025-11-12',
      status: 'received',
      messages: [],
      reviewList: [
        {
          id: 1,
          author: '임*진',
          rating: 5,
          date: '2025-10-29',
          content: '중고라고 해서 걱정했는데 상태 정말 좋아요! A급이 진짜 A급이네요. 가격도 신품의 1/3 수준!',
          helpful: 41,
          businessType: '카페'
        },
        {
          id: 2,
          author: '조*영',
          rating: 5,
          date: '2025-10-24',
          content: '초기 비용 부담이 컸는데 중고로 구매해서 정말 많이 아꼈어요. 품질보증도 해주셔서 안심!',
          helpful: 35,
          businessType: '분식집'
        },
        {
          id: 3,
          author: '신*우',
          rating: 4,
          date: '2025-10-19',
          content: '대부분 좋은데 의자 2개는 살짝 흠집이 있었어요. 그래도 교환해주셔서 감사합니다.',
          helpful: 18,
          businessType: '한식당'
        },
        {
          id: 4,
          author: '배*희',
          rating: 5,
          date: '2025-10-14',
          content: '폐점 매입이라 디자인도 다양하고 선택의 폭이 넓어요. 창업 비용 줄이기 딱 좋습니다!',
          helpful: 27,
          businessType: '치킨집'
        }
      ]
    }
  ];

  // ===== 로컬스토리지 관리 =====
  const LS_KEY = 'repick_biz_quotes';
  
  const loadQuotes = () => {
    try {
      return JSON.parse(localStorage.getItem(LS_KEY) || '[]');
    } catch {
      return [];
    }
  };

  const saveQuotes = (data) => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(data));
    } catch {}
  };

  // ===== 초기 데이터 로드 =====
  useEffect(() => {
    const stored = loadQuotes();
    if (stored.length === 0) {
      setQuotes(DEMO_QUOTES);
      saveQuotes(DEMO_QUOTES);
    } else {
      setQuotes(stored);
    }
  }, []);

  useEffect(() => {
    if (Array.isArray(quotes)) saveQuotes(quotes);
  }, [quotes]);

  // ===== 검색 외부 클릭 감지 =====
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // ===== 검색 로직 =====
  const getSearchResults = () => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase();
    const results = [];
    
    CATEGORIES.forEach(category => {
      category.items.forEach(item => {
        if (item.toLowerCase().includes(query)) {
          results.push({
            item,
            category,
            matchType: item.toLowerCase() === query ? 'exact' : 'partial'
          });
        }
      });
      
      // 카테고리 이름도 검색
      if (category.name.toLowerCase().includes(query)) {
        results.push({
          item: category.name,
          category,
          matchType: 'category'
        });
      }
    });
    
    // 정확한 매칭 우선, 그 다음 부분 매칭
    return results.sort((a, b) => {
      if (a.matchType === 'exact' && b.matchType !== 'exact') return -1;
      if (a.matchType !== 'exact' && b.matchType === 'exact') return 1;
      return 0;
    }).slice(0, 8); // 최대 8개까지만 표시
  };

  const searchResults = getSearchResults();

  // ===== 핸들러 함수들 =====
  const handleSearchItemClick = (category) => {
    setSelectedCategory(category);
    setSearchQuery('');
    setShowSearchResults(false);
    // 업종이 선택되어 있으면 자동 입력
    if (businessType) {
      setRequestForm({ ...requestForm, businessType: businessType });
    }
  };

  const handleRequestSubmit = () => {
    const newQuotes = [
      {
        id: Date.now(),
        category: selectedCategory.name,
        items: requestForm.items.join(', '),
        supplier: '공급사A',
        price: 3500000,
        priceText: '350만원',
        deliveryDays: 7,
        rating: 4.7,
        reviews: 120,
        description: '신뢰할 수 있는 공급사',
        features: ['무료배송', 'A/S 1년', '설치포함'],
        condition: requestForm.items.some(i => i.includes('중고')) ? 'used' : 'new',
        isWithinBudget: true,
        validUntil: '2025-11-15',
        status: 'received',
        messages: [],
        reviewList: [
          {
            id: 1,
            author: '김*수',
            rating: 5,
            date: '2025-10-27',
            content: '가격도 합리적이고 서비스도 좋습니다. 다음에도 이용할게요!',
            helpful: 15,
            businessType: '한식당'
          },
          {
            id: 2,
            author: '이*정',
            rating: 4,
            date: '2025-10-23',
            content: '전반적으로 만족스러워요. 배송이 조금 늦긴 했지만 제품은 좋습니다.',
            helpful: 9,
            businessType: '카페'
          },
          {
            id: 3,
            author: '박*민',
            rating: 5,
            date: '2025-10-19',
            content: 'A/S도 빠르고 친절해요. 믿고 거래할 수 있는 업체입니다.',
            helpful: 12,
            businessType: '치킨집'
          }
        ]
      },
      {
        id: Date.now() + 1,
        category: selectedCategory.name,
        items: requestForm.items.join(', '),
        supplier: '공급사B',
        price: 3200000,
        priceText: '320만원',
        deliveryDays: 5,
        rating: 4.9,
        reviews: 180,
        description: '최저가 보장',
        features: ['당일견적', '설치포함'],
        condition: requestForm.items.some(i => i.includes('중고')) ? 'used' : 'new',
        isWithinBudget: true,
        validUntil: '2025-11-13',
        status: 'received',
        messages: [],
        reviewList: [
          {
            id: 1,
            author: '최*영',
            rating: 5,
            date: '2025-10-29',
            content: '최저가 맞네요! 타 업체보다 훨씬 저렴했습니다. 품질도 만족!',
            helpful: 23,
            businessType: '분식집'
          },
          {
            id: 2,
            author: '정*호',
            rating: 5,
            date: '2025-10-25',
            content: '당일 견적 정말 빠르고 설치도 깔끔해요. 강추합니다!',
            helpful: 18,
            businessType: '베이커리'
          },
          {
            id: 3,
            author: '강*미',
            rating: 5,
            date: '2025-10-21',
            content: '친절하고 전문적이에요. 초보 창업자에게 딱입니다.',
            helpful: 16,
            businessType: '카페'
          },
          {
            id: 4,
            author: '윤*철',
            rating: 4,
            date: '2025-10-16',
            content: '좋은데 주말 연락이 안 되는 게 아쉬워요. 그래도 추천!',
            helpful: 7,
            businessType: '한식당'
          }
        ]
      }
    ];

    setQuotes([...newQuotes, ...quotes]);
    setShowRequestModal(false);
    setShowSuccessModal(true);
    setRequestForm({
      businessType: '',
      storeSize: '',
      budget: '',
      location: '',
      openDate: '',
      items: [],
      details: '',
      isNewBusiness: true
    });
  };

  const handleAcceptQuote = () => {
    const updatedQuotes = quotes.map(q => 
      q.id === selectedQuote.id ? { ...q, status: 'accepted' } : q
    );
    setQuotes(updatedQuotes);
    setShowQuoteDetail(false);
    setShowAcceptModal(true);
  };

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    
    const newMessage = {
      id: Date.now(),
      role: 'me',
      text: messageInput,
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedQuotes = quotes.map(q => 
      q.id === selectedQuote.id 
        ? { ...q, messages: [...(q.messages || []), newMessage] }
        : q
    );
    
    setQuotes(updatedQuotes);
    setSelectedQuote({ ...selectedQuote, messages: [...(selectedQuote.messages || []), newMessage] });
    setMessageInput('');
  };

  const formatPrice = (price) => {
    return (price / 10000).toFixed(0) + '만원';
  };

  

  // ===== 렌더링 =====
  return (
    <>
      <style>
        {`
          @keyframes modalSlideUp {
            from {
              opacity: 0;
              transform: translateY(30px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          @keyframes iconPulse {
            0% {
              transform: scale(0.8);
              opacity: 0;
            }
            50% {
              transform: scale(1.1);
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
      <div style={{ maxWidth: '390px', margin: '0 auto', backgroundColor: '#F8F9FA', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      
      {/* ==================== 홈 화면 ==================== */}
      {activeTab === 'home' && !selectedCategory && (
        <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
          {/* 헤더 */}
          <div style={{ padding: '20px', backgroundColor: 'white', borderBottom: '1px solid #E5E7EB' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '28px', fontWeight: '900', color: '#000' }}>
                  RE<span style={{ color: '#4A90E2' }}>:</span>PICK
                  <span style={{ fontSize: '14px', fontWeight: '700', color: '#4A90E2', marginLeft: '8px' }}></span>
                </div>
                <div style={{ fontSize: '13px', color: '#6B7280', marginTop: '4px' }}>창업 준비, 발품 대신 클릭 한 번</div>
              </div>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative' }}>
                <Bell size={24} color="#333" />
                <div style={{ position: 'absolute', top: '-4px', right: '-4px', width: '8px', height: '8px', backgroundColor: '#EF4444', borderRadius: '50%' }}></div>
              </button>
            </div>

            {/* 검색바 */}
            <div ref={searchRef} style={{ position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', backgroundColor: '#F3F4F6', borderRadius: '12px' }}>
                <Search size={20} color="#9CA3AF" />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchResults(true);
                  }}
                  onFocus={() => setShowSearchResults(true)}
                  placeholder="필요한 품목을 검색하세요" 
                  style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontSize: '15px', color: '#000' }}
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setShowSearchResults(false);
                    }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                  >
                    <X size={16} color="#9CA3AF" />
                  </button>
                )}
              </div>

              {/* 자동완성 드롭다운 */}
              {showSearchResults && searchQuery && searchResults.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  marginTop: '8px',
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  zIndex: 100,
                  maxHeight: '320px',
                  overflowY: 'auto'
                }}>
                  {searchResults.map((result, idx) => {
                    const Icon = result.category.icon;
                    return (
                      <div
                        key={`${result.category.id}-${result.item}-${idx}`}
                        onClick={() => handleSearchItemClick(result.category)}
                        style={{
                          padding: '12px 16px',
                          cursor: 'pointer',
                          borderBottom: idx < searchResults.length - 1 ? '1px solid #F3F4F6' : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F9FAFB'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                      >
                        <div style={{
                          width: '40px',
                          height: '40px',
                          backgroundColor: `${result.category.color}15`,
                          borderRadius: '10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <Icon size={20} color={result.category.color} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827', marginBottom: '2px' }}>
                            {result.item}
                          </div>
                          <div style={{ fontSize: '13px', color: '#6B7280' }}>
                            {result.category.name} • {result.category.avgPrice}
                          </div>
                        </div>
                        <ChevronRight size={18} color="#9CA3AF" />
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 검색 결과 없음 */}
              {showSearchResults && searchQuery && searchResults.length === 0 && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  marginTop: '8px',
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                  zIndex: 100,
                  padding: '24px',
                  textAlign: 'center'
                }}>
                  <Search size={32} color="#D1D5DB" style={{ margin: '0 auto 12px' }} />
                  <div style={{ fontSize: '14px', color: '#6B7280' }}>
                    '{searchQuery}'에 대한 검색 결과가 없습니다
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 창업 준비 시작 배너 */}
          <div style={{ padding: '20px' }}>
            <div style={{ background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)', borderRadius: '16px', padding: '24px', color: 'white' }}>
              <div style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>
                창업 준비 시작하기
              </div>
              <div style={{ fontSize: '14px', marginBottom: '16px', opacity: 0.9 }}>
                업종과 예산을 입력하면<br />
                맞춤 공급사가 자동으로 견적을 제시합니다
              </div>
              <button
                onClick={() => {
                  setShowRequestModal(true);
                  // 업종이 선택되어 있으면 자동 입력
                  if (businessType) {
                    setRequestForm({ ...requestForm, businessType: businessType });
                  }
                }}
                style={{ backgroundColor: 'white', color: '#4A90E2', border: 'none', borderRadius: '10px', padding: '12px 24px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Zap size={18} />
                빠른 견적 요청
              </button>
            </div>
          </div>

          {/* 업종 선택 */}
          <div style={{ padding: '0 20px 24px' }}>
            <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: '#111827' }}>어떤 업종을 준비하시나요?</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              {BUSINESS_TYPES.map(type => {
                const Icon = type.icon;
                return (
                  <div
                    key={type.id}
                    onClick={() => setBusinessType(type.id)}
                    style={{
                      backgroundColor: 'white',
                      border: businessType === type.id ? `2px solid ${type.color}` : '1px solid #E5E7EB',
                      borderRadius: '12px',
                      padding: '16px 12px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ width: '48px', height: '48px', backgroundColor: `${type.color}15`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                      <Icon size={24} color={type.color} />
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '4px' }}>{type.name}</div>
                    <div style={{ fontSize: '11px', color: '#9CA3AF' }}>{type.examples}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 카테고리 그리드 */}
          <div style={{ padding: '0 20px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ fontSize: '18px', fontWeight: '700', color: '#111827' }}>필요한 품목</div>
              <div style={{ fontSize: '13px', color: '#6B7280' }}>평균가 기준</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              {CATEGORIES.map(category => {
                const Icon = category.icon;
                return (
                  <div
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category);
                      // 업종이 선택되어 있으면 자동 입력
                      if (businessType) {
                        setRequestForm({ ...requestForm, businessType: businessType });
                      }
                    }}
                    style={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: '12px',
                      padding: '16px',
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                  >
                    {category.hasUsed && (
                      <div style={{ position: 'absolute', top: '12px', right: '12px', backgroundColor: '#FEF3C7', color: '#92400E', padding: '4px 8px', borderRadius: '6px', fontSize: '10px', fontWeight: '700' }}>
                        중고가능
                      </div>
                    )}
                    {category.isRecurring && (
                      <div style={{ position: 'absolute', top: '12px', right: '12px', backgroundColor: '#DBEAFE', color: '#1E40AF', padding: '4px 8px', borderRadius: '6px', fontSize: '10px', fontWeight: '700' }}>
                        정기납품
                      </div>
                    )}
                    <div style={{ width: '48px', height: '48px', backgroundColor: `${category.color}15`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                      <Icon size={24} color={category.color} />
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '8px' }}>{category.name}</div>
                    <div style={{ fontSize: '12px', color: '#6B7280', marginBottom: '8px', minHeight: '36px' }}>
                      {category.items.slice(0, 3).join(', ')}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: category.color }}>{category.avgPrice}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 혜택 섹션 */}
          <div style={{ padding: '0 20px 24px' }}>
            <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: '#111827' }}>리픽 비즈만의 혜택</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { icon: CheckCircle, title: '검증된 공급사만', desc: '사업자등록·납품실적 확인' },
                { icon: TrendingUp, title: '최저가 보장', desc: '역경매로 가격 자동 비교' },
                { icon: Award, title: '안전결제 지원', desc: '납품 확인 후 정산' }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} style={{ backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', backgroundColor: '#EFF6FF', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} color="#4A90E2" />
                    </div>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '2px' }}>{item.title}</div>
                      <div style={{ fontSize: '13px', color: '#6B7280' }}>{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 나머지 코드는 동일 - 카테고리 상세, 모달 등... */}
      {/* (이하 코드는 원본과 동일하므로 생략) */}

{/* ==================== 카테고리 상세 화면 ==================== */}
      {selectedCategory && !showRequestModal && (
        <div style={{ minHeight: '100vh', backgroundColor: 'white', paddingBottom: '80px' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: 'white', position: 'sticky', top: 0, zIndex: 10 }}>
            <button onClick={() => setSelectedCategory(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={24} color="#333" />
            </button>
            <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>{selectedCategory.name}</h2>
          </div>

          <div style={{ padding: '24px 20px' }}>
            {/* 카테고리 정보 */}
            <div style={{ backgroundColor: `${selectedCategory.color}10`, borderRadius: '16px', padding: '24px', marginBottom: '24px' }}>
              {React.createElement(selectedCategory.icon, { size: 48, color: selectedCategory.color, style: { marginBottom: '16px' } })}
              <div style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>{selectedCategory.name}</div>
              <div style={{ fontSize: '14px', color: '#6B7280', marginBottom: '16px' }}>
                평균 견적: <span style={{ fontWeight: '700', color: selectedCategory.color }}>{selectedCategory.avgPrice}</span>
              </div>
              {selectedCategory.hasUsed && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#FEF3C7', color: '#92400E', padding: '6px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '600' }}>
                  <Package size={14} />
                  중고 품목 구매 가능
                </div>
              )}
              {selectedCategory.isRecurring && (
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#DBEAFE', color: '#1E40AF', padding: '6px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', marginLeft: '8px' }}>
                  <TrendingUp size={14} />
                  정기 납품 계약 가능
                </div>
              )}
            </div>

            {/* 품목 리스트 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>주요 품목</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {selectedCategory.items.map((item, idx) => (
                  <div key={idx} style={{ backgroundColor: '#F3F4F6', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: '500' }}>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* 견적 요청 버튼 */}
            <button
              onClick={() => {
                setShowRequestModal(true);
                // 업종이 선택되어 있으면 자동 입력
                if (businessType) {
                  setRequestForm({ ...requestForm, businessType: businessType });
                }
              }}
              style={{ width: '100%', backgroundColor: selectedCategory.color, color: 'white', border: 'none', borderRadius: '12px', padding: '16px', fontSize: '16px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
            >
              <Zap size={20} />
              역경매 견적 요청
            </button>

            {/* 안내 섹션 */}
            <div style={{ marginTop: '24px', backgroundColor: '#F9FAFB', borderRadius: '12px', padding: '16px' }}>
              <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px', color: '#111827' }}>역경매 프로세스</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  '1. 필요한 품목과 조건을 입력합니다',
                  '2. 등록된 공급사들이 자동으로 견적을 제시합니다',
                  '3. 가격, 납기, 평판을 비교하여 선택합니다',
                  '4. 안전결제로 거래를 진행합니다'
                ].map((text, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '20px', height: '20px', backgroundColor: selectedCategory.color, color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700' }}>
                      {idx + 1}
                    </div>
                    <div style={{ fontSize: '13px', color: '#6B7280' }}>{text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 역경매 요청 모달 ==================== */}
      {showRequestModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'white', zIndex: 1000, maxWidth: '390px', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button onClick={() => setShowRequestModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={24} color="#333" />
            </button>
            <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>역경매 견적 요청</h2>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px' }}>
            {/* 창업 정보 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>창업 정보</div>
              
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>업종</label>
                <select 
                  value={requestForm.businessType}
                  onChange={(e) => setRequestForm({ ...requestForm, businessType: e.target.value })}
                  style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px', backgroundColor: 'white' }}
                >
                  <option value="">선택하세요</option>
                  {BUSINESS_TYPES.map(type => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>점포 규모</label>
                  <input 
                    type="text"
                    value={requestForm.storeSize}
                    onChange={(e) => setRequestForm({ ...requestForm, storeSize: e.target.value })}
                    placeholder="예: 10평"
                    style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>예산</label>
                  <input 
                    type="text"
                    value={requestForm.budget}
                    onChange={(e) => setRequestForm({ ...requestForm, budget: e.target.value })}
                    placeholder="예: 2000만원"
                    style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px' }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>위치</label>
                <input 
                  type="text"
                  value={requestForm.location}
                  onChange={(e) => setRequestForm({ ...requestForm, location: e.target.value })}
                  placeholder="예: 서울시 강남구"
                  style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px' }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>오픈 예정일</label>
                <input 
                  type="date"
                  value={requestForm.openDate}
                  onChange={(e) => setRequestForm({ ...requestForm, openDate: e.target.value })}
                  style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px' }}
                />
              </div>
            </div>

            {/* 필요 품목 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>필요 품목</div>
              {selectedCategory && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
                  {selectedCategory.items.map((item, idx) => {
                    const isSelected = requestForm.items.includes(item);
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          if (isSelected) {
                            setRequestForm({ ...requestForm, items: requestForm.items.filter(i => i !== item) });
                          } else {
                            setRequestForm({ ...requestForm, items: [...requestForm.items, item] });
                          }
                        }}
                        style={{
                          backgroundColor: isSelected ? selectedCategory.color : '#F3F4F6',
                          color: isSelected ? 'white' : '#374151',
                          padding: '8px 16px',
                          borderRadius: '20px',
                          fontSize: '14px',
                          fontWeight: '600',
                          border: 'none',
                          cursor: 'pointer'
                        }}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 신품/중고 선택 */}
            {selectedCategory && selectedCategory.hasUsed && (
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>상태</div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    onClick={() => setRequestForm({ ...requestForm, isNewBusiness: true })}
                    style={{
                      flex: 1,
                      padding: '12px',
                      backgroundColor: requestForm.isNewBusiness ? '#4A90E2' : 'white',
                      color: requestForm.isNewBusiness ? 'white' : '#6B7280',
                      border: `1px solid ${requestForm.isNewBusiness ? '#4A90E2' : '#E5E7EB'}`,
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    신품만
                  </button>
                  <button
                    onClick={() => setRequestForm({ ...requestForm, isNewBusiness: false })}
                    style={{
                      flex: 1,
                      padding: '12px',
                      backgroundColor: !requestForm.isNewBusiness ? '#4A90E2' : 'white',
                      color: !requestForm.isNewBusiness ? 'white' : '#6B7280',
                      border: `1px solid ${!requestForm.isNewBusiness ? '#4A90E2' : '#E5E7EB'}`,
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    중고 포함
                  </button>
                </div>
              </div>
            )}

            {/* 상세 요청사항 */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>상세 요청사항</label>
              <textarea 
                value={requestForm.details}
                onChange={(e) => setRequestForm({ ...requestForm, details: e.target.value })}
                placeholder="예: 배송은 평일 오전에만 가능합니다"
                style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px', minHeight: '100px', resize: 'vertical' }}
              />
            </div>
          </div>

          <div style={{ padding: '16px 20px', borderTop: '1px solid #E5E7EB', backgroundColor: 'white' }}>
            <button
              onClick={handleRequestSubmit}
              disabled={!requestForm.businessType || requestForm.items.length === 0}
              style={{
                width: '100%',
                backgroundColor: (requestForm.businessType && requestForm.items.length > 0) ? '#4A90E2' : '#E5E7EB',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                padding: '16px',
                fontSize: '16px',
                fontWeight: '700',
                cursor: (requestForm.businessType && requestForm.items.length > 0) ? 'pointer' : 'not-allowed'
              }}
            >
              역경매 시작하기
            </button>
          </div>
        </div>
      )}

      {/* ==================== 성공 모달 ==================== */}
      {showSuccessModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '32px 24px', maxWidth: '320px', width: '100%', textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', backgroundColor: '#DBEAFE', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <CheckCircle size={32} color="#4A90E2" />
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>견적 요청 완료!</h3>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '24px' }}>
              공급사들이 견적을 준비 중입니다.<br />
              평균 2-3시간 내 견적이 도착합니다.
            </p>
            <button
              onClick={() => {
                setShowSuccessModal(false);
                setActiveTab('quotes');
                setSelectedCategory(null);
              }}
              style={{ width: '100%', backgroundColor: '#4A90E2', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}
            >
              내 견적 확인하기
            </button>
          </div>
        </div>
      )}

      {/* ==================== 수락 완료 모달 ==================== */}
      {showAcceptModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px', backdropFilter: 'blur(4px)' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '40px 28px', maxWidth: '340px', width: '100%', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', animation: 'modalSlideUp 0.3s ease-out' }}>
            {/* 성공 아이콘 */}
            <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', boxShadow: '0 8px 24px rgba(74, 144, 226, 0.4)', animation: 'iconPulse 0.5s ease-out' }}>
              <CheckCircle size={40} color="white" strokeWidth={3} />
            </div>

            {/* 제목 */}
            <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '12px', color: '#111827' }}>
              거래가 시작되었습니다! 🎉
            </h3>

            {/* 설명 */}
            <p style={{ fontSize: '15px', color: '#6B7280', marginBottom: '24px', lineHeight: '1.6' }}>
              <span style={{ fontWeight: '700', color: '#4A90E2' }}>{selectedQuote?.supplier}</span>에서<br />
              곧 연락을 드릴 예정입니다
            </p>

            {/* 다음 단계 안내 */}
            <div style={{ backgroundColor: '#EFF6FF', borderRadius: '12px', padding: '16px', marginBottom: '24px', border: '1px solid #BFDBFE' }}>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#1E40AF', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <MessageCircle size={16} />
                다음 단계
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#1E3A8A', textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'start', gap: '8px' }}>
                  <div style={{ width: '18px', height: '18px', backgroundColor: '#4A90E2', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', flexShrink: 0, marginTop: '1px' }}>1</div>
                  <span>공급사 담당자가 전화/문자로 연락</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'start', gap: '8px' }}>
                  <div style={{ width: '18px', height: '18px', backgroundColor: '#4A90E2', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', flexShrink: 0, marginTop: '1px' }}>2</div>
                  <span>세부 조건 협의 및 계약 진행</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'start', gap: '8px' }}>
                  <div style={{ width: '18px', height: '18px', backgroundColor: '#4A90E2', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '700', flexShrink: 0, marginTop: '1px' }}>3</div>
                  <span>안전결제로 거래 완료</span>
                </div>
              </div>
            </div>

            {/* 버튼 그룹 */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => {
                  setShowAcceptModal(false);
                  setActiveTab('quotes');
                }}
                style={{ flex: 1, backgroundColor: '#F3F4F6', color: '#374151', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}
              >
                내 견적 보기
              </button>
              <button
                onClick={() => {
                  setShowAcceptModal(false);
                }}
                style={{ flex: 1, background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)' }}
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 역경매 요청 모달 ==================== */}
{showRequestModal && (
  <div style={{ position: 'fixed', inset: 0, backgroundColor: 'white', zIndex: 1000, maxWidth: '390px', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
    <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '12px' }}>
      <button onClick={() => {
        setShowRequestModal(false);
        setRequestForm({
          businessType: '',
          storeSize: '',
          budget: '',
          location: '',
          openDate: '',
          items: [],
          details: '',
          isNewBusiness: true
        });
      }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        <X size={24} color="#333" />
      </button>
      <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>역경매 견적 요청</h2>
    </div>

    <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px' }}>
      {/* 카테고리 선택 (selectedCategory가 없을 때만 표시) */}
      {!selectedCategory && (
        <div style={{ marginBottom: '24px' }}>
          <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>품목 카테고리 선택</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {CATEGORIES.map(category => {
              const Icon = category.icon;
              return (
                <div
                  key={category.id}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    backgroundColor: 'white',
                    border: '2px solid #E5E7EB',
                    borderRadius: '12px',
                    padding: '16px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = category.color;
                    e.currentTarget.style.backgroundColor = `${category.color}05`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E5E7EB';
                    e.currentTarget.style.backgroundColor = 'white';
                  }}
                >
                  {category.hasUsed && (
                    <div style={{ position: 'absolute', top: '8px', right: '8px', backgroundColor: '#FEF3C7', color: '#92400E', padding: '2px 6px', borderRadius: '4px', fontSize: '9px', fontWeight: '700' }}>
                      중고가능
                    </div>
                  )}
                  {category.isRecurring && (
                    <div style={{ position: 'absolute', top: '8px', right: '8px', backgroundColor: '#DBEAFE', color: '#1E40AF', padding: '2px 6px', borderRadius: '4px', fontSize: '9px', fontWeight: '700' }}>
                      정기납품
                    </div>
                  )}
                  <div style={{ width: '48px', height: '48px', backgroundColor: `${category.color}15`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                    <Icon size={24} color={category.color} />
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '4px', textAlign: 'center' }}>{category.name}</div>
                  <div style={{ fontSize: '12px', color: category.color, fontWeight: '600', textAlign: 'center' }}>{category.avgPrice}</div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#F0F9FF', borderRadius: '8px', border: '1px solid #BFDBFE' }}>
            <div style={{ fontSize: '13px', color: '#1E40AF', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <AlertCircle size={16} />
              <span>카테고리를 선택하면 상세 견적 요청을 진행할 수 있습니다</span>
            </div>
          </div>
        </div>
      )}

      {/* 카테고리가 선택되었을 때 표시되는 폼 */}
      {selectedCategory && (
        <>
          {/* 선택된 카테고리 표시 */}
          <div style={{ marginBottom: '24px', padding: '16px', backgroundColor: `${selectedCategory.color}10`, borderRadius: '12px', border: `2px solid ${selectedCategory.color}30` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', backgroundColor: `${selectedCategory.color}30`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {React.createElement(selectedCategory.icon, { size: 20, color: selectedCategory.color })}
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: '700', color: '#111827' }}>{selectedCategory.name}</div>
                  <div style={{ fontSize: '12px', color: selectedCategory.color, fontWeight: '600' }}>평균 {selectedCategory.avgPrice}</div>
                </div>
              </div>
              <button
                onClick={() => setSelectedCategory(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: '#6B7280' }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* 창업 정보 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>창업 정보</div>
            
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>업종</label>
              <select 
                value={requestForm.businessType}
                onChange={(e) => setRequestForm({ ...requestForm, businessType: e.target.value })}
                style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px', backgroundColor: 'white' }}
              >
                <option value="">선택하세요</option>
                {BUSINESS_TYPES.map(type => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>점포 규모</label>
                <input 
                  type="text"
                  value={requestForm.storeSize}
                  onChange={(e) => setRequestForm({ ...requestForm, storeSize: e.target.value })}
                  placeholder="예: 10평"
                  style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>예산</label>
                <input 
                  type="text"
                  value={requestForm.budget}
                  onChange={(e) => setRequestForm({ ...requestForm, budget: e.target.value })}
                  placeholder="예: 2000만원"
                  style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>위치</label>
              <input 
                type="text"
                value={requestForm.location}
                onChange={(e) => setRequestForm({ ...requestForm, location: e.target.value })}
                placeholder="예: 서울시 강남구"
                style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px' }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>오픈 예정일</label>
              <input 
                type="date"
                value={requestForm.openDate}
                onChange={(e) => setRequestForm({ ...requestForm, openDate: e.target.value })}
                style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px' }}
              />
            </div>
          </div>

          {/* 필요 품목 */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>필요 품목</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              {selectedCategory.items.map((item, idx) => {
                const isSelected = requestForm.items.includes(item);
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      if (isSelected) {
                        setRequestForm({ ...requestForm, items: requestForm.items.filter(i => i !== item) });
                      } else {
                        setRequestForm({ ...requestForm, items: [...requestForm.items, item] });
                      }
                    }}
                    style={{
                      backgroundColor: isSelected ? selectedCategory.color : '#F3F4F6',
                      color: isSelected ? 'white' : '#374151',
                      padding: '10px 16px',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '600',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {isSelected && <Check size={14} style={{ display: 'inline', marginRight: '4px' }} />}
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 신품/중고 선택 */}
          {selectedCategory.hasUsed && (
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>상태</div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => setRequestForm({ ...requestForm, isNewBusiness: true })}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: requestForm.isNewBusiness ? '#4A90E2' : 'white',
                    color: requestForm.isNewBusiness ? 'white' : '#6B7280',
                    border: `2px solid ${requestForm.isNewBusiness ? '#4A90E2' : '#E5E7EB'}`,
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {requestForm.isNewBusiness && <Check size={16} style={{ display: 'inline', marginRight: '6px' }} />}
                  신품만
                </button>
                <button
                  onClick={() => setRequestForm({ ...requestForm, isNewBusiness: false })}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: !requestForm.isNewBusiness ? '#4A90E2' : 'white',
                    color: !requestForm.isNewBusiness ? 'white' : '#6B7280',
                    border: `2px solid ${!requestForm.isNewBusiness ? '#4A90E2' : '#E5E7EB'}`,
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {!requestForm.isNewBusiness && <Check size={16} style={{ display: 'inline', marginRight: '6px' }} />}
                  중고 포함
                </button>
              </div>
            </div>
          )}

          {/* 상세 요청사항 */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>상세 요청사항 (선택)</label>
            <textarea 
              value={requestForm.details}
              onChange={(e) => setRequestForm({ ...requestForm, details: e.target.value })}
              placeholder="예: 배송은 평일 오전에만 가능합니다"
              style={{ width: '100%', padding: '12px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '15px', minHeight: '100px', resize: 'vertical' }}
            />
          </div>
        </>
      )}
    </div>

    <div style={{ padding: '16px 20px', borderTop: '1px solid #E5E7EB', backgroundColor: 'white' }}>
      {selectedCategory ? (
        <button
          onClick={handleRequestSubmit}
          disabled={!requestForm.businessType || requestForm.items.length === 0}
          style={{
            width: '100%',
            backgroundColor: (requestForm.businessType && requestForm.items.length > 0) ? '#4A90E2' : '#E5E7EB',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            padding: '16px',
            fontSize: '16px',
            fontWeight: '700',
            cursor: (requestForm.businessType && requestForm.items.length > 0) ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.2s'
          }}
        >
          <Zap size={20} />
          역경매 시작하기
        </button>
      ) : (
        <div style={{ textAlign: 'center', padding: '12px', backgroundColor: '#F9FAFB', borderRadius: '8px' }}>
          <div style={{ fontSize: '14px', color: '#6B7280' }}>먼저 품목 카테고리를 선택해주세요</div>
        </div>
      )}
    </div>
  </div>
)}

      {/* ==================== 내 견적 탭 ==================== */}
      {activeTab === 'quotes' && !showQuoteDetail && (
        <div style={{ minHeight: '100vh', paddingBottom: '80px', backgroundColor: '#F8F9FA' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', margin: 0 }}>받은 견적</h2>
            {quotes.length > 0 && (
              <button
                onClick={() => setCompareMode(!compareMode)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  backgroundColor: compareMode ? '#4A90E2' : '#F3F4F6',
                  color: compareMode ? 'white' : '#6B7280',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                <Filter size={16} />
                {compareMode ? '카드보기' : '비교하기'}
              </button>
            )}
          </div>

          <div style={{ padding: '20px' }}>
            {quotes.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <Package size={48} color="#D1D5DB" style={{ margin: '0 auto 16px' }} />
                <p style={{ fontSize: '15px', color: '#9CA3AF', marginBottom: '16px' }}>아직 받은 견적이 없습니다</p>
                <button
                  onClick={() => setActiveTab('home')}
                  style={{ backgroundColor: '#4A90E2', color: 'white', border: 'none', borderRadius: '10px', padding: '12px 24px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                >
                  견적 요청하기
                </button>
              </div>
            ) : compareMode ? (
              // 비교 테이블
              <div style={{ overflowX: 'auto', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #E5E7EB' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#F9FAFB' }}>
                      <th style={{ padding: '12px', textAlign: 'left', fontWeight: '700', borderBottom: '2px solid #E5E7EB', minWidth: '100px' }}>공급사</th>
                      <th style={{ padding: '12px', textAlign: 'right', fontWeight: '700', borderBottom: '2px solid #E5E7EB' }}>금액</th>
                      <th style={{ padding: '12px', textAlign: 'center', fontWeight: '700', borderBottom: '2px solid #E5E7EB' }}>평점</th>
                      <th style={{ padding: '12px', textAlign: 'center', fontWeight: '700', borderBottom: '2px solid #E5E7EB' }}>배송</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotes.map(quote => (
                      <tr
                        key={quote.id}
                        onClick={() => { setSelectedQuote(quote); setShowQuoteDetail(true); }}
                        style={{ cursor: 'pointer', borderBottom: '1px solid #F3F4F6' }}
                      >
                        <td style={{ padding: '12px', fontWeight: '600' }}>
                          <div>{quote.supplier}</div>
                          {quote.condition === 'used' && (
                            <div style={{ fontSize: '10px', color: '#92400E', backgroundColor: '#FEF3C7', padding: '2px 6px', borderRadius: '4px', display: 'inline-block', marginTop: '4px' }}>중고</div>
                          )}
                        </td>
                        <td style={{ padding: '12px', textAlign: 'right', color: '#4A90E2', fontWeight: '700' }}>{quote.priceText}</td>
                        <td style={{ padding: '12px', textAlign: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                            <Star size={12} color="#FBBF24" fill="#FBBF24" />
                            {quote.rating}
                          </div>
                        </td>
                        <td style={{ padding: '12px', textAlign: 'center', fontSize: '12px', color: '#6B7280' }}>{quote.deliveryDays}일</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              // 카드 뷰
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {quotes.map(quote => (
                  <div
                    key={quote.id}
                    onClick={() => { setSelectedQuote(quote); setShowQuoteDetail(true); }}
                    style={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E7EB',
                      borderRadius: '12px',
                      padding: '16px',
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                  >
                    {quote.isWithinBudget && (
                      <div style={{ position: 'absolute', top: '16px', right: '16px', backgroundColor: '#DBEAFE', color: '#1E40AF', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' }}>
                        예산내 ✓
                      </div>
                    )}
                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>{quote.supplier}</div>
                      <div style={{ fontSize: '13px', color: '#6B7280' }}>{quote.category} • {quote.items}</div>
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: '#4A90E2', marginBottom: '12px' }}>{quote.priceText}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: '#6B7280' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Star size={14} color="#FBBF24" fill="#FBBF24" />
                        <span>{quote.rating} ({quote.reviews})</span>
                      </div>
                      <div>배송 {quote.deliveryDays}일</div>
                      {quote.condition === 'used' && (
                        <div style={{ backgroundColor: '#FEF3C7', color: '#92400E', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>
                          중고
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 견적 상세 화면 ==================== */}
      {showQuoteDetail && selectedQuote && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'white', zIndex: 1000, maxWidth: '390px', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button onClick={() => { setShowQuoteDetail(false); setSelectedQuote(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={24} color="#333" />
            </button>
            <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>견적 상세</h2>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px' }}>
            {/* 공급사 정보 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: '700', marginBottom: '4px' }}>{selectedQuote.supplier}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Star size={16} color="#FBBF24" fill="#FBBF24" />
                    <span style={{ fontSize: '14px', fontWeight: '600' }}>{selectedQuote.rating}</span>
                    <span style={{ fontSize: '13px', color: '#6B7280' }}>({selectedQuote.reviews}개 후기)</span>
                  </div>
                </div>
                {selectedQuote.isWithinBudget && (
                  <div style={{ backgroundColor: '#DBEAFE', color: '#1E40AF', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '700' }}>
                    예산내 ✓
                  </div>
                )}
              </div>
              <div style={{ fontSize: '14px', color: '#6B7280', backgroundColor: '#F9FAFB', padding: '12px', borderRadius: '8px' }}>
                {selectedQuote.description}
              </div>
            </div>

            {/* 견적 금액 */}
            <div style={{ backgroundColor: '#F0F9FF', borderRadius: '12px', padding: '20px', marginBottom: '24px', border: '1px solid #BFDBFE' }}>
              <div style={{ fontSize: '13px', color: '#1E40AF', marginBottom: '8px', fontWeight: '600' }}>견적 금액</div>
              <div style={{ fontSize: '32px', fontWeight: '700', color: '#1E40AF' }}>{selectedQuote.priceText}</div>
              <div style={{ fontSize: '13px', color: '#6B7280', marginTop: '8px' }}>
                배송: {selectedQuote.deliveryDays}일 이내 • 유효기한: {selectedQuote.validUntil}
              </div>
            </div>

            {/* 요청 품목 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>요청 품목</div>
              <div style={{ backgroundColor: '#F9FAFB', borderRadius: '12px', padding: '16px' }}>
                <div style={{ fontSize: '14px', color: '#374151' }}>
                  <div style={{ marginBottom: '8px' }}>
                    <span style={{ fontWeight: '600' }}>카테고리:</span> {selectedQuote.category}
                  </div>
                  <div>
                    <span style={{ fontWeight: '600' }}>품목:</span> {selectedQuote.items}
                  </div>
                </div>
              </div>
            </div>

            {/* 포함 사항 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>포함 사항</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedQuote.features.map((feature, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', backgroundColor: '#F9FAFB', borderRadius: '8px' }}>
                    <CheckCircle size={16} color="#4A90E2" />
                    <span style={{ fontSize: '14px', color: '#374151' }}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 문의 내역 */}
            {selectedQuote.messages && selectedQuote.messages.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>문의 내역</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto', backgroundColor: '#F9FAFB', borderRadius: '12px', padding: '12px' }}>
                  {selectedQuote.messages.map(msg => (
                    <div key={msg.id} style={{ display: 'flex', justifyContent: msg.role === 'me' ? 'flex-end' : 'flex-start' }}>
                      <div style={{
                        maxWidth: '70%',
                        padding: '10px 14px',
                        borderRadius: '12px',
                        backgroundColor: msg.role === 'me' ? '#4A90E2' : 'white',
                        color: msg.role === 'me' ? 'white' : '#374151',
                        border: msg.role === 'me' ? 'none' : '1px solid #E5E7EB'
                      }}>
                        <div style={{ fontSize: '14px', marginBottom: '4px' }}>{msg.text}</div>
                        <div style={{ fontSize: '11px', opacity: 0.7 }}>{msg.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 업체 후기 */}
            {selectedQuote.reviewList && selectedQuote.reviewList.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ fontSize: '16px', fontWeight: '700' }}>업체 후기</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={16} color="#FBBF24" fill="#FBBF24" />
                    <span style={{ fontSize: '14px', fontWeight: '700', color: '#374151' }}>{selectedQuote.rating}</span>
                    <span style={{ fontSize: '13px', color: '#9CA3AF' }}>({selectedQuote.reviews}개)</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {selectedQuote.reviewList.map((review, idx) => (
                    <div key={review.id} style={{ backgroundColor: '#F9FAFB', borderRadius: '12px', padding: '16px', border: '1px solid #F3F4F6' }}>
                      {/* 후기 헤더 */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ width: '32px', height: '32px', backgroundColor: '#4A90E2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px', fontWeight: '700' }}>
                            {review.author.charAt(0)}
                          </div>
                          <div>
                            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '2px' }}>{review.author}</div>
                            <div style={{ fontSize: '11px', color: '#9CA3AF' }}>{review.businessType} • {review.date}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              size={14} 
                              color="#FBBF24" 
                              fill={i < review.rating ? "#FBBF24" : "none"}
                            />
                          ))}
                        </div>
                      </div>

                      {/* 후기 내용 */}
                      <div style={{ fontSize: '14px', color: '#374151', lineHeight: '1.6', marginBottom: '12px' }}>
                        {review.content}
                      </div>

                      {/* 도움됨 버튼 */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#6B7280' }}>
                        <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 10px', backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', color: '#6B7280' }}>
                          <span>👍</span>
                          <span>도움돼요 {review.helpful}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 더보기 버튼 (옵션) */}
                {selectedQuote.reviews > selectedQuote.reviewList.length && (
                  <button style={{ width: '100%', marginTop: '12px', padding: '12px', backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '10px', fontSize: '14px', fontWeight: '600', color: '#6B7280', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                    <span>후기 더보기</span>
                    <ChevronRight size={16} />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 채팅 입력 */}
          <div style={{ borderTop: '1px solid #E5E7EB', padding: '12px 20px', backgroundColor: 'white' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                placeholder="공급사에게 문의하기..."
                style={{ flex: 1, padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: '20px', fontSize: '14px', outline: 'none' }}
              />
              <button
                onClick={handleSendMessage}
                style={{ width: '40px', height: '40px', backgroundColor: '#4A90E2', color: 'white', border: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <Send size={18} />
              </button>
            </div>

            {/* 수락/거절 버튼 */}
            {selectedQuote.status === 'received' && (
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => {
                    if (window.confirm('이 견적을 거절하시겠습니까?')) {
                      setQuotes(quotes.filter(q => q.id !== selectedQuote.id));
                      setShowQuoteDetail(false);
                    }
                  }}
                  style={{ flex: 1, backgroundColor: 'white', color: '#6B7280', border: '1px solid #E5E7EB', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}
                >
                  거절
                </button>
                <button
                  onClick={handleAcceptQuote}
                  style={{ flex: 1, backgroundColor: '#4A90E2', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}
                >
                  거래 진행
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 마이페이지 탭 ==================== */}
      {activeTab === 'mypage' && (
        <MyPage quotes={quotes} onBack={() => setActiveTab('home')} />
      )}

      {/* ==================== 하단 네비게이션 ==================== */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: '390px', margin: '0 auto', backgroundColor: 'white', borderTop: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-around', padding: '12px 0 20px', zIndex: 100 }}>
        <button
          onClick={() => setActiveTab('home')}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', color: activeTab === 'home' ? '#4A90E2' : '#9CA3AF', fontSize: '11px', fontWeight: '500' }}
        >
          <Home size={24} />
          <span>홈</span>
        </button>
        <button
          onClick={() => setActiveTab('quotes')}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', color: activeTab === 'quotes' ? '#4A90E2' : '#9CA3AF', fontSize: '11px', fontWeight: '500', position: 'relative' }}
        >
          <Package size={24} />
          {quotes.length > 0 && (
            <div style={{ position: 'absolute', top: '-4px', right: '8px', width: '18px', height: '18px', backgroundColor: '#EF4444', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: 'white', fontWeight: '700' }}>
              {quotes.length}
            </div>
          )}
          <span>내견적</span>
        </button>
        <button
          onClick={() => setActiveTab('mypage')}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', color: activeTab === 'mypage' ? '#4A90E2' : '#9CA3AF', fontSize: '11px', fontWeight: '500' }}
        >
          <User size={24} />
          <span>마이</span>
        </button>
      </div>
    </div>
    </>
  );
}