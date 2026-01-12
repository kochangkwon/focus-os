"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import {
  concentrationQuestions,
  calculateConcentrationScore,
  type ConcentrationAnswer,
} from "@/constants/concentration-test";

export default function ConcentrationTestPage() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<ConcentrationAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);

  const currentQuestion = concentrationQuestions[currentQuestionIndex];
  const totalQuestions = concentrationQuestions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  // 시간 측정
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  function handleAnswer() {
    if (!currentAnswer.trim()) return;

    const newAnswer: ConcentrationAnswer = {
      questionId: currentQuestion.id,
      answer: currentAnswer,
      timeSpent,
    };

    setAnswers((prev) => [...prev, newAnswer]);
    setCurrentAnswer("");
    setTimeSpent(0);

    if (isLastQuestion) {
      setIsCompleted(true);
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  }

  function handleNext() {
    handleAnswer();
  }

  function handlePrevious() {
    if (!isFirstQuestion) {
      // 이전 문제의 답 복원
      const previousAnswer = answers[currentQuestionIndex - 1];
      if (previousAnswer) {
        setCurrentAnswer(previousAnswer.answer as string);
      }
      setAnswers((prev) => prev.slice(0, -1));
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  }

  if (isCompleted) {
    const result = calculateConcentrationScore(answers);

    return (
      <MainLayout>
        <div className="min-h-[calc(100vh-4rem)] px-4 py-8 flex items-center">
          <div className="max-w-2xl w-full mx-auto space-y-6">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/10">
                <CheckCircle2 className="h-8 w-8 text-success" />
              </div>
              <h1 className="text-3xl font-bold">테스트 완료!</h1>
              <p className="text-muted-foreground">
                모든 질문에 응답해주셨습니다
              </p>
            </div>

            <Card className="border-2 border-success">
              <CardHeader>
                <CardTitle className="text-center text-2xl">
                  {result.percentage}점
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-lg font-semibold">{result.feedback}</p>
                  <p className="text-sm text-muted-foreground">
                    레벨: {result.level === "excellent" && "탁월함"}
                    {result.level === "good" && "양호"}
                    {result.level === "average" && "보통"}
                    {result.level === "poor" && "개선 필요"}
                  </p>
                </div>

                <div className="bg-background-soft rounded-xl p-4 space-y-3">
                  <h3 className="font-semibold">권장사항</h3>
                  <ul className="space-y-2 text-sm">
                    {result.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
                  <p>
                    이 테스트는 자가진단 도구로, 의료 진단을 대체할 수
                    없습니다. 더 정확한 평가를 원하신다면 전문가 상담을
                    받으세요.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="flex-1"
                  >
                    <Link href="/minitest">테스트 목록으로</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    className="flex-1 btn-primary"
                  >
                    <Link href="/">홈으로</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem)] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-2xl space-y-6">
            {/* 진행 바 */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm text-text-muted">
                <span>
                  {currentQuestionIndex + 1} / {totalQuestions}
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

            {/* 질문 */}
            <div className="message-card">
              <p className="text-lg leading-relaxed text-foreground font-medium">
                {currentQuestion.question}
              </p>
            </div>

            {/* 시간 제한 표시 */}
            {currentQuestion.timeLimit && (
              <div className="flex items-center gap-2 text-sm text-warning bg-warning/10 px-4 py-3 rounded-xl">
                <Clock className="h-4 w-4" />
                <span>
                  이 문제는 {currentQuestion.timeLimit}초 내에 풀어보세요
                </span>
              </div>
            )}

            {/* 입력 필드 */}
            <div className="space-y-3">
              <input
                type="text"
                placeholder="답을 입력하세요"
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleAnswer();
                  }
                }}
                className="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                autoFocus
              />
              <p className="text-xs text-muted-foreground text-right">
                경과시간: {Math.floor(timeSpent / 60)}분 {timeSpent % 60}초
              </p>
            </div>

            {/* 안내 메시지 */}
            {currentQuestion.type === "sequence" && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
                <p className="font-semibold mb-1">💡 팁</p>
                <p>숫자들을 작은 순서대로 정렬하여 입력하세요</p>
              </div>
            )}

            {currentQuestion.type === "recall" && (
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-sm text-purple-800">
                <p className="font-semibold mb-1">💡 팁</p>
                <p>기억하신 숫자들을 쉼표(,)로 구분하여 입력하세요</p>
              </div>
            )}
          </div>
        </div>

        {/* 버튼 */}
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
              disabled={!currentAnswer.trim()}
              className="flex-1 btn-primary"
            >
              {isLastQuestion ? "완료" : "다음"}
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
