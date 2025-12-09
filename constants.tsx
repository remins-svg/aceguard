import { ServiceItem, PortfolioItem } from "./types";
import { Shield, UserCheck, Lock, Award } from "lucide-react";

// ==========================================
// [이미지 및 콘텐츠 수정 영역]
// 아래 내용들을 수정하여 사이트 내 이미지와 텍스트를 변경할 수 있습니다.
// ==========================================

// 메인 비주얼 슬라이드 (이미지 + 텍스트)
export const HERO_SLIDES = [
  {
    image: "https://i.ifh.cc/5acBrY.jpg",
    title: "신뢰할 수 있는\n최고의 보안 파트너",
    subtitle: "AceGuard",
    description:
      "귀하의 안전과 품격을 지키는 것이 우리의 사명입니다.\n에이스가드는 엄격한 기준으로 선발된 요원과 함께\n완벽한 보안 솔루션을 제공합니다.",
  },
  {
    image: "https://i.ifh.cc/vClSkk.jpg",
    title: "VIP를 위한\n품격 있는 의전",
    subtitle: "Premium Escort Service",
    description:
      "단순한 경호를 넘어, 귀하의 성공적인 비즈니스를 위한\n최상의 의전 서비스를 약속드립니다.",
  },
  {
    image: "https://i.ifh.cc/Wg1OX1.jpg",
    title: "완벽한 통제\n대규모 행사 보안",
    subtitle: "Total Security Solution",
    description:
      "국제 행사부터 기업 주주총회까지,\n빈틈없는 보안 계획으로 행사의 성공을 뒷받침합니다.",
  },
];

// 기타 사이트 내 이미지
export const SITE_IMAGES = {
  process:
    "https://i.ifh.cc/3Ahv56.jpg",
};

export const COMPANY_INFO = {
  locations: [
    {
      name: "본사 (Headquarters)",
      address: "부산광역시 해운대구 센텀중앙로 123, 에이스빌딩 10층",
      phone: "051-000-0000",
      email: "hq@aceguard.co.kr",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3261.428350646194!2d129.1270!3d35.1709!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x356892e854439169%3A0x867332223933221!2z7ZZW7Jq064yA!5e0!3m2!1sko!2skr!4v1699999999999!5m2!1sko!2skr",
    },
    {
      name: "서울 사무소 (Seoul Office)",
      address: "서울특별시 강남구 테헤란로 123, 에이스가드 타워 15층",
      phone: "02-000-0000",
      email: "seoul@aceguard.co.kr",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3165.372558661845!2d127.0276109!3d37.4979169!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca1598c366767%3A0x7d25141974797184!2z6rCV64Ko7Jet!5e0!3m2!1sko!2skr!4v1699999999999!5m2!1sko!2skr",
    },
  ],
};

export const NAV_LINKS = [
  { name: "회사소개", href: "#about" },
  { name: "실적안내", href: "#portfolio" },
  { name: "서비스", href: "#services" },
  { name: "상담신청", href: "#contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "protocol",
    title: "프리미엄 의전",
    subtitle: "VIP Protocol Service",
    description:
      "국내외 VIP, 기업 임원, 공공기관 의전 등 격조 높은 맞춤형 의전 서비스를 제공합니다.",
    price: "상담문의",
    features: [
      "다국어 가능 요원",
      "고급 세단 지원",
      "밀착 수행",
      "동선 사전 점검",
    ],
    image: "https://picsum.photos/id/1031/800/600",
  },
  {
    id: "escort",
    title: "에스코트 수행경호",
    subtitle: "Personal Protection",
    description:
      "스토킹 범죄 예방, 법정 동행, 신변 보호 등 개인의 안전을 위한 최적의 경호 솔루션입니다.",
    price: "300,000원~ (1일)",
    features: [
      "무술 유단자 배치",
      "실시간 상황 보고",
      "24시간 밀착 경호",
      "법적 증거 수집 보조",
    ],
    image: "https://picsum.photos/id/1055/800/600",
  },
  {
    id: "event",
    title: "시설/행사 보안",
    subtitle: "Event Security",
    description:
      "콘서트, 주주총회, 전시회 등 대규모 인원이 모이는 장소의 질서 유지 및 통제를 담당합니다.",
    price: "견적 별도 산정",
    features: [
      "군중 통제 전문",
      "응급처치 가능",
      "출입 통제 시스템",
      "위기 대응 매뉴얼",
    ],
    image: "https://picsum.photos/id/158/800/600",
  },
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 1,
    title: "2023 글로벌 경제 포럼",
    category: "국제행사",
    image: "https://picsum.photos/id/48/800/600",
    date: "2023.11",
    gallery: [
      "https://picsum.photos/id/48/1200/800",
      "https://picsum.photos/id/58/1200/800",
      "https://picsum.photos/id/60/1200/800",
      "https://picsum.photos/id/180/1200/800",
    ],
  },
  {
    id: 2,
    title: "A기업 주주총회 보안",
    category: "기업행사",
    image: "https://picsum.photos/id/4/800/600",
    date: "2023.12",
    gallery: [
      "https://picsum.photos/id/4/1200/800",
      "https://picsum.photos/id/160/1200/800",
      "https://picsum.photos/id/20/1200/800",
    ],
  },
  {
    id: 3,
    title: "K-POP 아티스트 월드투어",
    category: "수행경호",
    image: "https://picsum.photos/id/452/800/600",
    date: "2024.01",
    gallery: [
      "https://picsum.photos/id/452/1200/800",
      "https://picsum.photos/id/453/1200/800",
      "https://picsum.photos/id/342/1200/800",
      "https://picsum.photos/id/338/1200/800",
    ],
  },
  {
    id: 4,
    title: "국제 마라톤 대회 통제",
    category: "행사보안",
    image: "https://picsum.photos/id/76/800/600",
    date: "2024.03",
    gallery: [
      "https://picsum.photos/id/76/1200/800",
      "https://picsum.photos/id/75/1200/800",
      "https://picsum.photos/id/91/1200/800",
    ],
  },
];

export const CORE_VALUES = [
  {
    icon: <Shield className="w-10 h-10 text-gold-500" />,
    title: "완벽한 보안",
    description: "어떠한 상황에서도 고객의 안전을 1순위로 보장합니다.",
  },
  {
    icon: <UserCheck className="w-10 h-10 text-gold-500" />,
    title: "엄격한 선발",
    description:
      "전원 무도 유단자 및 특수부대 출신의 검증된 요원만 투입합니다.",
  },
  {
    icon: <Lock className="w-10 h-10 text-gold-500" />,
    title: "비밀 보장",
    description: "고객의 사생활과 기업의 기밀을 철저히 보호합니다.",
  },
  {
    icon: <Award className="w-10 h-10 text-gold-500" />,
    title: "최상의 서비스",
    description: "단순 경호를 넘어 품격 있는 의전 서비스를 제공합니다.",
  },
];
