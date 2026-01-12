export interface ScreeningQuestion {
  id: number;
  question: string;
  category: "inattention" | "hyperactivity";
}

export interface AnswerOption {
  value: number;
  label: string;
  description: string;
}

export const answerOptions: AnswerOption[] = [
  { value: 0, label: "전혀 없음", description: "증상이 전혀 나타나지 않습니다" },
  { value: 1, label: "가끔", description: "증상이 가끔 나타납니다" },
  { value: 2, label: "자주", description: "증상이 자주 나타납니다" },
  { value: 3, label: "매우 자주", description: "증상이 매우 자주 나타납니다" },
];

export const screeningQuestions: ScreeningQuestion[] = [
  {
    id: 1,
    question: "일을 하거나 과제를 수행할 때, 세부사항에 주의를 기울이지 못하거나 부주의한 실수를 합니까?",
    category: "inattention",
  },
  {
    id: 2,
    question: "과제나 활동을 할 때 지속적으로 주의를 기울이기 어렵습니까?",
    category: "inattention",
  },
  {
    id: 3,
    question: "지시를 완수하지 못하고, 일이나 의무를 완수하지 못합니까?",
    category: "inattention",
  },
  {
    id: 4,
    question: "과제나 활동을 체계화하기 어렵습니까?",
    category: "inattention",
  },
  {
    id: 5,
    question: "지속적인 정신적 노력을 요구하는 과제를 피하거나 싫어하거나 하기를 꺼립니까?",
    category: "inattention",
  },
  {
    id: 6,
    question: "손발을 가만히 두지 못하거나 의자에 앉아서 몸을 꼼지락거립니까?",
    category: "hyperactivity",
  },
  {
    id: 7,
    question: "앉아 있어야 하는 상황에서 자리를 떠납니까?",
    category: "hyperactivity",
  },
  {
    id: 8,
    question: "지나치게 말을 많이 합니까?",
    category: "hyperactivity",
  },
  {
    id: 9,
    question: "질문이 끝나기 전에 성급하게 대답합니까?",
    category: "hyperactivity",
  },
  {
    id: 10,
    question: "차례를 기다리지 못합니까?",
    category: "hyperactivity",
  },
];

export interface ScoreResult {
  totalScore: number;
  inattentionScore: number;
  hyperactivityScore: number;
  level: "low" | "moderate" | "high";
  message: string;
  recommendation: string;
}

export function calculateScore(
  answers: Record<number, number>
): ScoreResult {
  let inattentionScore = 0;
  let hyperactivityScore = 0;

  screeningQuestions.forEach((question) => {
    const answer = answers[question.id] ?? 0;
    if (question.category === "inattention") {
      inattentionScore += answer;
    } else {
      hyperactivityScore += answer;
    }
  });

  const totalScore = inattentionScore + hyperactivityScore;

  let level: "low" | "moderate" | "high";
  let message: string;
  let recommendation: string;

  if (totalScore < 10) {
    level = "low";
    message = "ADHD 증상이 경미한 수준입니다";
    recommendation = "일상 생활에서 큰 어려움이 없으시다면, 스트레스 관리와 규칙적인 생활 습관을 유지하는 것이 좋습니다.";
  } else if (totalScore < 21) {
    level = "moderate";
    message = "ADHD 증상이 중간 수준입니다";
    recommendation = "증상으로 인한 불편함이 있다면, 전문가 상담을 고려해보시는 것을 권장합니다. 행동치료나 인지치료가 도움이 될 수 있습니다.";
  } else {
    level = "high";
    message = "ADHD 증상이 높은 수준입니다";
    recommendation = "전문의 진료를 받아보시는 것을 강력히 권장합니다. 정확한 진단과 함께 적절한 치료 계획을 수립하는 것이 중요합니다.";
  }

  return {
    totalScore,
    inattentionScore,
    hyperactivityScore,
    level,
    message,
    recommendation,
  };
}
