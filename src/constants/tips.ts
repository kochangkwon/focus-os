export interface TipCategory {
  title: string;
  tips: string[];
}

export interface PersonalizedTips {
  mainCategory: string;
  description: string;
  tips: TipCategory[];
}

export const tipsByLevel = {
  low: {
    mainCategory: "경미한 수준",
    description: "현재 ADHD 증상이 경미하지만, 예방과 관리가 중요합니다.",
    tips: [
      {
        title: "일상 생활 관리",
        tips: [
          "매일 같은 시간에 일어나고 자는 규칙적인 수면 습관 유지",
          "정해진 시간에 식사하기로 신체 리듬 유지",
          "하루 30분 이상 운동으로 신체 활동 증가",
          "주간 계획을 세워 시간 관리하기",
        ],
      },
      {
        title: "스트레스 관리",
        tips: [
          "명상이나 깊은 숨쉬기로 긴장 풀기 (하루 10-15분)",
          "취미 활동으로 즐거움 찾기",
          "주변 사람들과 대화로 감정 표현하기",
        ],
      },
    ],
  } as PersonalizedTips,

  moderate: {
    mainCategory: "중간 수준",
    description: "증상으로 인한 불편함이 있을 수 있으니 적극적 관리가 필요합니다.",
    tips: [
      {
        title: "집중력 향상",
        tips: [
          "업무 시 주변 자극 최소화 (조용한 환경 선택)",
          "25분 집중 후 5분 휴식하는 뽀모도로 기법 활용",
          "중요한 업무를 오전 중에 처리하기",
          "휴대폰을 다른 방에 두고 업무하기",
        ],
      },
      {
        title: "조직화 및 계획",
        tips: [
          "할 일 목록 앱(To-do list) 사용하여 작업 추적",
          "주간 계획 세우기 (매주 일요일 저녁)",
          "중요한 약속이나 마감일 달력에 표시",
          "업무를 작은 단위로 나누어 진행",
        ],
      },
      {
        title: "전문가 상담",
        tips: [
          "심리 치료사와 상담 (행동치료, 인지치료)",
          "필요시 신경정신과 의사와 진료",
          "ADHD 지원 커뮤니티에 참여",
        ],
      },
    ],
  } as PersonalizedTips,

  high: {
    mainCategory: "높은 수준",
    description: "증상이 일상생활에 크게 영향을 미칠 수 있으므로 전문의 진료가 중요합니다.",
    tips: [
      {
        title: "즉시 필요한 조치",
        tips: [
          "신경정신과 전문의 진료 예약 (가능한 빨리)",
          "정확한 진단을 위한 종합 평가 받기",
          "필요시 약물 치료 고려",
        ],
      },
      {
        title: "생활 구조화",
        tips: [
          "일일 루틴 정하기 (기상, 식사, 수면 시간 정하기)",
          "중요한 물건 배치 정하기 (열쇠, 지갑 등)",
          "할 일 목록으로 매일 작업 관리",
          "사소한 성공도 인정하고 보상하기",
        ],
      },
      {
        title: "집중력 및 활동성 관리",
        tips: [
          "적어도 하루 1시간 신체 활동 (산책, 조깅, 스포츠)",
          "카페인 섭취 제한 (과도한 흥분 방지)",
          "화면 시간 줄이기 (특히 자기 전 1시간)",
          "구조화된 휴식 시간 설정",
        ],
      },
      {
        title: "지원 시스템 구축",
        tips: [
          "가족이나 친구에게 증상 설명하고 지원 요청",
          "ADHD 커뮤니티나 지원 그룹 참여",
          "직장/학교에서 필요한 조정 요청 (accommodation)",
          "정기적인 치료 또는 상담 받기",
        ],
      },
    ],
  } as PersonalizedTips,
};

export function getPersonalizedTips(
  level: "low" | "moderate" | "high"
): PersonalizedTips {
  return tipsByLevel[level];
}
