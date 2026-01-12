"use client";

import Link from "next/link";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Brain, Clock } from "lucide-react";

export default function MinitestPage() {
  const tests = [
    {
      id: "concentration",
      title: "집중력 & 실행 기능 테스트",
      description: "순차적 사고, 패턴 인식, 빠른 반응 속도를 평가합니다",
      duration: "5분",
      difficulty: "중간",
      icon: Brain,
      color: "bg-blue-50 border-blue-200",
      textColor: "text-blue-700",
    },
    {
      id: "memory",
      title: "작업 기억력 테스트",
      description: "순간적으로 여러 정보를 처리하는 능력을 평가합니다",
      duration: "3분",
      difficulty: "쉬움",
      icon: Zap,
      color: "bg-purple-50 border-purple-200",
      textColor: "text-purple-700",
    },
    {
      id: "response",
      title: "반응 속도 테스트",
      description: "자극에 대한 반응 시간과 정확도를 측정합니다",
      duration: "4분",
      difficulty: "쉬움",
      icon: Clock,
      color: "bg-orange-50 border-orange-200",
      textColor: "text-orange-700",
    },
  ];

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem)] px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold">미니 테스트</h1>
            <p className="text-muted-foreground text-lg">
              실행 기능 및 인지 능력을 평가하는 간단한 테스트를 시작하세요
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
            {tests.map((test) => {
              const Icon = test.icon;
              return (
                <Card
                  key={test.id}
                  className={`border-2 ${test.color} hover:shadow-lg transition-all`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Icon className={`h-5 w-5 ${test.textColor}`} />
                          <h3 className="text-lg font-semibold">
                            {test.title}
                          </h3>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {test.description}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">소요 시간</p>
                        <p className="font-semibold">{test.duration}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">난이도</p>
                        <p className="font-semibold">{test.difficulty}</p>
                      </div>
                    </div>

                    <Button
                      asChild
                      className="w-full"
                      size="lg"
                      disabled={test.id !== "concentration"}
                    >
                      <Link href={`/minitest/${test.id}`}>
                        {test.id === "concentration"
                          ? "테스트 시작"
                          : "준비 중"}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">📋 참고사항</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-blue-800">
              <p>
                • 조용한 환경에서 테스트하시면 더 정확한 결과를 얻을 수
                있습니다
              </p>
              <p>• 각 테스트는 언제든지 다시 시작할 수 있습니다</p>
              <p>• 결과는 참고용이며 의료 진단을 대체할 수 없습니다</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
