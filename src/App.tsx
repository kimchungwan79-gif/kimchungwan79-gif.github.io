/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Globe, 
  Flame, 
  Leaf, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  TrendingUp, 
  ChevronRight, 
  Upload, 
  CheckCircle, 
  Award, 
  Map, 
  Users, 
  Heart, 
  Compass, 
  RefreshCw, 
  ExternalLink,
  ChevronDown
} from "lucide-react";
import { PROFILE_DATA, VALUES_DATA, EXPERIENCE_TIMELINE, ACHIEVEMENTS, COMMODITY_INITIALS, CommodityItem } from "./data";
import globalTradeBg from "./assets/images/global_trade_bg_1781086463017.png";

export default function App() {
  // State for active tab in achievement/project list
  const [activeCategory, setActiveCategory] = useState<"all" | "trading" | "green" | "glob_net">("all");
  
  // State for raw material (commodity) interactive simulator
  const [commodities, setCommodities] = useState<CommodityItem[]>(COMMODITY_INITIALS);
  const [selectedCommodity, setSelectedCommodity] = useState<CommodityItem>(COMMODITY_INITIALS[0]);
  const [isTickRefreshed, setIsTickRefreshed] = useState(false);

  // Stats / Global Shipping simulation state
  const [shippingRoutePoints, setShippingRoutePoints] = useState(0);
  const [connectedHubs, setConnectedHubs] = useState<string[]>([]);
  const [simulationMessage, setSimulationMessage] = useState("아시아-유럽 자원 라인을 연결하여 글로벌 공급망을 구축하세요.");

  // Profile Custom Image uploading/previewing states
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);
  
  // Contact Form States
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [descInput, setDescInput] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Simulated live ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setCommodities(prev => 
        prev.map(c => {
          // slight random change
          const percentChange = (Math.random() - 0.48) * 0.8; 
          const delta = c.price * (percentChange / 100);
          const newPrice = Number((c.price + delta).toFixed(c.price > 1000 ? 0 : 2));
          const totalChange = Number((((newPrice - COMMODITY_INITIALS.find(i => i.name === c.name)!.price) / COMMODITY_INITIALS.find(i => i.name === c.name)!.price) * 100).toFixed(2));
          return {
            ...c,
            price: newPrice,
            change: totalChange,
            trend: totalChange >= 0 ? "up" as const : "down" as const
          };
        })
      );
      setIsTickRefreshed(true);
      setTimeout(() => setIsTickRefreshed(false), 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Update selected commodity details dynamically
  useEffect(() => {
    const current = commodities.find(c => c.name === selectedCommodity.name);
    if (current) {
      setSelectedCommodity(current);
    }
  }, [commodities]);

  // Handle Photo upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle shipping hub click
  const availableHubs = [
    { id: "Jakarta", name: "자카르타 (인도네시아) - 니켈 광산", icon: "🇮🇩", coords: "top-[78%] left-[45%]" },
    { id: "Seoul", name: "서울 (대한민국) - LX 상사 HQ", icon: "🇰🇷", coords: "top-[42%] left-[58%]" },
    { id: "Singapore", name: "싱가포르 - 글로벌 유통 허브", icon: "🇸🇬", coords: "top-[70%] left-[40%]" },
    { id: "London", name: "런던 (영국) - LME 시황 분석소", icon: "🇬🇧", coords: "top-[25%] left-[12%]" },
    { id: "NewYork", name: "뉴욕 (미국) - 원석 거래 위원회", icon: "🇺🇸", coords: "top-[32%] left-[82%]" }
  ];

  const toggleHubConnection = (hub: { id: string; name: string; icon: string }) => {
    if (connectedHubs.includes(hub.id)) {
      setConnectedHubs(prev => prev.filter(h => h !== hub.id));
      setSimulationMessage(`지점과 허브 연결이 끊어졌습니다.`);
    } else {
      const newConnected = [...connectedHubs, hub.id];
      setConnectedHubs(newConnected);
      setShippingRoutePoints(prev => prev + 100);
      
      // Dynamic logic messages
      if (newConnected.includes("Seoul") && newConnected.includes("Jakarta")) {
        setSimulationMessage("🎉 서울 본사와 인도네시아 니켈 핵심 광산 간의 다이렉트 자원 수급선이 확립되었습니다!");
      } else if (newConnected.includes("Seoul") && newConnected.includes("London")) {
        setSimulationMessage("📈 런던 금속거래소(LME) 원격 시황 분석 채널을 확보했습니다. 시황 리스크 방어 가동 시작!");
      } else {
        setSimulationMessage(`👍 ${hub.name} 허브를 글로벌 루트로 연결했습니다! 공급 지수가 향상됩니다.`);
      }
    }
  };

  // Submit contact message
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput || !emailInput || !descInput) {
      alert("모든 필드를 기입해 주시기 바랍니다.");
      return;
    }
    setIsSent(true);
    setToastMessage(`감사합니다, ${nameInput}님! 전송해주신 메시지가 김충완 실무자에게 전달되었습니다.`);
    setTimeout(() => {
      setIsSent(false);
      setNameInput("");
      setEmailInput("");
      setDescInput("");
    }, 5000);
  };

  // Filter achievements
  const filteredAchievements = ACHIEVEMENTS.filter(ach => {
    if (activeCategory === "all") return true;
    return ach.category === activeCategory;
  });

  return (
    <div className="bg-[#fdfdfd] text-[#1a1a1a] font-sans overflow-x-hidden min-h-screen selection:bg-[#E11D48] selection:text-white pb-16">
      
      {/* Dynamic Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#000" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      {/* Soft crimson background accent glow */}
      <div className="absolute -right-20 -top-20 w-[600px] h-[600px] bg-[#E11D48] opacity-[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* Corporate Accent Header Line */}
      <div className="w-full h-1.5 bg-[#E11D48] z-50 sticky top-0" />

      {/* Navigation Header */}
      <nav className="sticky top-1.5 backdrop-blur-md bg-[#fdfdfd]/80 border-b border-gray-100 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {/* LX-inspired Monogram Icon */}
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-black tracking-tighter text-[#E11D48] font-display">LX</span>
              <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">INTERNATIONAL</span>
            </div>
            <div className="h-4 w-[1px] bg-gray-200" />
            <div className="text-xs text-gray-500 font-medium font-display">KIM CHUNG WAN</div>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#about" className="text-gray-500 hover:text-[#E11D48] transition-colors">프로필</a>
            <a href="#market" className="text-gray-500 hover:text-[#E11D48] transition-colors">시장 지표</a>
            <a href="#experience" className="text-gray-500 hover:text-[#E11D48] transition-colors">경력 사항</a>
            <a href="#achievements" className="text-gray-500 hover:text-[#E11D48] transition-colors">핵심 성과</a>
            <a href="#map-section" className="text-gray-500 hover:text-[#E11D48] transition-colors">글로벌 무역망</a>
            <a href="#contact" className="px-4 py-2 border border-[#E11D48]/30 rounded text-[#E11D48] hover:bg-[#E11D48] hover:text-white transition-all duration-300 font-display text-xs tracking-wider">CONTACT</a>
          </div>

          <a href="#contact" className="md:hidden text-[10px] px-2.5 py-1.5 bg-[#E11D48] text-white rounded font-bold tracking-wider uppercase">
            CONTACT
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-12 pb-20 px-4 md:px-8 overflow-hidden" id="about">
        
        {/* Company Background Vibe: Simple elegant overlay */}
        <div className="absolute inset-0 z-0 opacity-10 hover:opacity-[0.14] transition-opacity duration-700 pointer-events-none">
          <img 
            src={globalTradeBg} 
            alt="LX International Trading Paths" 
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fdfdfd] via-[#fdfdfd]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fdfdfd] via-transparent to-[#fdfdfd]" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Tag Badge */}
            <div className="inline-flex items-center space-x-2 bg-[#E11D48]/10 border border-[#E11D48]/20 rounded-full px-3.5 py-1.5 w-fit">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E11D48] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E11D48]"></span>
              </span>
              <span className="text-[11px] font-bold text-[#E11D48] uppercase tracking-widest font-mono">
                LX International · Senior Specialist
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-[#1a1a1a] leading-tight">
              세계를 조율하며,<br className="hidden md:block"/> 
              지속 가능한 미래를 연결하는 <br className="md:hidden" />
              <span className="block mt-2 font-bold text-[#E11D48]">
                비즈니스 개척자 김충완
              </span>
            </h1>

            <p className="text-base md:text-lg text-gray-500 leading-relaxed max-w-2xl">
              {PROFILE_DATA.introText}
            </p>

            {/* Quick stats grid */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-100 max-w-xl">
              <div>
                <p className="text-xs text-gray-400 font-mono tracking-wider">CAREER</p>
                <p className="text-xl md:text-2xl font-bold text-[#1a1a1a] mt-1">18+ Years</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-mono tracking-wider">GLOBAL NET</p>
                <p className="text-xl md:text-2xl font-bold text-[#1a1a1a] mt-1">20+ Stations</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-mono tracking-wider">SPECIALTY</p>
                <p className="text-xl md:text-2xl font-bold text-[#1a1a1a] mt-1">Nickel & Green</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 items-center pt-2">
              <a 
                href="#contact" 
                className="px-6 py-3.5 bg-[#E11D48] hover:bg-[#c2143b] text-white rounded font-bold shadow-sm shadow-[#E11D48]/10 hover:shadow-[#E11D48]/25 transform hover:-translate-y-0.5 transition-all duration-300 flex items-center space-x-2 text-sm tracking-wide"
              >
                <span>비즈니스 제안 및 커피챗</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a 
                href="#experience" 
                className="px-6 py-3.5 border border-gray-200 hover:border-gray-400 text-gray-600 hover:text-gray-900 rounded font-medium transition-all text-sm"
              >
                실적 타임라인 확인
              </a>
            </div>
          </div>

          {/* Hero Right Visual Column: Business card styled in Clean Minimalism */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center">
            
            <div className="relative w-full max-w-sm rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
              
              {/* Card subtle glow accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#E11D48]/5 rounded-full blur-2xl pointer-events-none group-hover:bg-[#E11D48]/10 transition-all duration-500" />
              
              {/* LX Logo background watermarked (extremely subtle watermark in light theme) */}
              <div className="absolute -bottom-8 -right-8 text-gray-100 font-black text-8xl tracking-tighter select-none font-display pointer-events-none">
                LX
              </div>

              {/* Card User Photo Frame with Interactive local Upload Fallback */}
              <div className="relative w-full aspect-square md:aspect-[4/3] rounded-xl overflow-hidden bg-gray-50 mb-5 border border-gray-100 group/img">
                
                {uploadedPhotoUrl ? (
                  <img 
                    src={uploadedPhotoUrl} 
                    alt="김충완 프로필" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-103"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  // Fallback: A clean, creative photo container inside minimalist card frame
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-gray-50 to-gray-100/60 group-hover:from-gray-100/80 transition-all">
                    {/* The image is available in the prompt */}
                    <img 
                      src="/assets/uploaded_image_0.png" 
                      alt="김충완" 
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      referrerPolicy="no-referrer"
                    />

                    {/* Creative Drawing / Upload Hint when image not found / showing the custom state */}
                    <div className="z-10 flex flex-col items-center pointer-events-none px-4">
                      <div className="w-14 h-14 rounded-full bg-[#E11D48]/10 flex items-center justify-center text-[#E11D48] mb-3">
                        <Users className="w-7 h-7" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800">동료들과의 활력넘치는 열정 사진</p>
                      <p className="text-xs text-gray-400 mt-1.5 leading-snug">
                        동료들과 함께 치어스! <br/>
                        김충완 님의 열정 가득한 회식 사진이 여기에 탑재되었습니다.
                      </p>
                    </div>
                  </div>
                )}

                {/* Upload Action overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 flex flex-col items-center justify-center transition-all duration-300">
                  <Upload className="w-8 h-8 text-white mb-2" />
                  <p className="text-xs font-semibold text-white">새로운 미팅/프로필 사진 업로드</p>
                  <p className="text-[10px] text-gray-200 mt-0.5">클릭하여 이미지 파일 교체 가능</p>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handlePhotoUpload} 
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              {/* Personal Details */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">{PROFILE_DATA.name}</h3>
                  <p className="text-xs text-gray-450 font-mono tracking-wide mt-0.5">{PROFILE_DATA.englishName}</p>
                </div>
                <div className="px-2.5 py-1 bg-gray-50 rounded text-[10px] tracking-wider text-gray-500 font-bold border border-gray-100">
                  PM GROUP
                </div>
              </div>

              <div className="mt-4 space-y-2.5 pt-4 border-t border-gray-100 text-xs text-gray-600">
                <div className="flex items-center">
                  <Briefcase className="w-4 h-4 text-[#E11D48] mr-2.5 shrink-0" />
                  <span>{PROFILE_DATA.company} · {PROFILE_DATA.department}</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 text-[#E11D48] mr-2.5 shrink-0" />
                  <a href={`mailto:${PROFILE_DATA.email}`} className="hover:underline hover:text-[#E11D48]">{PROFILE_DATA.email}</a>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 text-[#E11D48] mr-2.5 shrink-0" />
                  <span className="truncate">{PROFILE_DATA.location}</span>
                </div>
              </div>

              {/* Photo tag highlighting their uploaded photo */}
              <div className="mt-4 bg-gray-50 rounded-lg p-2.5 border border-dashed border-gray-200 text-center">
                <p className="text-[11px] text-gray-600 inline-flex items-center gap-1.5 font-medium justify-center">
                  <Heart className="w-3.5 h-3.5 text-[#E11D48] fill-current" />
                  "팀의 즐거운 에너지가 최고의 실적을 창조합니다."
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center space-y-1 z-10 pointer-events-none">
          <span className="text-[11px] text-gray-450 tracking-wider font-mono">SCROLL BREEZE</span>
          <ChevronDown className="w-4 h-4 text-gray-400 animate-bounce" />
        </div>
      </section>

      {/* Core Philosophies & Values (Bento style) */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 relative border-t border-gray-100">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-[#E11D48] uppercase tracking-widest font-mono">Core Values</h2>
          <p className="text-2xl md:text-3xl font-light mt-2 text-[#1a1a1a]">김충완이 비즈니스를 움직이는 <span className="font-bold">세 가지 원동력</span></p>
          <div className="w-12 h-1 bg-[#E11D48] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VALUES_DATA.map((val, idx) => {
            const IconComponent = val.iconName === "Globe" ? Globe : val.iconName === "Flame" ? Flame : Leaf;
            return (
              <motion.div 
                key={val.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border border-gray-100 p-8 rounded-2xl relative overflow-hidden group hover:border-[#E11D48]/20 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                {/* Visual back glow */}
                <div className="absolute -top-10 -left-10 w-28 h-28 bg-[#E11D48]/5 rounded-full blur-2xl group-hover:bg-[#E11D48]/10 transition-all pointer-events-none" />

                <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-150 flex items-center justify-center mb-6 group-hover:border-[#E11D48]/30 group-hover:bg-[#E11D48]/10 transition-all">
                  <IconComponent className="w-6 h-6 text-[#E11D48]" />
                </div>

                <h3 className="text-lg font-bold text-[#1a1a1a] mb-1 group-hover:text-[#E11D48] transition-colors">{val.title}</h3>
                <p className="text-xs text-gray-400 font-mono tracking-wider mb-4">{val.subtitle}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{val.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Philosophy Callout containing details */}
        <div className="mt-12 bg-gradient-to-r from-gray-50 via-white to-gray-50 border border-gray-100 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="space-y-2 max-w-3xl">
            <h4 className="text-[#E11D48] text-xs font-bold font-mono tracking-wider">PHILOSOPHY STATEMENT</h4>
            <p className="text-sm md:text-base text-gray-600 italic leading-relaxed">
              "{PROFILE_DATA.detailedIntro}"
            </p>
          </div>
          <div className="shrink-0 flex items-center space-x-2 text-xs font-bold text-white bg-[#E11D48] hover:bg-[#c2143b] px-4 py-2.5 rounded shadow-sm transition-all">
            <span>현장에 답이 있다</span>
            <Compass className="w-4 h-4 text-white" />
          </div>
        </div>
      </section>

      {/* Commodity Market Intelligence Tracker Widget (Dynamic Value for a Trader!) */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 lg:py-20" id="market">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Market Text Left */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-[#E11D48] tracking-widest uppercase font-mono">Market Intelligence</span>
              <h2 className="text-2xl md:text-3xl font-light text-[#1a1a1a] leading-tight">
                원자재 <span className="font-bold text-[#1a1a1a]">실시간 모니터링 데스크</span>
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                김충완 주무분야인 니켈, 원탄, 원유 등 실시간 금속거래 시황 연동 시뮬레이터입니다. 완벽한 시장 분석과 딜 타이밍 포착을 위해 연계된 종합 리포트 화면을 제공합니다.
              </p>
            </div>

            {/* Simulated Live Alert notification */}
            <div className="mt-6 md:mt-0 p-4 bg-gray-50 border border-gray-100 rounded-xl space-y-2">
              <div className="flex items-center space-x-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-emerald-600">시황 분석 엔진 정상 작동 중</span>
              </div>
              <p className="text-xs text-gray-500">
                LME(런던금속거래소) 최신 틱 수신: <span className="font-mono text-gray-700">4초 간격 자동 헷징 반영</span>
              </p>
            </div>
          </div>

          {/* Dynamic Interactive Layout Right */}
          <div className="lg:col-span-8 bg-white border border-gray-100 p-6 rounded-2xl relative shadow-sm">
            
            {/* Table Header with mini dynamic animation */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-[#E11D48]" />
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">LX Real-Time Commodity Index</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`text-[9px] uppercase font-mono text-gray-400 px-2 py-0.5 rounded bg-gray-50 border border-gray-100 transition-all duration-300 ${isTickRefreshed ? "text-[#E11D48]" : ""}`}>
                  {isTickRefreshed ? "• LIVE TICK RECEIVE •" : "STANDBY"}
                </span>
                <button 
                  onClick={() => {
                    const sample = [...commodities];
                    sample[0].price += 150;
                    setCommodities(sample);
                  }}
                  className="p-1 px-2.5 bg-[#E11D48]/5 hover:bg-[#E11D48]/10 border border-[#E11D48]/20 rounded text-xs text-[#E11D48] transition-all flex items-center space-x-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>수동 갱신</span>
                </button>
              </div>
            </div>

            {/* Commodity grid lists */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 mb-6">
              {commodities.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setSelectedCommodity(item)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedCommodity.name === item.name 
                      ? "bg-[#E11D48]/5 border-[#E11D48] shadow-sm" 
                      : "bg-gray-50/50 border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-800 font-display">{item.symbol}</span>
                    <span className={`text-[11px] font-mono font-semibold ${item.trend === "up" ? "text-emerald-500" : "text-rose-500"}`}>
                      {item.trend === "up" ? "▲" : "▼"} {item.change}%
                    </span>
                  </div>
                  <div className="mt-2.5">
                    <p className="text-[10px] text-gray-400 font-medium truncate">{item.name}</p>
                    <p className="text-sm font-bold font-mono mt-0.5 text-gray-800">
                      {item.price.toLocaleString()} <span className="text-[10px] text-gray-400 font-normal">{item.unit}</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Selected detail panel & Interactive simulation graph */}
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 grid grid-cols-1 md:grid-cols-12 gap-6">
              
              <div className="md:col-span-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gray-450 font-mono tracking-widest uppercase">INSIGHT INDEX</span>
                  <h3 className="text-base font-bold text-gray-800 mt-1">{selectedCommodity.name} 분석</h3>
                  <p className="text-xs text-gray-500 mt-2.5 leading-relaxed">
                    본 원자재는 배터리 리튬이온 코어 전해액 및 차세대 주행 에너지 핵심 원소재입니다. 글로벌 수급 조율사인 김충완 프로는 시황 예측 및 파트너 광산 조달 제어를 완비하였습니다.
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-150 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-400">지정 수급처 :</span>
                    <span className="text-gray-700 font-medium">인도네시아 켄다리 광산군</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">인수 유형 :</span>
                    <span className="text-[#E11D48] font-semibold">장기 Offtake 인수 완료</span>
                  </div>
                </div>
              </div>

              {/* Graphical Simulated Chart */}
              <div className="md:col-span-7 bg-white border border-gray-150 rounded-lg p-3 flex flex-col justify-between min-h-[140px]">
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-mono">
                  <span>TREND GRAPH (시그널)</span>
                  <span className="text-emerald-500 font-medium">안정 수급 패턴</span>
                </div>

                {/* Simulated Wave-Bar bars charts representing actual values */}
                <div className="flex items-end h-20 gap-1 px-1 mt-2">
                  {[40, 52, 45, 61, 55, 68, 72, 60, 65, 82, 75, 90].map((val, i) => {
                    // Slight variation based on chosen commodity price to make it dynamic
                    const computedHeight = Math.min(100, Math.max(15, val + (selectedCommodity.price % 30) - 15));
                    return (
                      <div key={i} className="flex-1 bg-gray-50 rounded-t overflow-hidden relative group/bar h-full">
                        {/* Dynamic Active Bar */}
                        <div 
                          style={{ height: `${computedHeight}%` }} 
                          className={`absolute bottom-0 left-0 right-0 rounded-t transition-all duration-300 ${
                            selectedCommodity.trend === "up" 
                              ? "bg-gradient-to-t from-[#E11D48] to-[#ff4e6e] opacity-80 group-hover/bar:opacity-100" 
                              : "bg-gradient-to-t from-gray-400 to-gray-300 opacity-80 group-hover/bar:opacity-100"
                          }`} 
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between text-[9px] text-gray-400 font-mono mt-1 px-1">
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>현재 시황</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Career Experience Timeline */}
      <section className="bg-gray-50/40 border-y border-gray-100 py-20" id="experience">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-[#E11D48] uppercase tracking-widest font-mono">Professional Path</span>
            <h2 className="text-2xl md:text-3xl font-light mt-1 text-[#1a1a1a]">LX & LG상사를 아우르는 <span className="font-bold">18년의 무역 역사</span></h2>
            <p className="text-sm text-gray-400 max-w-lg mx-auto mt-2.5">
              자원 수급과 글로벌 거점 협상을 통해 만들어 낸 김충완 프로의 주요 연혁들을 일자별로 펼쳐봅니다.
            </p>
          </div>

          <div className="relative border-l border-gray-200 md:ml-32 pl-6 md:pl-10 space-y-12">
            
            {EXPERIENCE_TIMELINE.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative group"
              >
                {/* Year Badge on the Left (for desktop) */}
                <div className="hidden md:block absolute -left-44 top-1.5 w-32 text-right">
                  <span className="text-sm font-bold text-[#E11D48] font-display">{item.year}</span>
                </div>

                {/* Timeline dot */}
                <div className="absolute -left-[31px] md:-left-[47px] top-2.5 w-4 h-4 rounded-full border-2 border-[#E11D48] bg-white group-hover:bg-[#E11D48] transition-all duration-300 ring-4 ring-[#E11D48]/10" />

                <div className="bg-white border border-gray-100 p-6 rounded-2xl group-hover:border-gray-200 transition-all shadow-sm">
                  {/* Mobile year representation */}
                  <div className="md:hidden inline-block text-[10px] font-bold text-[#E11D48] px-2.5 py-0.5 rounded bg-[#E11D48]/10 mb-2">
                    {item.year}
                  </div>

                  <h3 className="text-lg font-bold text-[#1a1a1a] group-hover:text-[#E11D48] transition-colors">{item.role}</h3>
                  
                  <ul className="mt-4 space-y-2.5 text-sm text-gray-550">
                    {item.projects.map((proj, pIdx) => (
                      <li key={pIdx} className="flex items-start">
                        <span className="text-[#E11D48] mr-2 shrink-0 select-none">•</span>
                        <span>{proj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* Selected Portfolio / Achievements (Grid & Category Filters) */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20" id="achievements">
        
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-[#E11D48] tracking-widest uppercase font-mono">Business Case Studies</span>
          <h2 className="text-2xl md:text-3xl font-light text-[#1a1a1a] mt-1">글로벌 무역 및 자원 발굴 <span className="font-bold">핵심 실적</span></h2>
          <div className="w-12 h-1 bg-[#E11D48] mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {[
            { id: "all", label: "전체 실적" },
            { id: "green", label: "🔋 배터리·그린 자원" },
            { id: "trading", label: "🏗️ 원자재 트레이딩" },
            { id: "glob_net", label: "🌐 글로벌 네트워크" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                activeCategory === tab.id 
                  ? "bg-[#E11D48] text-white opacity-100 shadow-sm" 
                  : "bg-white border border-gray-200 text-gray-500 hover:text-gray-800 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredAchievements.map((ach) => (
              <motion.div
                layout
                key={ach.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col justify-between hover:border-gray-250 hover:shadow-md transition-all duration-300 group shadow-sm"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold text-[#E11D48] font-mono px-2 py-0.5 rounded bg-[#E11D48]/10">
                      {ach.category === "green" ? "배터리·그린" : ach.category === "trading" ? "원자재 트레이딩" : "네트워크"}
                    </span>
                    <span className="text-xs text-gray-400 font-mono font-medium">{ach.period}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#1a1a1a] mb-3 group-hover:text-[#E11D48] transition-colors">
                    {ach.title}
                  </h3>

                  <p className="text-xs text-gray-400 leading-relaxed mb-6">
                    {ach.description}
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <p className="text-[10px] font-bold text-gray-400 font-mono tracking-widest uppercase mb-1">KEY ACTIONS</p>
                  {ach.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start text-xs text-gray-500">
                      <CheckCircle className="w-3.5 h-3.5 text-[#E11D48] mr-2 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </section>

      {/* Global Shipping Connectivity Game / Simulator (Representing "Link to the Future") */}
      <section className="bg-gray-50/70 py-20 border-t border-gray-100" id="map-section">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Simulation text left */}
            <div className="lg:col-span-4 flex flex-col space-y-6">
              
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded text-xs font-semibold w-fit">
                  <Globe className="w-3.5 h-3.5" />
                  <span>실시간 모의 물류망 매칭원</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-light text-[#1a1a1a]">
                  글로벌 자원 <span className="font-bold text-[#1a1a1a]">루트 메이커</span>
                </h2>
              </div>

              <p className="text-sm text-gray-500 leading-relaxed">
                LX인터내셔널의 슬로건인 <strong className="text-[#1a1a1a] font-bold">"Link to the Future"</strong>를 직접 체험하는 시뮬레이터입니다. 원격 글로벌 거점 허브들을 클릭하여 서울 HQ와의 연계 파이프라인을 성공적으로 확립해 보세요!
              </p>

              <div className="bg-white border border-gray-150 p-4 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">지점 연결 수:</span>
                  <span className="text-gray-800 font-mono font-bold">{connectedHubs.length} / 5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 font-medium">조달 획득 점수 :</span>
                  <span className="text-[#E11D48] font-mono font-bold">{shippingRoutePoints} Points</span>
                </div>
              </div>

              {/* Message Box */}
              <div className="p-3.5 bg-white border border-gray-150 border-l-4 border-l-[#E11D48] rounded-r-lg text-xs">
                <p className="font-semibold text-gray-700">물류 매니저 코칭 피드백:</p>
                <p className="text-gray-500 mt-1 leading-relaxed">{simulationMessage}</p>
              </div>

              {/* Reset route button */}
              {connectedHubs.length > 0 && (
                <button 
                  onClick={() => {
                    setConnectedHubs([]);
                    setShippingRoutePoints(0);
                    setSimulationMessage("지점을 재지정하여 새로운 연결선 연출이 가능합니다.");
                  }}
                  className="px-4 py-2 bg-white border border-gray-200 hover:border-gray-350 rounded text-xs font-semibold text-gray-650 transition-all w-fit"
                >
                  루트 초기화
                </button>
              )}

            </div>

            {/* Interactive World Grid with custom points */}
            <div className="lg:col-span-8 bg-white border border-gray-100 p-6 rounded-2xl relative min-h-[380px] overflow-hidden flex flex-col justify-between shadow-sm">
              
              <div className="flex justify-between items-center text-xs text-gray-400 font-mono">
                <span>INTERACTIVE GLOBAL GRID MAP</span>
                <span>서울(HQ) 중심 글로벌 노선도</span>
              </div>

              {/* Custom Map Visual Canvas representation */}
              <div className="relative w-full aspect-[2/1] bg-gray-50 border border-gray-100 rounded-xl overflow-hidden mt-4">
                
                {/* Simulated World Map Outline graphic using SVG vector lines */}
                <svg className="absolute inset-0 w-full h-full opacity-35 text-gray-300" fill="none" viewBox="0 0 1000 500">
                  <path d="M150,150 Q180,110 220,150 T300,150" stroke="currentColor" strokeWidth="2" />
                  <path d="M400,200 Q450,220 480,200 T550,200" stroke="currentColor" strokeWidth="2" />
                  <path d="M600,250 Q650,220 700,250 T800,250" stroke="currentColor" strokeWidth="2" />
                  {/* Grid Lines */}
                  {[100, 200, 300, 400, 500, 600, 700, 800, 900].map(x => (
                    <line key={x} x1={x} y1="0" x2={x} y2="500" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                  ))}
                  {[50, 100, 150, 200, 250, 300, 350, 400, 450].map(y => (
                    <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                  ))}
                </svg>

                {/* SVG glowing connection lines */}
                <svg className="absolute inset-0 w-full h-full z-15 pointer-events-none">
                  {connectedHubs.includes("Seoul") && connectedHubs.includes("Jakarta") && (
                    <motion.line 
                      initial={{ pathLength: 0 }} 
                      animate={{ pathLength: 1 }} 
                      transition={{ duration: 1 }}
                      x1="58%" y1="42%" x2="45%" y2="78%" 
                      stroke="#E11D48" strokeWidth="2" strokeDasharray="3 3"
                    />
                  )}
                  {connectedHubs.includes("Seoul") && connectedHubs.includes("Singapore") && (
                    <motion.line 
                      initial={{ pathLength: 0 }} 
                      animate={{ pathLength: 1 }} 
                      transition={{ duration: 1 }}
                      x1="58%" y1="42%" x2="40%" y2="70%" 
                      stroke="#E11D48" strokeWidth="2" strokeDasharray="3 3"
                    />
                  )}
                  {connectedHubs.includes("Seoul") && connectedHubs.includes("London") && (
                    <motion.line 
                      initial={{ pathLength: 0 }} 
                      animate={{ pathLength: 1 }} 
                      transition={{ duration: 1.5 }}
                      x1="58%" y1="42%" x2="12%" y2="25%" 
                      stroke="#E11D48" strokeWidth="1.5"
                    />
                  )}
                  {connectedHubs.includes("Seoul") && connectedHubs.includes("NewYork") && (
                    <motion.line 
                      initial={{ pathLength: 0 }} 
                      animate={{ pathLength: 1 }} 
                      transition={{ duration: 1.5 }}
                      x1="58%" y1="42%" x2="82%" y2="32%" 
                      stroke="#E11D48" strokeWidth="1.5"
                    />
                  )}
                </svg>

                {/* Hub map nodes */}
                {availableHubs.map((hub) => {
                  const isConnected = connectedHubs.includes(hub.id);
                  return (
                    <button
                      key={hub.id}
                      onClick={() => toggleHubConnection(hub)}
                      className={`absolute ${hub.coords} transform -translate-x-1/2 -translate-y-1/2 p-1.5 focus:outline-none z-20 group`}
                    >
                      <div className="relative">
                        {/* Ripple Aura */}
                        <div className={`absolute -inset-1.5 rounded-full filter blur-sm transition-all duration-300 ${isConnected ? "bg-[#E11D48]/30 animate-ping" : "bg-transparent"}`} />
                        
                        {/* Point Core */}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] border transition-all duration-300 ${isConnected ? "bg-[#E11D48] border-white scale-110 shadow shadow-[#E11D48]/20 text-white font-bold" : "bg-white border-gray-200 hover:border-[#E11D48] text-gray-800"}`}>
                          <span>{hub.icon}</span>
                        </div>

                        {/* Tooltip */}
                        <div className="absolute top-9 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-gray-900 text-white text-[10px] px-2 py-1 rounded shadow-md pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-35">
                          {hub.name} {isConnected ? "(연결됨)" : "(미연결)"}
                        </div>
                      </div>
                    </button>
                  );
                })}

                {/* Pulse origin point overlay (Seoul) */}
                <div className="absolute top-[42%] left-[58%] -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
                  <div className="w-6 h-6 rounded-full bg-[#E11D48]/20 animate-ping absolute" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#E11D48] border-2 border-white" />
                </div>

              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-xs justify-center text-gray-400">
                <div className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48]" />
                  <span>현재 연결 활성 채널 : {connectedHubs.length}개</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-gray-200 hidden md:inline-block mt-2" />
                <div className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded bg-white border border-gray-200" />
                  <span>미확보 공급 라인</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Human Relationship & Dinner memories section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 border-t border-gray-100">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Card Left Image showing his actual photo frame */}
          <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
            <div className="relative p-3 bg-white text-[#1a1a1a] rounded-xl shadow-md transform hover:rotate-1 hover:scale-[1.02] transition-all duration-300 w-full max-w-lg border border-gray-200">
              <div className="aspect-[4/3] w-full overflow-hidden bg-gray-55 rounded-lg relative border border-gray-100 group">
                
                {/* If the user has uploaded photo or we load user photo default */}
                <img 
                  src="/assets/uploaded_image_0.png" 
                  alt="가장 보람찬 워크숍 & 미팅 회식 현장" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // fallbacks
                    e.currentTarget.src = "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80";
                  }}
                  referrerPolicy="no-referrer"
                />

                <div className="absolute top-3 left-3 bg-[#E11D48] text-white font-bold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded shadow-sm">
                  MEMORIES WITH TEAM
                </div>
              </div>

              {/* Polaroid Footer */}
              <div className="pt-4 pb-2 px-1">
                <p className="font-serif italic text-base md:text-lg text-gray-800 font-bold">
                  "동료들과 함께 치어스! ( Cheers with Partners )"
                </p>
                <div className="flex justify-between items-center mt-2.5 text-xs text-gray-400 font-mono">
                  <span>현장에서 맺은 뜨거운 유대 관계</span>
                  <span>June 2026, Seoul Hoesik</span>
                </div>
              </div>
            </div>
          </div>

          {/* Texts Explaining the picture Right */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
            <span className="text-xs font-bold text-[#E11D48] tracking-widest uppercase font-mono">Human Connection</span>
            <h2 className="text-2xl md:text-3xl font-light text-[#1a1a1a]">
              “팀워크와 진정성이 결국 <span className="font-bold">비즈니스를 움직입니다</span>”
            </h2>
            
            <p className="text-sm text-gray-500 leading-relaxed">
              업로드해주신 사진은 김충완 님과 동료들이 성공적인 거래 협상과 팀 프로젝트를 기점으로 한 마음으로 손을 맞잡고 화합을 외치는 역동적인 회식(Hoesik)의 한때입니다. 
            </p>

            <blockquote className="border-l-2 border-[#E11D48] pl-4 text-xs md:text-sm text-gray-600 italic leading-relaxed py-1 bg-gray-50 p-3 rounded-r-lg">
              "서로 술잔을 기울이며 비로소 만들어지는 굳건한 신뢰가 있습니다. 복잡한 무역 협상이나 해외 미팅에서 불가능해 보이던 거래 조건도 결국은 깊은 진심과 전우애가 이끄는 관계의 연장에서 풀려나오기 시작합니다." 
            </blockquote>

            <p className="text-sm text-gray-500 leading-relaxed">
              LX인터내셔널의 동료들, 주주들, 그리고 글로벌 네트워크 지사 파트너 모두가 김충완의 자산이자, 미래 배터리 사업 개척의 가장 큰 기둥들입니다.
            </p>

            <div className="flex items-center space-x-3 text-xs bg-gray-50 p-3.5 rounded-xl border border-gray-100">
              <Users className="w-5 h-5 text-[#E11D48]" />
              <span className="text-gray-650 font-medium">소통, 존중, 그리고 다자 상생을 기조로 하는 파트너십 구축</span>
            </div>
          </div>

        </div>

      </section>

      {/* Interactive Contact / Business request */}
      <section className="max-w-4xl mx-auto px-4 py-16" id="contact">
        <div className="bg-white border border-gray-150 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-sm">
          
          {/* Top highlight bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E11D48] to-[#ff4e6e]" />

          <div className="text-center mb-8">
            <span className="text-xs font-bold text-[#E11D48] uppercase tracking-widest font-mono">Inquiry Desk</span>
            <h2 className="text-2xl md:text-3xl font-light text-[#1a1a1a] mt-1">글로벌 무역 및 자원 <span className="font-bold">파트너십 제안</span></h2>
            <p className="text-xs text-gray-400 mt-2">
              김충완 수석과의 신규 사업 검토, 컨설팅 협업 및 가벼운 티타임 요청을 아래 폼에 기안해 주시기 바랍니다.
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">성함 / 기업명</label>
                <input 
                  type="text" 
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="예: 홍길동 (LX 홀딩스)" 
                  className="w-full bg-gray-50/55 border border-gray-200 focus:border-[#E11D48] rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none transition-all placeholder-gray-400"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">회신용 이메일 주소</label>
                <input 
                  type="email" 
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="name@company.com" 
                  className="w-full bg-gray-50/55 border border-gray-200 focus:border-[#E11D48] rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none transition-all placeholder-gray-400"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">제안 사항 및 메시지</label>
              <textarea 
                rows={4}
                value={descInput}
                onChange={(e) => setDescInput(e.target.value)}
                placeholder="인도네시아 니켈 Offtake 협의, 원자재 트레이딩 세미나 세션 제안 등 내용을 상세히 공유해 주시면 즉각 피드백해 드리겠습니다." 
                className="w-full bg-gray-50/55 border border-gray-200 focus:border-[#E11D48] rounded-xl px-4 py-3 text-sm text-[#1a1a1a] focus:outline-none resize-none transition-all placeholder-gray-400"
                required
              />
            </div>

            {/* Simulated Submit feedback */}
            <AnimatePresence>
              {isSent && (
                <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-center space-x-3 text-emerald-600 text-xs shadow-sm"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>{toastMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button 
              type="submit"
              disabled={isSent}
              className="w-full py-4 bg-[#E11D48] hover:bg-[#be123c] disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold rounded-xl shadow transition-all text-sm uppercase tracking-wider flex items-center justify-center space-x-2"
            >
              <span>메시지 전송하기 (Send Proposal)</span>
              <Mail className="w-4 h-4 ml-1" />
            </button>
          </form>

        </div>
      </section>

      {/* Footer copyright */}
      <footer className="max-w-7xl mx-auto px-4 md:px-8 mt-24 pt-8 border-t border-gray-200 text-center flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 space-y-4 md:space-y-0">
        <div className="flex items-center space-x-2.5">
          <span className="font-extrabold text-[#1a1a1a] text-base tracking-tighter">LX</span>
          <span>© 2026 LX International Corp. All rights reserved.</span>
        </div>
        
        <div className="flex space-x-6">
          <a href="https://www.lxinternational.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-800 flex items-center space-x-1 transition-colors">
            <span>LX International 공식홈</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a href={`mailto:${PROFILE_DATA.email}`} className="hover:text-gray-800 transition-colors">
            {PROFILE_DATA.email}
          </a>
        </div>
      </footer>
    </div>
  );
}
