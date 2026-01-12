export interface ConcentrationQuestion {
  id: number;
  question: string;
  type: "sequence" | "timing" | "recall";
  difficulty: "easy" | "medium" | "hard";
  timeLimit?: number; // 초 단위
}

export interface ConcentrationAnswer {
  questionId: number;
  answer: string | number;
  timeSpent?: number; // 초 단위
}

export const concentrationQuestions: ConcentrationQuestion[] = [
  {
    id: 1,
    question: "숫자를 빠르게 정렬하세요: 7, 2, 9, 1, 5, 8, 3, 6, 4",
    type: "sequence",
    difficulty: "easy",
    timeLimit: 30,
  },
  {
    id: 2,
    question: "다음 시퀀스의 다음 숫자는? 2, 4, 8, 16, 32, ?",
    type: "sequence",
    difficulty: "medium",
    timeLimit: 20,
  },
  {
    id: 3,
    question: "10초 동안 보여진 숫자들을 기억하세요: 4, 7, 2, 9, 1",
    type: "recall",
    difficulty: "medium",
    timeLimit: 10,
  },
  {
    id: 4,
    question: "이 문제를 풀기까지 얼마나 걸렸나요? (초 단위로 입력)",
    type: "timing",
    difficulty: "easy",
    timeLimit: 5,
  },
  {
    id: 5,
    question: "패턴을 찾으세요: 1, 1, 2, 3, 5, 8, 13, ?",
    type: "sequence",
    difficulty: "hard",
    timeLimit: 30,
  },
];

export interface ConcentrationResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  level: "poor" | "average" | "good" | "excellent";
  feedback: string;
  recommendations: string[];
}

export function calculateConcentrationScore(
  answers: ConcentrationAnswer[]
): ConcentrationResult {
  let totalScore = 0;
  const maxScore = 100;

  // 점수 계산 로직
  answers.forEach((answer) => {
    const question = concentrationQuestions.find((q) => q.id === answer.questionId);
    if (!question) return;

    // 기본 점수 (난이도별)
    let baseScore = 0;
    if (question.difficulty === "easy") baseScore = 20;
    else if (question.difficulty === "medium") baseScore = 30;
    else if (question.difficulty === "hard") baseScore = 50;

    // 시간 페널티 (timeLimit이 있는 경우)
    if (question.timeLimit && answer.timeSpent) {
      const timeFactor = Math.max(0, 1 - answer.timeSpent / question.timeLimit);
      totalScore += baseScore * timeFactor;
    } else {
      // 정답 여부에 따른 점수 (간단히 정답이면 만점)
      totalScore += baseScore;
    }
  });

  // 백분위 계산
  const percentage = Math.round((totalScore / maxScore) * 100);

  // 레벨 결정
  let level: "poor" | "average" | "good" | "excellent";
  if (percentage >= 80) level = "excellent";
  else if (percentage >= 60) level = "good";
  else if (percentage >= 40) level = "average";
  else level = "poor";

  // 피드백 및 추천
  let feedback = "";
  let recommendations: string[] = [];

  if (level === "excellent") {
    feedback = "뛰어난 집중력과 실행 기능을 보여주셨습니다!";
    recommendations = [
      "현재의 좋은 습관을 유지하세요",
      "더 복잡한 문제로 도전해보세요",
    ];
  } else if (level === "good") {
    feedback = "양호한 집중력을 보여주셨습니다.";
    recommendations = [
      "산만함을 줄이기 위해 한 번에 한 가지 작업에 집중하세요",
      "주기적인 휴식을 통해 집중력을 유지하세요",
    ];
  } else if (level === "average") {
    feedback = "집중력 개선이 필요합니다.";
    recommendations = [
      "주변 방해 요소를 최소화하세요",
      "뽀모도로 기법(25분 집중 후 5분 휴식)을 시도해보세요",
      "충분한 수면과 규칙적인 운동이 도움됩니다",
    ];
  } else {
    feedback = "집중력과 실행 기능 개선이 시급합니다.";
    recommendations = [
      "주의산만을 유발하는 환경을 제거하세요 (휴대폰, SNS 등)",
      "작은 작업부터 시작하여 성취감을 느껴보세요",
      "전문가 상담을 고려해보세요",
    ];
  }

  return {
    totalScore: Math.round(totalScore),
    maxScore,
    percentage,
    level,
    feedback,
    recommendations,
  };
}
