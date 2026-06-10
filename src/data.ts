export interface Achievement {
  id: string;
  title: string;
  period: string;
  category: "trading" | "green" | "glob_net";
  description: string;
  bullets: string[];
}

export interface ValueCard {
  id: string;
  iconName: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface CommodityItem {
  name: string;
  symbol: string;
  price: number;
  prevPrice: number;
  unit: string;
  change: number; // percentage
  trend: "up" | "down";
}

export const COMMODITY_INITIALS: CommodityItem[] = [
  { name: "LME 니켈 (Nickel)", symbol: "Ni", price: 17850, prevPrice: 17420, unit: "USD/T", change: 2.47, trend: "up" },
  { name: "LME 동 (Copper)", symbol: "Cu", price: 9150, prevPrice: 9210, unit: "USD/T", change: -0.65, trend: "down" },
  { name: "유연탄 (Coal)", symbol: "Coal", price: 128.5, prevPrice: 125.2, unit: "USD/T", change: 2.64, trend: "up" },
  { name: "WTI Crude Oil (크루드 오일)", symbol: "WTI", price: 74.85, prevPrice: 73.90, unit: "USD/Bbl", change: 1.29, trend: "up" },
  { name: "탄소 배출권 (Carbon Credit)", symbol: "Carbon", price: 62.4, prevPrice: 63.8, unit: "EUR/t", change: -2.19, trend: "down" },
];

export const PROFILE_DATA = {
  name: "김충완",
  englishName: "Chung-wan Kim",
  company: "LX International (LX인터내셔널)",
  department: "그린 자원 사업부 / 글로벌 트레이딩 팀",
  role: "수석 글로벌 트레이딩 스페셜리스트 & 프로젝트 매니저",
  email: "kimchungwan79@gmail.com",
  phone: "+82 (0)2-3777-1114", // Representative number of LX International as placeholder
  location: "서울특별시 종로구 새문안로 58, LX인터내셔널",
  slogan: "Link to the Future — 세계를 발로 뛰며 지속 가능한 미래를 연결하는 비즈니스 개척자",
  introText: "글로벌 시장의 역동적인 리듬 속에서 신뢰와 사람, 자원을 가치 있게 연결하는 LX인터내셔널의 김충완입니다. 핵심 친환경 광물(니켈, 배터리 원소재) 및 지속 가능한 자원의 글로벌 수급 체계를 책임지며, 동료들과의 뜨거운 유대와 돈독한 신뢰를 바탕으로 비즈니스를 주도하고 있습니다.",
  detailedIntro: "세계 원자재 시장은 실시간 변동과 복잡한 이해관계가 얽혀 있는 전장과 같습니다. 그렇기에 비즈니스의 성공은 서류상의 숫자를 넘어 '결국 정성과 신용, 그리고 진솔한 관계'에 달려 있습니다. 저는 협상을 이끌어내는 힘이 회식 자리에서 나누는 유쾌한 한 잔, 먼 타국 오지 속 현장에서 흘리는 진실한 땀방울에서 비롯된다고 신봉합니다. 미래 세대를 위한 그린 광물 소싱과 탄소 중립 무역 개발을 위해 끊임없이 영역을 확장해 나가고 있습니다."
};

export const VALUES_DATA: ValueCard[] = [
  {
    id: "v1",
    iconName: "Globe",
    title: "세계 무대를 가로지르는 글로벌 안목",
    subtitle: "Global Network Expansion",
    description: "전 세계 경제의 핵심 관문들과 공급망을 직접 연결하여 글로벌 공급 리스크를 해소하고 최적의 Sourcing 채널을 확보합니다."
  },
  {
    id: "v2",
    iconName: "Flame",
    title: "동료애와 열정적인 신뢰 소통",
    subtitle: "Passionate Human Connection",
    description: "함께하면 언제든 즐겁고 든든한 동지들과 같이, 현장 깊숙이 들어가 고객사와 뜨거운 마음으로 소통하고 비즈니스 평판을 성취합니다."
  },
  {
    id: "v3",
    iconName: "Leaf",
    title: "지속 가능한 그린 이니셔티브",
    subtitle: "Sustainable Green Solutions",
    description: "탄소 저감과 자원 순환의 시대적 흐름에 긴밀히 발맞추며 친환경 배터리 광물(Nickel) 및 신재생 원료 시장의 혁신 영역을 개척합니다."
  }
];

export const EXPERIENCE_TIMELINE = [
  {
    year: "2021 ~ 현재",
    role: "LX인터내셔널 그린 자원 사업부 파트장",
    projects: [
      "인도네시아 니켈 광산 추가 투자 및 미래 배터리 제련 자원 국내 수급 계약 주도",
      "친환경 바이오매스 및 고성능 생분해 플라스틱(PBAT) 원소재 유통 물류망 구축",
      "글로벌 철강·화학 신흥 원자재 파이프라인 개발 및 공급 리스크 분산 관리"
    ]
  },
  {
    year: "2015 ~ 2021",
    role: "LG상사 (현 LX인터내셔널) 신흥 자원/석탄 트레이딩 본부 PM",
    projects: [
      "해외 석탄 생산 광산 투자 지분 관리 및 아시아-태평양 지역 대형 발전소용 발전탄 장기 공급 거래선 다각화",
      "스마트 유통 및 선적 원가 절감을 위한 물류 최적화 알고리즘 실무 적용",
      "싱가포르 및 런던 LME 지사와의 긴밀한 원격 시황 공조를 통한 공급선 헷징 전략 운용"
    ]
  },
  {
    year: "2008 ~ 2015",
    role: "LG상사 글로벌 원재료 트레이딩 그룹 과장",
    projects: [
      "초기 에너지 자원 시장 진입 및 기초 산업 금속(Copper, Zinc) 트레이딩 노하우 수립",
      "북미 및 중동 오프테이크(Off-take) 상업 협상단 참여 및 원석 트레이딩 시범 계약 성공",
      "해외 7개국 물류법인 및 네트워크와의 연계 실무 총괄"
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach1",
    title: "친환경 배터리 원자재 'Nickel' 공급망 혁신",
    period: "2022 - 2023",
    category: "green",
    description: "전기차 배터리의 중추가 되는 니켈 광산과의 장기 계약(Offtake) 및 원소재 전용 가공 제련소와의 협력 구도를 성공적으로 확보하여 국내 대기업 배터리 부문에 최상의 품질로 원활하게 조달하는 성과를 이뤘습니다.",
    bullets: [
      "인도네시아 내 주요 광산 실사 및 중단기 생산성 예측 정밀 분석 주도",
      "LME 시황 변동성에 대응하는 투명한 헤징 메커니즘을 거래 체계에 적용",
      "국내 양극재 생산 밸류 체인과의 장기 파트너십 허브 연결"
    ]
  },
  {
    id: "ach2",
    title: "철강 및 에너지 수급 위험 완화 방어선 가동",
    period: "2021",
    category: "trading",
    description: "글로벌 물류 병목 현상과 원가 급등 사태 속에서, 기존 다국적 공급망 구조를 긴급 재설계하여 수송선 지연을 획기적으로 방지하고 국내 자원 비축 안정성을 최고 수치로 유지시켰습니다.",
    bullets: [
      "급격한 선임 인상에 대처하기 위해 벌크 캐리어 장기 전선 계약 협정 개입",
      "중국·동남아 대체 선적 네트워크 긴급 오픈을 통한 소싱 다원화",
      "물류 병목 시기의 보틀넥 타임 대비 선제적 가시성 지표 구현"
    ]
  },
  {
    id: "ach3",
    title: "글로벌 'Link to the Future' 해외 지사 네트워크 연계 사업",
    period: "2019 - 2020",
    category: "glob_net",
    description: "해외 현지 주재원 및 파트너사들과 유기적으로 상시 연계하는 스마트 화상 워크스페이스 구축 및 한-중-조인트 다자 글로벌 트레이딩 매칭 플랫폼 기획을 조율했습니다.",
    bullets: [
      "국가 간 통관 지연 이슈 공유 및 현지 로비 협력 체제 기여",
      "해외 주재 지사 20여 개소 대상 원자재 긴급 조달 핫라인 매트릭스 설계",
      "디지털 원격 협상 기술 도입을 통해 코로나 완충 기간 내 무역 실적 보존"
    ]
  }
];
