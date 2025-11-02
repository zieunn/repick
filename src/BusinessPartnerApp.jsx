import React, { useState } from 'react';
import { Sparkles, Droplets, Wrench, Trash2, Palette, Lamp, ShoppingBasket, ChevronRight, Bell, User, Home, Search, Phone, Mail, MapPin, Clock, Star, X, Calendar, MessageCircle, Send, CheckCircle, TrendingUp, Award, Zap, Menu, Clipboard, Users, Package, Download, Image as ImageIcon, FileText, AlertCircle, Wand2 } from 'lucide-react';

export default function BusinessPartnerApp() {
  // 기존 상태
  const [activeTab, setActiveTab] = useState('home');
  const [selectedService, setSelectedService] = useState(null);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successType, setSuccessType] = useState('');
  const [showQuoteDetail, setShowQuoteDetail] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [quoteForm, setQuoteForm] = useState({ name: '', phone: '', address: '', date: '', time: '', details: '', maxBudget: '' });
  const [quotes, setQuotes] = useState([]);
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState('전체');
  const CATEGORY_META = [
    { key: '전체', label: '전체', icon: Menu },
    { key: '청소·시설', label: '청소·시설', icon: Sparkles, color: '#4A90E2' },
    { key: '디자인·제작', label: '디자인·제작', icon: Palette, color: '#8B5CF6' },
    { key: '식자재·납품', label: '식자재·납품', icon: ShoppingBasket, color: '#F97316' },
  ];

  // 신규 상태 - 10개 기능
  const [groupMode, setGroupMode] = useState(false);
  const [groupOrder, setGroupOrder] = useState({ sizes: { S: 0, M: 0, L: 0, XL: 0 }, headcount: '', eventPlace: '', eventMemo: '' });
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizard, setWizard] = useState({ step: 1, headcount: '', budgetPerPerson: '', menu: '도시락', allergy: '' });
  const [attachments, setAttachments] = useState([]);
  const [compareMode, setCompareMode] = useState(false);
  const [isCampusVerified, setIsCampusVerified] = useState(false);
  const [campusEmail, setCampusEmail] = useState('');
  const [messageInput, setMessageInput] = useState('');

    // ==== DEMO: 더미데이터 & 로컬스토리지 ====
    const DEMO_QUOTES = [
        {
          id: 2025103101,
          service: '정기 청소',
          date: '2025-11-02',
          time: '10:00',
          address: '서울시 성북구 안암로 145',
          details: '카페 정기청소 요청\n- 유리/바닥 집중',
          status: 'received',
          quotePrice: '280,000원',
          quotePriceNum: 280000,
          isWithinBudget: true,
          validUntil: '2025-11-05',
          partnerName: '클린마스터',
          partnerRating: 4.9,
          partnerReviews: 128,
          partnerDescription: '10년 경력의 전문 업체',
          includesItems: ['기본 작업', '전문 장비', '친환경 세제'],
          reviews: [{ id: 1, author: '김**', rating: 5, date: '2025-10-25', content: '꼼꼼해요!' }],
          attachments: [],
          messages: [
            { id: 1, role: 'partner', text: '안녕하세요! 일정 가능해요.', time: '10:12' }
          ]
        },
        {
          id: 2025103102,
          service: '소독 / 방역',
          date: '2025-11-03',
          time: '14:00',
          address: '서울시 동대문구',
          details: '주 1회 방역\n- 키친/홀 구역 포함',
          status: 'received',
          quotePrice: '320,000원',
          quotePriceNum: 320000,
          isWithinBudget: false,
          validUntil: '2025-11-06',
          partnerName: '스마트클린',
          partnerRating: 5.0,
          partnerReviews: 203,
          partnerDescription: '최고급 장비로 빠르게 처리',
          includesItems: ['기본', '장비', '소독'],
          reviews: [{ id: 2, author: '강**', rating: 5, date: '2025-10-28', content: '최고!' }],
          attachments: [],
          messages: []
        },
        {
          id: 2025103103,
          service: '로고 간판',
          date: '2025-11-05',
          time: '09:30',
          address: '서울시 성동구 성수',
          details: '외부 채널간판 교체\n- 간접조명',
          status: 'accepted',
          quotePrice: '1,200,000원',
          quotePriceNum: 1200000,
          isWithinBudget: false,
          validUntil: '2025-11-08',
          partnerName: '브랜딩팩토리',
          partnerRating: 4.6,
          partnerReviews: 87,
          partnerDescription: '디자인부터 시공까지 원스톱',
          includesItems: ['설계', '시공', 'AS 1년'],
          reviews: [],
          attachments: [],
          messages: [
            { id: 10, role: 'me', text: '시안 공유 부탁드려요.', time: '11:22' },
            { id: 11, role: 'partner', text: '오늘 오후에 드릴게요!', time: '11:35' }
          ]
        }
      ];
    
      const LS_KEY = 'repick_demo_quotes_v1';
    
      const loadQuotes = () => {
        try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); } catch { return []; }
      };
      const saveQuotes = (arr) => {
        try { localStorage.setItem(LS_KEY, JSON.stringify(arr)); } catch {}
      };
    

  // 카테고리 추가
  const [categorySearch, setCategorySearch] = useState('');

  // 유틸 함수
  const toNumber = (s) => Number(String(s).replace(/[^\d]/g, ''));

  const downloadIcs = (quote) => {
    const formatDate = (dateStr, timeStr) => {
      const d = new Date(dateStr + 'T' + timeStr);
      return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//RE:PICK//Event//KR',
      'BEGIN:VEVENT',
      `DTSTART:${formatDate(quote.date, quote.time)}`,
      `DTEND:${formatDate(quote.date, quote.time)}`,
      `SUMMARY:${quote.service} - ${quote.partnerName}`,
      `DESCRIPTION:견적 금액: ${quote.quotePrice}`,
      `LOCATION:${quote.address}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `event-${quote.partnerName}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const applyPreset = (presetName) => {
    if (presetName === '단체티 기본(50벌)') {
      setQuoteForm({ ...quoteForm, details: '단체티 50벌 제작\n- 컬러: 네이비\n- 프린팅: 앞면 로고' });
      setGroupOrder({ sizes: { S: 10, M: 20, L: 15, XL: 5 }, headcount: '50', eventPlace: '학교', eventMemo: '' });
      setGroupMode(true);
    } else if (presetName === '간식행사 100인') {
      setQuoteForm({ ...quoteForm, details: '간식행사 케이터링\n- 인원: 100명\n- 메뉴: 샌드위치, 음료' });
      setGroupOrder({ sizes: { S: 0, M: 0, L: 0, XL: 0 }, headcount: '100', eventPlace: '강당', eventMemo: '채식 옵션' });
    } else if (presetName === '원룸 청소') {
      setQuoteForm({ ...quoteForm, details: '원룸 청소\n- 면적: 약 20평\n- 특이사항: 반려동물' });
      setGroupMode(false);
    }
  };

  const checkScheduleConflict = (date) => {
    return quotes.filter(q => q.date === date).length > 0;
  };

  const getPreviewUrl = (file) => {
    if (file.type.startsWith('image/')) {
      return URL.createObjectURL(file);
    }
    return null;
  };

  const notifications = [
    { id: 1, type: 'quote', title: '새로운 견적서가 도착했습니다', message: '클린마스터에서 견적서를 보냈습니다', time: '5분 전', isNew: true },
    { id: 2, type: 'quote', title: '새로운 견적서가 도착했습니다', message: '프로청소에서 견적서를 보냈습니다', time: '5분 전', isNew: true },
    { id: 3, type: 'quote', title: '새로운 견적서가 도착했습니다', message: '스마트클린에서 견적서를 보냈습니다', time: '5분 전', isNew: true }
  ];

  const services = [
    { id: 1, title: '정기 청소', icon: Sparkles, color: '#4A90E2', description: '전문 청소 서비스', price: '150,000원~/월' },
    { id: 2, title: '소독 / 방역', icon: Droplets, color: '#10B981', description: '안전한 방역', price: '100,000원~/회' },
    { id: 3, title: '가전 수리', icon: Wrench, color: '#EF4444', description: '빠른 수리', price: '80,000원~/회' },
    { id: 4, title: '쓰레기 처리', icon: Trash2, color: '#14B8A6', description: '수거 서비스', price: '50,000원~/월' },
    { id: 5, title: '로고 간판', icon: Palette, color: '#8B5CF6', description: '브랜드 제작', price: '300,000원~' },
    { id: 6, title: '인테리어', icon: Lamp, color: '#6366F1', description: '맞춤 솔루션', price: '200,000원~' },
    { id: 7, title: '식자재', icon: ShoppingBasket, color: '#F97316', description: '신선 배송', price: '협의' }
  ];

  const handleQuoteSubmit = () => {
    let detailsText = quoteForm.details;
    
    if (groupMode) {
      const sizesText = Object.entries(groupOrder.sizes)
        .filter(([_, count]) => count > 0)
        .map(([size, count]) => `${size}: ${count}벌`)
        .join(', ');
      detailsText += `\n\n[단체주문]\n인원: ${groupOrder.headcount}명\n사이즈: ${sizesText}\n장소: ${groupOrder.eventPlace}\n특이사항: ${groupOrder.eventMemo}`;
    }
    
    if (attachments.length > 0) {
      detailsText += `\n\n[첨부파일]\n${attachments.map(f => f.name).join(', ')}`;
    }
    
    const maxBudget = toNumber(quoteForm.maxBudget);
    
    const newQuotes = [
      {
        id: Date.now(),
        service: selectedService.title,
        date: quoteForm.date,
        time: quoteForm.time,
        address: quoteForm.address,
        details: detailsText,
        status: 'received',
        quotePrice: '350,000원',
        quotePriceNum: 350000,
        isWithinBudget: maxBudget > 0 ? 350000 <= maxBudget : false,
        validUntil: '2025-11-03',
        partnerName: '클린마스터',
        partnerRating: 4.9,
        partnerReviews: 128,
        partnerDescription: '10년 경력의 전문 업체',
        includesItems: ['기본 작업', '전문 장비', '친환경 세제'],
        reviews: [{ id: 1, author: '김**', rating: 5, date: '2025-10-25', content: '꼼꼼해요!' }],
        attachments: attachments.map(f => ({ name: f.name, type: f.type, url: getPreviewUrl(f) })),
        messages: []
      },
      {
        id: Date.now() + 1,
        service: selectedService.title,
        date: quoteForm.date,
        time: quoteForm.time,
        address: quoteForm.address,
        details: detailsText,
        status: 'received',
        quotePrice: '280,000원',
        quotePriceNum: 280000,
        isWithinBudget: maxBudget > 0 ? 280000 <= maxBudget : false,
        validUntil: '2025-11-03',
        partnerName: '프로청소',
        partnerRating: 4.7,
        partnerReviews: 95,
        partnerDescription: '합리적 가격',
        includesItems: ['기본 작업', '장비'],
        reviews: [{ id: 1, author: '최**', rating: 5, date: '2025-10-22', content: '좋아요!' }],
        attachments: attachments.map(f => ({ name: f.name, type: f.type, url: getPreviewUrl(f) })),
        messages: []
      },
      {
        id: Date.now() + 2,
        service: selectedService.title,
        date: quoteForm.date,
        time: quoteForm.time,
        address: quoteForm.address,
        details: detailsText,
        status: 'received',
        quotePrice: '320,000원',
        quotePriceNum: 320000,
        isWithinBudget: maxBudget > 0 ? 320000 <= maxBudget : false,
        validUntil: '2025-11-03',
        partnerName: '스마트클린',
        partnerRating: 5.0,
        partnerReviews: 203,
        partnerDescription: '최고급 기술',
        includesItems: ['기본', '장비', '세제', '정리', '소독'],
        reviews: [{ id: 1, author: '강**', rating: 5, date: '2025-10-28', content: '최고!' }],
        attachments: attachments.map(f => ({ name: f.name, type: f.type, url: getPreviewUrl(f) })),
        messages: []
      }
    ];
    
    setQuotes([...quotes, ...newQuotes]);
    setShowQuoteModal(false);
    setSuccessType('quote');
    setShowSuccessModal(true);
    setQuoteForm({ name: '', phone: '', address: '', date: '', time: '', details: '', maxBudget: '' });
    setAttachments([]);
    setGroupMode(false);
    setGroupOrder({ sizes: { S: 0, M: 0, L: 0, XL: 0 }, headcount: '', eventPlace: '', eventMemo: '' });
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    if (successType === 'quote') {
      setActiveTab('profile');
      setSelectedService(null);
    }
  };

  const handleAcceptQuote = () => {
    const updatedQuotes = quotes.map(q => q.id === selectedQuote.id ? { ...q, status: 'accepted' } : q);
    setQuotes(updatedQuotes);
    setShowAcceptModal(true);
  };

  const handleRejectQuote = () => {
    setQuotes(quotes.filter(q => q.id !== selectedQuote.id));
    setShowRejectModal(true);
  };

  const handleAcceptModalClose = () => {
    setShowAcceptModal(false);
    setShowQuoteDetail(false);
    setSelectedQuote(null);
  };

  const handleRejectModalClose = () => {
    setShowRejectModal(false);
    setShowQuoteDetail(false);
    setSelectedQuote(null);
  };

    // 마운트 시 더미 견적 자동 삽입
    React.useEffect(() => {
        const stored = loadQuotes();
        if (stored.length === 0) {
          setQuotes(DEMO_QUOTES);
          saveQuotes(DEMO_QUOTES);
        } else {
          setQuotes(stored);
        }
      }, []);
    
      // quotes 변경 시 항상 저장
      React.useEffect(() => {
        if (Array.isArray(quotes)) saveQuotes(quotes);
      }, [quotes]);

        // DEMO: 새 견적 1건 유입 시뮬레이션
  const simulateIncomingQuote = () => {
    const id = Date.now();
    const newQ = {
      id,
      service: '가전 수리',
      date: '2025-11-04',
      time: '16:00',
      address: '서울시 광진구 화양동',
      details: '에어컨 실내기 소음\n- 필터청소 포함',
      status: 'received',
      quotePrice: '90,000원',
      quotePriceNum: 90000,
      isWithinBudget: true,
      validUntil: '2025-11-07',
      partnerName: '프로수리',
      partnerRating: 4.8,
      partnerReviews: 152,
      partnerDescription: '숙련 기사 2인 배정',
      includesItems: ['점검', '부품교체(별도)', '청소'],
      reviews: [],
      attachments: [],
      messages: [{ id: id + 1, role: 'partner', text: '내일 일정 가능해요.', time: '13:05' }]
    };
    setQuotes((prev) => [newQ, ...prev]);
  };

  // DEMO: 초기화
  const resetDemoQuotes = () => {
    saveQuotes([]);
    setQuotes([]);
    alert('더미 견적이 초기화되었습니다. 새로고침 시 다시 생성됩니다.');
  };

    

  // 카테고리 헬퍼 함수 추가
  const categoryOf = (service) => {
    if (/청소|소독|수리|쓰레기/.test(service.title)) return '청소·시설';
    if (/로고|간판|인테리어/.test(service.title)) return '디자인·제작';
    return '식자재·납품';
  };
  const groupedServices = services.reduce((acc, s) => {
    const g = categoryOf(s);
    (acc[g] = acc[g] || []).push(s);
    return acc;
  }, {});

  const filteredGroupedServices = Object.fromEntries(
    Object.entries(groupedServices)
      .map(([k, arr]) => [k, arr.filter(s =>
        s.title.includes(categorySearch) || s.description.includes(categorySearch)
      )])
      .filter(([, arr]) => arr.length > 0)
  );

  const findService = (title) => services.find(s => s.title === title);


  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    
    const newMessage = {
      id: Date.now(),
      role: 'me',
      text: messageInput,
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };

    const partnerResponse = {
      id: Date.now() + 1,
      role: 'partner',
      text: '문의 감사합니다. 곧 답변드리겠습니다.',
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
    };

    const updatedQuotes = quotes.map(q => 
      q.id === selectedQuote.id 
        ? { ...q, messages: [...(q.messages || []), newMessage, partnerResponse] }
        : q
    );
    
    setQuotes(updatedQuotes);
    setSelectedQuote({ ...selectedQuote, messages: [...(selectedQuote.messages || []), newMessage, partnerResponse] });
    setMessageInput('');
  };

  const handleWizardComplete = () => {
    const autoDetails = `[간식행사 자동]\n인원: ${wizard.headcount}명\n예산: ${wizard.budgetPerPerson}원\n메뉴: ${wizard.menu}\n알레르기: ${wizard.allergy || '없음'}`;
    setQuoteForm({ ...quoteForm, details: autoDetails });
    setWizardOpen(false);
    setShowQuoteModal(true);
    setWizard({ step: 1, headcount: '', budgetPerPerson: '', menu: '도시락', allergy: '' });
  };

  const verifyCampusEmail = () => {
    if (campusEmail.includes('@') && campusEmail.includes('.ac.kr')) {
      setIsCampusVerified(true);
      alert('캠퍼스 인증 완료!');
    } else {
      alert('올바른 대학 이메일을 입력하세요');
    }
  };

  return (
    <div style={{ maxWidth: '390px', margin: '0 auto', backgroundColor: '#fff', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      
      {/* 알림 패널 */}
      {showNotifications && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'white', zIndex: 1000, maxWidth: '390px', margin: '0 auto' }}>
          <div style={{ padding: '20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', margin: 0 }}>알림</h2>
            <button onClick={() => setShowNotifications(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={24} color="#666" />
            </button>
          </div>
          <div style={{ overflowY: 'auto', height: 'calc(100vh - 80px)' }}>
            {notifications.map(notif => (
              <div key={notif.id} style={{ padding: '16px 20px', borderBottom: '1px solid #f5f5f5', backgroundColor: notif.isNew ? '#E8F9FF' : 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <div style={{ fontSize: '15px', fontWeight: '600' }}>{notif.title}</div>
                  {notif.isNew && <div style={{ width: '8px', height: '8px', backgroundColor: '#61DAFB', borderRadius: '50%' }}></div>}
                </div>
                <div style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>{notif.message}</div>
                <div style={{ fontSize: '12px', color: '#999' }}>{notif.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 간식행사 마법사 */}
      {wizardOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'white', zIndex: 1000, maxWidth: '390px', margin: '0 auto' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button onClick={() => setWizardOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={24} color="#333" />
            </button>
            <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>간식행사 마법사 {wizard.step}/3</h2>
          </div>
          <div style={{ padding: '24px 20px' }}>
            {wizard.step === 1 && (
              <>
                <div style={{ marginBottom: '24px' }}>
                  <Wand2 size={48} color="#61DAFB" style={{ marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>참석 인원</h3>
                  <p style={{ fontSize: '14px', color: '#666' }}>예상 인원 수를 알려주세요</p>
                </div>
                <input
                  type="number"
                  value={wizard.headcount}
                  onChange={(e) => setWizard({ ...wizard, headcount: e.target.value })}
                  placeholder="예: 100"
                  style={{ width: '100%', padding: '16px', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '16px', marginBottom: '24px' }}
                />
                <button
                  onClick={() => setWizard({ ...wizard, step: 2 })}
                  disabled={!wizard.headcount}
                  style={{ width: '100%', padding: '16px', backgroundColor: wizard.headcount ? '#61DAFB' : '#e0e0e0', color: 'white', border: 'none', borderRadius: '12px', fontSize: '16px', fontWeight: '700', cursor: wizard.headcount ? 'pointer' : 'not-allowed' }}
                >
                  다음
                </button>
              </>
            )}
            {wizard.step === 2 && (
              <>
                <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px' }}>1인당 예산</h3>
                <input
                  type="number"
                  value={wizard.budgetPerPerson}
                  onChange={(e) => setWizard({ ...wizard, budgetPerPerson: e.target.value })}
                  placeholder="예: 5000"
                  style={{ width: '100%', padding: '16px', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '16px', marginBottom: '24px' }}
                />
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={() => setWizard({ ...wizard, step: 1 })} style={{ flex: 1, padding: '16px', backgroundColor: 'white', color: '#666', border: '1px solid #e0e0e0', borderRadius: '12px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}>이전</button>
                  <button onClick={() => setWizard({ ...wizard, step: 3 })} disabled={!wizard.budgetPerPerson} style={{ flex: 1, padding: '16px', backgroundColor: wizard.budgetPerPerson ? '#61DAFB' : '#e0e0e0', color: 'white', border: 'none', borderRadius: '12px', fontSize: '16px', fontWeight: '700', cursor: wizard.budgetPerPerson ? 'pointer' : 'not-allowed' }}>다음</button>
                </div>
              </>
            )}
            {wizard.step === 3 && (
              <>
                <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px' }}>메뉴 선택</h3>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>메뉴</label>
                  <select value={wizard.menu} onChange={(e) => setWizard({ ...wizard, menu: e.target.value })} style={{ width: '100%', padding: '16px', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '16px' }}>
                    <option>도시락</option>
                    <option>샌드위치</option>
                    <option>피자</option>
                  </select>
                </div>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>알레르기</label>
                  <input type="text" value={wizard.allergy} onChange={(e) => setWizard({ ...wizard, allergy: e.target.value })} placeholder="예: 땅콩" style={{ width: '100%', padding: '16px', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '16px' }} />
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={() => setWizard({ ...wizard, step: 2 })} style={{ flex: 1, padding: '16px', backgroundColor: 'white', color: '#666', border: '1px solid #e0e0e0', borderRadius: '12px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}>이전</button>
                  <button onClick={handleWizardComplete} style={{ flex: 1, padding: '16px', backgroundColor: '#61DAFB', color: 'white', border: 'none', borderRadius: '12px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}>완료</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* 홈 화면 - activeTab === 'home' */}
      {!selectedService && activeTab === 'home' && (
        <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
          {/* 헤더 */}
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#000' }}>RE<span style={{ color: '#61DAFB' }}>:</span>PICK</div>
              {isCampusVerified && (
                <div style={{ backgroundColor: '#E8F9FF', color: '#2D6373', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' }}>
                  캠퍼스 인증
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <Search size={24} color="#333" />
              </button>
              <button onClick={() => setShowNotifications(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative' }}>
                <Bell size={24} color="#333" />
                {notifications.filter(n => n.isNew).length > 0 && (
                  <div style={{ position: 'absolute', top: '-4px', right: '-4px', width: '18px', height: '18px', backgroundColor: '#61DAFB', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: 'white', fontWeight: '700' }}>
                    {notifications.filter(n => n.isNew).length}
                  </div>
                )}
              </button>
            </div>
          </div>

          {/* 검색바 */}
          <div style={{ padding: '16px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', backgroundColor: '#F7F7F7', borderRadius: '12px' }}>
              <Search size={20} color="#999" />
              <input type="text" placeholder="필요한 서비스를 검색하세요" style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontSize: '15px' }} />
            </div>
          </div>

          {/* 배너 */}
          <div style={{ padding: '0 20px 20px' }}>
            <div style={{ background: 'linear-gradient(135deg, #00B4DB 0%, #61DAFB 100%)', borderRadius: '16px', padding: '24px' }}>
              <div style={{ fontSize: '18px', fontWeight: '700', color: 'white', marginBottom: '8px' }}>
                검수 완료<br />신뢰 서비스
              </div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)', marginBottom: '12px' }}>
                견적 비교
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(255,255,255,0.25)', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', color: 'white', fontWeight: '600' }}>
                <CheckCircle size={14} />
                100% 검증
              </div>
            </div>
          </div>

          {/* 마법사 버튼 */}
          <div style={{ padding: '0 20px 20px' }}>
            <button
              onClick={() => setWizardOpen(true)}
              style={{ width: '100%', backgroundColor: '#F7F7F7', border: '2px dashed #61DAFB', borderRadius: '12px', padding: '20px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
            >
              <Wand2 size={24} color="#61DAFB" />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: '#2D6373', marginBottom: '4px' }}>간식행사 마법사</div>
                <div style={{ fontSize: '13px', color: '#666' }}>3단계로 간편 요청</div>
              </div>
            </button>
          </div>

          {/* 서비스 그리드 */}
          <div style={{ padding: '0 20px' }}>
            <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>추천 서비스</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              {services.map(service => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service)}
                    style={{ backgroundColor: 'white', border: '1px solid #f0f0f0', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer' }}
                  >
                    <div style={{ aspectRatio: '1', backgroundColor: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                      <IconComponent size={48} color={service.color} />
                      <div style={{ position: 'absolute', top: '8px', left: '8px', backgroundColor: '#61DAFB', color: 'white', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' }}>
                        검증
                      </div>
                    </div>
                    <div style={{ padding: '12px' }}>
                      <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px', minHeight: '40px' }}>
                        {service.title}
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>{service.price}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}


      {/*  여기에 카테고리 페이지 붙이기 */}
      {/* Categories Screen */}
{!selectedService && activeTab === 'categories' && (
  <div style={{ minHeight: '100vh', backgroundColor: 'white', paddingBottom: '80px' }}>
    {/* Sticky 헤더 + 검색 */}
    <div style={{
      position: 'sticky', top: 0, zIndex: 5, background: 'white',
      borderBottom: '1px solid #f0f0f0', padding: '10px 16px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
        <button
          onClick={() => setActiveTab('home')}
          style={{ background: 'none', border: '1px solid #eee', borderRadius: 10, padding: 8, cursor: 'pointer' }}
        >
          <ChevronRight size={18} style={{ transform: 'rotate(180deg)' }} />
        </button>
        <h2 style={{ fontSize: 18, fontWeight: 800, margin: 0 }}>카테고리</h2>
      </div>

      {/* 검색바 */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '12px 14px', backgroundColor: '#F7F7F7', borderRadius: 12
      }}>
        <Search size={18} color="#999" />
        <input
          value={categorySearch}
          onChange={(e) => setCategorySearch(e.target.value)}
          placeholder="카테고리·서비스 검색"
          style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontSize: 14 }}
        />
        {categorySearch && (
          <button
            onClick={() => setCategorySearch('')}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <X size={18} color="#999" />
          </button>
        )}
      </div>

      {/* 상단 가로 스크롤 칩 (Segmented Tabs) */}
      <div style={{ marginTop: 12, overflowX: 'auto', paddingBottom: 4 }}>
        <div style={{ display: 'flex', gap: 8, width: 'max-content' }}>
          {CATEGORY_META.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '10px 14px',
                  borderRadius: 999,
                  border: `1px solid ${active ? '#61DAFB' : '#e5e7eb'}`,
                  background: active ? '#E8F9FF' : 'white',
                  color: active ? '#2D6373' : '#333',
                  fontSize: 13, fontWeight: 800, whiteSpace: 'nowrap', cursor: 'pointer'
                }}
              >
                <Icon size={16} color={active ? '#2D6373' : '#666'} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>

    {/* 추천 카테고리(가로 카드 카루셀) */}
    <div style={{ padding: '16px 16px 4px' }}>
      <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>인기 카테고리</div>
      <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
        {CATEGORY_META.filter(c => c.key !== '전체').map((meta) => {
          const Icon = meta.icon;
          const active = selectedCategory === meta.key;
          return (
            <div
              key={meta.key}
              onClick={() => setSelectedCategory(meta.key)}
              style={{
                minWidth: 140, borderRadius: 16, padding: 14, cursor: 'pointer',
                border: `1px solid ${active ? '#61DAFB' : '#f0f0f0'}`,
                background: active ? '#F0FCFF' : '#fff'
              }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 12, marginBottom: 10,
                background: '#F7F7F7', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Icon size={22} color={meta.color || '#2D6373'} />
              </div>
              <div style={{ fontSize: 14, fontWeight: 800 }}>{meta.label}</div>
              <div style={{ fontSize: 12, color: '#777', marginTop: 2 }}>검증 업체</div>
            </div>
          );
        })}
      </div>
    </div>

    {/* 섹션 타이틀 */}
    <div style={{
      padding: '8px 16px 0',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between'
    }}>
      <div style={{ fontSize: 13, color: '#666' }}>
        {categorySearch
          ? `‘${categorySearch}’ 검색 결과`
          : (selectedCategory === '전체' ? '전체 카테고리' : selectedCategory)}
      </div>
      <div style={{ fontSize: 12, color: '#999' }}>탭해서 상세 보기</div>
    </div>

    {/* 서비스 그리드 (카드형) */}
    <div style={{ padding: '12px 16px 20px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
      {Object.entries(filteredGroupedServices)
        .filter(([groupName]) => selectedCategory === '전체' || groupName === selectedCategory)
        .flatMap(([groupName, serviceArr]) => (
          [
            // 그룹 헤더
            <div key={`${groupName}-header`} style={{ gridColumn: 'span 2', marginTop: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {(() => {
                    const meta = CATEGORY_META.find(m => m.key === groupName) || CATEGORY_META[0];
                    const Icon = meta.icon;
                    return (
                      <div style={{
                        width: 28, height: 28, borderRadius: 8,
                        background: '#F7F7F7', display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <Icon size={16} color={meta.color || '#2D6373'} />
                      </div>
                    );
                  })()}
                  <div style={{ fontSize: 15, fontWeight: 900 }}>{groupName}</div>
                </div>
                <div style={{ fontSize: 12, color: '#999' }}>{serviceArr.length}개</div>
              </div>
            </div>,

            // 카드들
            ...serviceArr.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.id}
                  onClick={() => setSelectedService(svc)}
                  style={{
                    border: '1px solid #f0f0f0', borderRadius: 14, background: 'white',
                    padding: 12, cursor: 'pointer'
                  }}
                >
                  <div style={{ position: 'relative', marginBottom: 10 }}>
                    <div style={{
                      width: '100%', aspectRatio: '1',
                      background: '#F7F7F7', borderRadius: 12,
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <Icon size={36} color={svc.color} />
                    </div>
                    <div style={{
                      position: 'absolute', top: 8, left: 8,
                      background: '#61DAFB', color: 'white',
                      fontSize: 11, fontWeight: 800, borderRadius: 6, padding: '4px 8px'
                    }}>
                      검증
                    </div>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 800, minHeight: 20 }}>{svc.title}</div>
                  <div style={{ fontSize: 12, color: '#777', marginTop: 4, minHeight: 16 }}>{svc.description}</div>
                  <div style={{
                    marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                  }}>
                    <div style={{ fontSize: 13, fontWeight: 900, color: '#2D6373' }}>{svc.price}</div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <span style={{
                        fontSize: 11, borderRadius: 999, padding: '4px 8px',
                        background: '#E8F9FF', color: '#2D6373', fontWeight: 800
                      }}>견적 비교</span>
                    </div>
                  </div>
                </div>
              );
            })
          ]
        ))}
    </div>
  </div>
)}


      {/* 서비스 상세 화면 */}
      {selectedService && !showQuoteModal && (
        <div style={{ minHeight: '100vh', backgroundColor: 'white' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button onClick={() => setSelectedService(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={24} color="#333" />
            </button>
            <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>{selectedService.title}</h2>
          </div>

          <div style={{ padding: '24px 20px' }}>
            <div style={{ backgroundColor: '#f5f5f5', borderRadius: '16px', padding: '32px', textAlign: 'center', marginBottom: '24px' }}>
              {React.createElement(selectedService.icon, { size: 64, color: selectedService.color })}
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>{selectedService.title}</h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.6' }}>{selectedService.description}</p>
            </div>

            <div style={{ backgroundColor: '#F7F7F7', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
              <div style={{ fontSize: '13px', color: '#666', marginBottom: '4px' }}>참고 가격</div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#2D6373' }}>{selectedService.price}</div>
            </div>

            {/* 단체주문 토글 */}
            <div style={{ backgroundColor: '#E8F9FF', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Users size={20} color="#2D6373" />
                  <span style={{ fontSize: '15px', fontWeight: '600', color: '#2D6373' }}>단체주문 모드</span>
                </div>
                <button
                  onClick={() => setGroupMode(!groupMode)}
                  style={{
                    width: '48px',
                    height: '26px',
                    backgroundColor: groupMode ? '#61DAFB' : '#ccc',
                    borderRadius: '13px',
                    border: 'none',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                >
                  <div style={{
                    width: '22px',
                    height: '22px',
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    position: 'absolute',
                    top: '2px',
                    left: groupMode ? '24px' : '2px',
                    transition: 'left 0.3s'
                  }} />
                </button>
              </div>
              <div style={{ fontSize: '13px', color: '#666' }}>학생회/동아리 주문용</div>
            </div>

            <button
              onClick={() => setShowQuoteModal(true)}
              style={{ width: '100%', backgroundColor: '#61DAFB', color: 'white', border: 'none', borderRadius: '12px', padding: '16px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}
            >
              견적 요청
            </button>
          </div>
        </div>
      )}

      {/* 견적 요청 모달 - 너무 길어서 필수 부분만 */}
      {showQuoteModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'white', zIndex: 1000, maxWidth: '390px', margin: '0 auto' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button onClick={() => setShowQuoteModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={24} color="#333" />
            </button>
            <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>견적 요청</h2>
          </div>

          <div style={{ padding: '24px 20px', overflowY: 'auto', height: 'calc(100vh - 140px)' }}>
            {/* 템플릿 드롭다운 */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>템플릿</label>
              <select onChange={(e) => { if (e.target.value) applyPreset(e.target.value); }} style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '15px', backgroundColor: '#F7F7F7' }}>
                <option value="">선택</option>
                <option value="단체티 기본(50벌)">단체티 50벌</option>
                <option value="간식행사 100인">간식 100인</option>
                <option value="원룸 청소">원룸 청소</option>
              </select>
            </div>

            {/* 기본 정보 입력 필드들 */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>이름</label>
              <input type="text" value={quoteForm.name} onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '15px' }} placeholder="이름" />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>연락처</label>
              <input type="tel" value={quoteForm.phone} onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '15px' }} placeholder="010-0000-0000" />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>주소</label>
              <input type="text" value={quoteForm.address} onChange={(e) => setQuoteForm({ ...quoteForm, address: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '15px' }} placeholder="주소" />
            </div>

            {/* 예산 상한 */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>예산 상한</label>
              <input type="text" value={quoteForm.maxBudget} onChange={(e) => setQuoteForm({ ...quoteForm, maxBudget: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '15px' }} placeholder="300000" />
              <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>예산내 배지 표시됩니다</div>
            </div>

            {/* 날짜/시간 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>날짜</label>
                <input type="date" value={quoteForm.date} onChange={(e) => setQuoteForm({ ...quoteForm, date: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '15px' }} />
                {quoteForm.date && checkScheduleConflict(quoteForm.date) && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px', fontSize: '12px', color: '#F59E0B' }}>
                    <AlertCircle size={14} />
                    <span>일정 겹침</span>
                  </div>
                )}
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>시간</label>
                <input type="time" value={quoteForm.time} onChange={(e) => setQuoteForm({ ...quoteForm, time: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '15px' }} />
              </div>
            </div>

            {/* 단체주문 섹션 */}
            {groupMode && (
              <div style={{ backgroundColor: '#E8F9FF', borderRadius: '12px', padding: '16px', marginBottom: '20px' }}>
                <div style={{ fontSize: '15px', fontWeight: '700', marginBottom: '12px', color: '#2D6373' }}>단체주문 정보</div>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>사이즈</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                    {Object.keys(groupOrder.sizes).map(size => (
                      <div key={size}>
                        <label style={{ fontSize: '12px', color: '#666' }}>{size}</label>
                        <input type="number" min="0" value={groupOrder.sizes[size]} onChange={(e) => setGroupOrder({ ...groupOrder, sizes: { ...groupOrder.sizes, [size]: parseInt(e.target.value) || 0 } })} style={{ width: '100%', padding: '8px', border: '1px solid #e0e0e0', borderRadius: '6px', fontSize: '14px' }} />
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>인원</label>
                  <input type="text" value={groupOrder.headcount} onChange={(e) => setGroupOrder({ ...groupOrder, headcount: e.target.value })} placeholder="50명" style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '6px', fontSize: '14px' }} />
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>장소</label>
                  <input type="text" value={groupOrder.eventPlace} onChange={(e) => setGroupOrder({ ...groupOrder, eventPlace: e.target.value })} placeholder="학교" style={{ width: '100%', padding: '10px', border: '1px solid #e0e0e0', borderRadius: '6px', fontSize: '14px' }} />
                </div>
              </div>
            )}

            {/* 요청사항 */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>요청사항</label>
              <textarea value={quoteForm.details} onChange={(e) => setQuoteForm({ ...quoteForm, details: e.target.value })} style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '15px', minHeight: '120px', resize: 'vertical' }} placeholder="상세 요청" />
            </div>

            {/* 파일 첨부 */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>첨부</label>
              <input type="file" multiple accept="image/*,application/pdf" onChange={(e) => setAttachments(Array.from(e.target.files))} style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '14px' }} />
              {attachments.length > 0 && (
                <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {attachments.map((file, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#F7F7F7', padding: '8px 12px', borderRadius: '8px', fontSize: '12px' }}>
                      {file.type.startsWith('image/') ? <ImageIcon size={14} /> : <FileText size={14} />}
                      <span>{file.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ padding: '16px 20px', borderTop: '1px solid #f0f0f0' }}>
            <button onClick={handleQuoteSubmit} style={{ width: '100%', backgroundColor: '#61DAFB', color: 'white', border: 'none', borderRadius: '12px', padding: '16px', fontSize: '16px', fontWeight: '700', cursor: 'pointer' }}>
              견적 요청
            </button>
          </div>
        </div>
      )}

      {/* 성공 모달 */}
      {showSuccessModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '32px 24px', maxWidth: '320px', width: '100%', textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', backgroundColor: '#E8F9FF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <CheckCircle size={32} color="#61DAFB" />
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>완료</h3>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>곧 견적서가 도착합니다</p>
            <button onClick={handleSuccessModalClose} style={{ width: '100%', backgroundColor: '#61DAFB', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>
              확인
            </button>
          </div>
        </div>
      )}

      {/* 내 견적 탭 - 비교 모드 포함 */}
      {activeTab === 'profile' && !showQuoteDetail && (
        <div style={{ minHeight: '100vh', paddingBottom: '80px', backgroundColor: 'white' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', margin: 0 }}>내 견적</h2>
            {quotes.length > 0 && (
              <button onClick={() => setCompareMode(!compareMode)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', backgroundColor: compareMode ? '#61DAFB' : '#F7F7F7', color: compareMode ? 'white' : '#666', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                <Package size={16} />
                {compareMode ? '카드' : '비교'}
              </button>
            )}
          </div>

          <div style={{ padding: '20px' }}>
            {quotes.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <Clipboard size={48} color="#ccc" style={{ margin: '0 auto 16px' }} />
                <p style={{ fontSize: '15px', color: '#999' }}>견적 없음</p>
              </div>
            ) : compareMode ? (
              // 비교 테이블
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#F7F7F7' }}>
                      <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '700', borderBottom: '2px solid #e0e0e0' }}>업체</th>
                      <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '700', borderBottom: '2px solid #e0e0e0' }}>가격</th>
                      <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '700', borderBottom: '2px solid #e0e0e0' }}>평점</th>
                      <th style={{ padding: '12px 8px', textAlign: 'left', fontWeight: '700', borderBottom: '2px solid #e0e0e0' }}>예산</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotes.map(quote => (
                      <tr key={quote.id} onClick={() => { setSelectedQuote(quote); setShowQuoteDetail(true); }} style={{ cursor: 'pointer', borderBottom: '1px solid #f0f0f0' }}>
                        <td style={{ padding: '12px 8px', fontWeight: '600' }}>{quote.partnerName}</td>
                        <td style={{ padding: '12px 8px', color: '#2D6373', fontWeight: '700' }}>{quote.quotePrice}</td>
                        <td style={{ padding: '12px 8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Star size={12} color="#FFB800" fill="#FFB800" />
                            {quote.partnerRating}
                          </div>
                        </td>
                        <td style={{ padding: '12px 8px' }}>
                          {quote.isWithinBudget && (
                            <span style={{ backgroundColor: '#E8F9FF', color: '#2D6373', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' }}>
                              예산내
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              // 카드 뷰
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {quotes.map(quote => (
                  <div key={quote.id} onClick={() => { setSelectedQuote(quote); setShowQuoteDetail(true); }} style={{ backgroundColor: 'white', border: '1px solid #f0f0f0', borderRadius: '12px', padding: '16px', cursor: 'pointer', position: 'relative' }}>
                    {quote.isWithinBudget && (
                      <div style={{ position: 'absolute', top: '12px', right: '12px', backgroundColor: '#E8F9FF', color: '#2D6373', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' }}>
                        예산내 💰
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>{quote.partnerName}</div>
                        <div style={{ fontSize: '13px', color: '#666' }}>{quote.service}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: '20px', fontWeight: '700', color: '#2D6373', marginBottom: '8px' }}>{quote.quotePrice}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#666' }}>
                      <Star size={14} color="#FFB800" fill="#FFB800" />
                      <span>{quote.partnerRating} ({quote.partnerReviews})</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 견적 상세 화면 - ICS + 채팅 */}
      {showQuoteDetail && selectedQuote && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'white', zIndex: 1000, maxWidth: '390px', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button onClick={() => { setShowQuoteDetail(false); setSelectedQuote(null); }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={24} color="#333" />
            </button>
            <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0 }}>견적 상세</h2>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px' }}>
            {/* 업체 정보 */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <div style={{ fontSize: '20px', fontWeight: '700' }}>{selectedQuote.partnerName}</div>
                {selectedQuote.isWithinBudget && (
                  <span style={{ backgroundColor: '#E8F9FF', color: '#2D6373', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' }}>
                    예산내 💰
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Star size={16} color="#FFB800" fill="#FFB800" />
                <span style={{ fontSize: '14px', fontWeight: '600' }}>{selectedQuote.partnerRating}</span>
                <span style={{ fontSize: '13px', color: '#666' }}>({selectedQuote.partnerReviews})</span>
              </div>
              <div style={{ fontSize: '14px', color: '#666', backgroundColor: '#F7F7F7', padding: '12px', borderRadius: '8px' }}>
                {selectedQuote.partnerDescription}
              </div>
            </div>

            {/* 견적 금액 */}
            <div style={{ backgroundColor: '#F7F7F7', borderRadius: '12px', padding: '20px', marginBottom: '24px' }}>
              <div style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>견적</div>
              <div style={{ fontSize: '28px', fontWeight: '700', color: '#2D6373' }}>{selectedQuote.quotePrice}</div>
            </div>

            {/* 요청사항 */}
            {selectedQuote.details && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>요청</h4>
                <div style={{ backgroundColor: '#F7F7F7', borderRadius: '12px', padding: '16px', fontSize: '14px', color: '#333', whiteSpace: 'pre-wrap' }}>
                  {selectedQuote.details}
                </div>
              </div>
            )}

            {/* 첨부파일 */}
            {selectedQuote.attachments && selectedQuote.attachments.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>첨부</h4>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  {selectedQuote.attachments.map((file, idx) => (
                    <div key={idx}>
                      {file.url ? (
                        <img src={file.url} alt={file.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #f0f0f0' }} />
                      ) : (
                        <div style={{ width: '80px', height: '80px', backgroundColor: '#F7F7F7', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                          <FileText size={24} color="#666" />
                          <span style={{ fontSize: '10px', color: '#666', padding: '0 4px' }}>{file.name.substring(0, 10)}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 문의 내역 */}
            {selectedQuote.messages && selectedQuote.messages.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>문의</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
                  {selectedQuote.messages.map(msg => (
                    <div key={msg.id} style={{ display: 'flex', justifyContent: msg.role === 'me' ? 'flex-end' : 'flex-start' }}>
                      <div style={{ maxWidth: '70%', padding: '10px 14px', borderRadius: '12px', backgroundColor: msg.role === 'me' ? '#61DAFB' : '#F7F7F7', color: msg.role === 'me' ? 'white' : '#333' }}>
                        <div style={{ fontSize: '14px', marginBottom: '4px' }}>{msg.text}</div>
                        <div style={{ fontSize: '11px', opacity: 0.7 }}>{msg.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ICS 다운로드 */}
            <button onClick={() => downloadIcs(selectedQuote)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px', backgroundColor: '#F7F7F7', color: '#2D6373', border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', marginBottom: '16px' }}>
              <Download size={18} />
              캘린더 추가
            </button>
          </div>

          {/* 채팅 입력 */}
          <div style={{ borderTop: '1px solid #f0f0f0', padding: '12px 20px', backgroundColor: 'white' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                placeholder="문의..."
                style={{ flex: 1, padding: '10px 14px', border: '1px solid #e0e0e0', borderRadius: '20px', fontSize: '14px', outline: 'none' }}
              />
              <button onClick={handleSendMessage} style={{ width: '40px', height: '40px', backgroundColor: '#61DAFB', color: 'white', border: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <Send size={18} />
              </button>
            </div>
          </div>

          {/* 수락/거절 버튼 */}
          {selectedQuote.status === 'received' && (
            <div style={{ padding: '16px 20px', borderTop: '1px solid #f0f0f0', display: 'flex', gap: '12px', backgroundColor: 'white' }}>
              <button onClick={handleRejectQuote} style={{ flex: 1, backgroundColor: 'white', color: '#666', border: '1px solid #e0e0e0', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>
                거절
              </button>
              <button onClick={handleAcceptQuote} style={{ flex: 1, backgroundColor: '#61DAFB', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>
                수락
              </button>
            </div>
          )}
        </div>
      )}

      {/* 수락 모달 */}
      {showAcceptModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '32px 24px', maxWidth: '320px', width: '100%', textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', backgroundColor: '#E8F9FF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <CheckCircle size={32} color="#2D6373" />
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>수락 완료</h3>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>곧 연락드립니다</p>
            <button onClick={handleAcceptModalClose} style={{ width: '100%', backgroundColor: '#61DAFB', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>
              확인
            </button>
          </div>
        </div>
      )}

      {/* 거절 모달 */}
      {showRejectModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '32px 24px', maxWidth: '320px', width: '100%', textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', backgroundColor: '#FFEBEE', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <X size={32} color="#C62828" />
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '12px' }}>거절</h3>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>다른 견적 확인</p>
            <button onClick={handleRejectModalClose} style={{ width: '100%', backgroundColor: '#666', color: 'white', border: 'none', borderRadius: '12px', padding: '14px', fontSize: '15px', fontWeight: '700', cursor: 'pointer' }}>
              확인
            </button>
          </div>
        </div>
      )}

      {/* 마이페이지 - 캠퍼스 인증 */}
      {activeTab === 'mypage' && (
        <div style={{ minHeight: '100vh', paddingBottom: '80px', backgroundColor: '#F7F7F7' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', backgroundColor: 'white' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', margin: 0 }}>마이</h2>
          </div>

          {/* 프로필 */}
          <div style={{ backgroundColor: 'white', padding: '24px 20px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <div style={{ width: '64px', height: '64px', backgroundColor: '#E8F9FF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={32} color="#2D6373" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '18px', fontWeight: '700' }}>사용자</span>
                  {isCampusVerified && (
                    <span style={{ backgroundColor: '#E8F9FF', color: '#2D6373', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700' }}>
                      캠퍼스
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '13px', color: '#666' }}>user@example.com</div>
              </div>
            </div>
          </div>

          {/* 캠퍼스 인증 */}
          <div style={{ backgroundColor: 'white', padding: '20px', marginBottom: '12px' }}>
            <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>캠퍼스 인증</div>
            {!isCampusVerified ? (
              <>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>대학 이메일 인증</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="email"
                    value={campusEmail}
                    onChange={(e) => setCampusEmail(e.target.value)}
                    placeholder="abc@kmu.ac.kr"
                    style={{ flex: 1, padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '14px', outline: 'none' }}
                  />
                  <button
                    onClick={verifyCampusEmail}
                    style={{ padding: '12px 20px', backgroundColor: '#61DAFB', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    인증
                  </button>
                </div>
              </>
            ) : (
              <div style={{ padding: '16px', backgroundColor: '#E8F9FF', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle size={20} color="#2D6373" />
                <span style={{ fontSize: '14px', color: '#2D6373', fontWeight: '600' }}>{campusEmail} 인증완료</span>
              </div>
            )}
          </div>

              {/* DEMO 툴박스 */}
    <div style={{ backgroundColor: 'white', padding: '20px', marginBottom: '12px' }}>
      <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>데모 툴</div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <button onClick={simulateIncomingQuote} style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #e0e0e0', background: '#F7F7F7', cursor: 'pointer', fontWeight: 700 }}>
          새 견적 1건 받기
        </button>
        <button onClick={() => setShowNotifications(true)} style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #e0e0e0', background: '#F7F7F7', cursor: 'pointer', fontWeight: 700 }}>
          알림 패널 열기
        </button>
        <button onClick={resetDemoQuotes} style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #e0e0e0', background: '#fff1f2', cursor: 'pointer', fontWeight: 700, color: '#C62828' }}>
          더미 견적 초기화
        </button>
      </div>
      <div style={{ fontSize: 12, color: '#999', marginTop: 8 }}>
        * 초기화 후 새로고침하면 기본 DEMO 견적 3건이 다시 채워집니다.
      </div>
    </div>


          {/* 통계 */}
          <div style={{ backgroundColor: 'white', padding: '20px', marginBottom: '12px' }}>
            <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>통계</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#F7F7F7', borderRadius: '12px' }}>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#2D6373', marginBottom: '4px' }}>{quotes.length}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>견적</div>
              </div>
              <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#F7F7F7', borderRadius: '12px' }}>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#2D6373', marginBottom: '4px' }}>{quotes.filter(q => q.status === 'accepted').length}</div>
                <div style={{ fontSize: '12px', color: '#666' }}>진행</div>
              </div>
              <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#F7F7F7', borderRadius: '12px' }}>
                <div style={{ fontSize: '20px', fontWeight: '700', color: '#2D6373', marginBottom: '4px' }}>0</div>
                <div style={{ fontSize: '12px', color: '#666' }}>완료</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 하단 네비게이션 */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: '390px', margin: '0 auto', backgroundColor: 'white', borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-around', padding: '12px 0 20px', zIndex: 100 }}>
        <button onClick={() => setActiveTab('home')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', color: activeTab === 'home' ? '#2D6373' : '#999', fontSize: '11px', fontWeight: '500' }}>
          <Home size={24} />
          <span>홈</span>
        </button>
        <button onClick={() => setActiveTab('categories')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', color: activeTab === 'categories' ? '#2D6373' : '#999', fontSize: '11px', fontWeight: '500' }}>
          <Menu size={24} />
          <span>카테고리</span>
        </button>
        <button onClick={() => setActiveTab('profile')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', color: activeTab === 'profile' ? '#2D6373' : '#999', fontSize: '11px', fontWeight: '500' }}>
          <Clipboard size={24} />
          <span>내견적</span>
        </button>
        <button onClick={() => setActiveTab('mypage')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', color: activeTab === 'mypage' ? '#2D6373' : '#999', fontSize: '11px', fontWeight: '500' }}>
          <User size={24} />
          <span>마이</span>
        </button>
      </div>
    </div>
  );
}
