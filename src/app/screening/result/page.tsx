"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, AlertTriangle, Home } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";
import {
  calculateScore,
  type ScoreResult,
} from "@/constants/screening-questions";
import { getPersonalizedTips, type PersonalizedTips } from "@/constants/tips";

function ResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [result, setResult] = useState<ScoreResult | null>(null);
  const [tips, setTips] = useState<PersonalizedTips | null>(null);

  useEffect(() => {
    const answers: Record<number, number> = {};
    searchParams.forEach((value, key) => {
      answers[parseInt(key)] = parseInt(value);
    });

    if (Object.keys(answers).length === 0) {
      router.push("/screening");
      return;
    }

    const calculatedResult = calculateScore(answers);
    setResult(calculatedResult);
    setTips(getPersonalizedTips(calculatedResult.level));
  }, [searchParams, router]);

  if (!result) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <p className="text-muted-foreground">결과를 계산하는 중...</p>
        </div>
      </MainLayout>
    );
  }

  const levelConfig = {
    low: {
      icon: CheckCircle2,
      color: "text-success",
      bgColor: "bg-success/10",
      borderColor: "border-success",
    },
    moderate: {
      icon: AlertTriangle,
      color: "text-warning",
      bgColor: "bg-warning/10",
      borderColor: "border-warning",
    },
    high: {
      icon: AlertCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      borderColor: "border-destructive",
    },
  };

  const config = levelConfig[result.level];
  const Icon = config.icon;

  return (
    <MainLayout>
      <div className="flex flex-col items-center px-4 py-8 space-y-6">
        <div className="w-full max-w-2xl space-y-6">
          <div className="text-center space-y-4">
            <div
              className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${config.bgColor}`}
            >
              <Icon className={`h-8 w-8 ${config.color}`} />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">
              검사 결과가 나왔습니다
            </h1>
          </div>

          <Card className={`border-2 ${config.borderColor}`}>
            <CardHeader>
              <CardTitle className="text-center text-xl">
                {result.message}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">총점</p>
                    <p className="text-2xl font-bold">{result.totalScore}</p>
                    <p className="text-xs text-muted-foreground">/ 30점</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">부주의</p>
                    <p className="text-2xl font-bold">
                      {result.inattentionScore}
                    </p>
                    <p className="text-xs text-muted-foreground">/ 15점</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">과잉행동</p>
                    <p className="text-2xl font-bold">
                      {result.hyperactivityScore}
                    </p>
                    <p className="text-xs text-muted-foreground">/ 15점</p>
                  </div>
                </div>

                <div className="w-full h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={[
                        {
                          name: "점수",
                          부주의: result.inattentionScore,
                          과잉행동: result.hyperactivityScore,
                        },
                      ]}
                      margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis max={15} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="부주의" fill="#F59E0B" />
                      <Bar dataKey="과잉행동" fill="#EF4444" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">개인화된 조언</h3>
                <div className="bg-background-soft rounded-xl p-4">
                  <p className="text-base leading-relaxed">
                    {result.recommendation}
                  </p>
                </div>
              </div>

              {tips && (
                <div className="space-y-6 border-t pt-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      {tips.mainCategory} - 맞춤 행동치료 팁
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {tips.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {tips.tips.map((category, idx) => (
                      <div
                        key={idx}
                        className="bg-background-soft rounded-xl p-4 space-y-2"
                      >
                        <h4 className="font-semibold text-foreground">
                          {category.title}
                        </h4>
                        <ul className="space-y-1 text-sm text-foreground">
                          {category.tips.map((tip, tipIdx) => (
                            <li key={tipIdx} className="flex gap-2">
                              <span className="text-primary">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-sm text-muted-foreground space-y-2 border-t pt-6">
                <p>
                  ℹ️ 이 검사는 자가진단 도구로, 정확한 진단을 대체할 수
                  없습니다.
                </p>
                <p>
                  증상이 심하거나 일상생활에 어려움을 느끼신다면 전문의 상담을
                  받아보시기 바랍니다.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="flex-1 rounded-xl"
            >
              <Link href="/screening">
                다시 검사하기
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="flex-1 btn-primary"
            >
              <Link href="/info">
                <Home className="mr-2 h-5 w-5" />
                ADHD 정보 보기
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <MainLayout>
          <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
            <p className="text-muted-foreground">결과를 불러오는 중...</p>
          </div>
        </MainLayout>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
