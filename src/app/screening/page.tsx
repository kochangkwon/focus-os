"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  screeningQuestions,
  answerOptions,
  calculateScore,
} from "@/constants/screening-questions";
import { createScreeningResult } from "@/services/screening";

export default function ScreeningPage() {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentQuestion = screeningQuestions[currentQuestionIndex];
  const totalQuestions = screeningQuestions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
  const hasAnsweredCurrent = answers[currentQuestion.id] !== undefined;

  function handleAnswer(value: number) {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  }

  async function handleNext() {
    if (isLastQuestion) {
      setIsLoading(true);
      setError(null);

      try {
        const result = calculateScore(answers);

        // 데이터베이스에 결과 저장
        const saveResult = await createScreeningResult({
          screening_type: "ASRS",
          answers: answers,
          total_score: result.totalScore,
          risk_level: result.level,
        });

        if (saveResult.error) {
          setError(saveResult.error);
          setIsLoading(false);
          return;
        }

        const queryString = new URLSearchParams(
          Object.entries(answers).reduce(
            (acc, [key, value]) => {
              acc[key] = value.toString();
              return acc;
            },
            {} as Record<string, string>
          )
        ).toString();
        router.push(`/screening/result?${queryString}`);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "저장 중 오류가 발생했습니다";
        setError(errorMessage);
        setIsLoading(false);
      }
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  }

  function handlePrevious() {
    if (!isFirstQuestion) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  }

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem)] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-2xl space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm text-text-muted">
                <span>
                  {currentQuestionIndex + 1} / {totalQuestions} 단계
                </span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-background-soft rounded-full h-2 overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="message-card">
              <p className="text-lg leading-relaxed text-foreground font-medium">
                {currentQuestion.question}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {answerOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  data-selected={answers[currentQuestion.id] === option.value}
                  className="selection-card text-left"
                  disabled={isLoading}
                >
                  <div className="flex flex-col">
                    <span className="text-lg font-semibold mb-1">
                      {option.label}
                    </span>
                    <span className="text-sm text-foreground">
                      {option.description}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {error && (
              <div className="bg-destructive/10 border border-destructive rounded-xl p-4 text-destructive">
                <p className="text-sm font-semibold mb-1">저장 실패</p>
                <p className="text-sm">{error}</p>
                <p className="text-xs mt-2 opacity-75">
                  {error.includes("Unauthorized")
                    ? "로그인 후 진행해주세요."
                    : "다시 시도해주세요."}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 bg-background border-t border-border px-4 py-4">
          <div className="max-w-2xl mx-auto flex gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={handlePrevious}
              disabled={isFirstQuestion}
              className="rounded-xl"
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              이전
            </Button>
            <Button
              size="lg"
              onClick={handleNext}
              disabled={!hasAnsweredCurrent || isLoading}
              className="flex-1 btn-primary"
            >
              {isLoading ? (
                <>
                  <span className="inline-block animate-spin mr-2">⏳</span>
                  저장 중...
                </>
              ) : (
                <>
                  {isLastQuestion ? "결과 보기" : "다음"}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
