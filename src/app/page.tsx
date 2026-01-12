"use client";

import Link from "next/link";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, BookOpen, Users, ArrowRight, Brain } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";

const features = [
  {
    icon: ClipboardCheck,
    title: "ADHD 검사",
    description: "간단한 자가진단으로 ADHD 증상을 확인해보세요",
    href: "/screening",
  },
  {
    icon: Brain,
    title: "미니 테스트",
    description: "집중력과 실행 기능을 평가하는 간단한 테스트",
    href: "/minitest",
  },
  {
    icon: BookOpen,
    title: "ADHD 정보",
    description: "ADHD의 증상, 원인, 치료법에 대해 알아보세요",
    href: "/info",
  },
  {
    icon: Users,
    title: "커뮤니티",
    description: "다른 사용자들과 경험을 나누고 소통하세요",
    href: "/community",
  },
];

export default function HomePage() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  function handleScreeningClick(e: React.MouseEvent) {
    e.preventDefault();
    if (!user) {
      router.push("/login?redirect=/screening");
    } else {
      router.push("/screening");
    }
  }

  return (
    <MainLayout>
      <div className="flex flex-col items-center space-y-12 py-8">
        <section className="text-center space-y-6 max-w-2xl">
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-balance leading-relaxed">
            집중력 향상을 위한
            <br />
            <span className="text-primary">첫 걸음</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            ADHD 자가진단부터 정보 습득, 커뮤니티 소통까지
            <br />
            당신의 일상을 함께 합니다
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={handleScreeningClick}
              className="rounded-xl py-6 text-lg font-semibold text-black transition-all duration-200"
            >
              검사 시작하기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-xl py-6 text-lg"
            >
              <Link href="/info">더 알아보기</Link>
            </Button>
          </div>
        </section>

        <section className="w-full max-w-5xl">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const isScreening = feature.href === "/screening";

              if (isScreening) {
                return (
                  <div
                    key={feature.href}
                    onClick={handleScreeningClick}
                    className="h-full bg-card border border-border rounded-2xl p-6 transition-all duration-200 hover:border-primary hover:shadow-sm cursor-pointer"
                  >
                    <feature.icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-base mb-4">
                      {feature.description}
                    </p>
                    <span className="text-base text-primary font-medium flex items-center">
                      자세히 보기
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                );
              }

              return (
                <Link key={feature.href} href={feature.href}>
                  <div className="h-full bg-card border border-border rounded-2xl p-6 transition-all duration-200 hover:border-primary hover:shadow-sm cursor-pointer">
                    <feature.icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-base mb-4">
                      {feature.description}
                    </p>
                    <span className="text-base text-primary font-medium flex items-center">
                      자세히 보기
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {!user && (
          <section className="w-full max-w-2xl">
            <div className="bg-primary-muted border border-primary rounded-2xl p-8 text-center space-y-4">
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                지금 회원가입하고 시작하세요
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                검사 결과를 저장하고, 커뮤니티에 참여하며
                <br className="hidden sm:block" />
                지속적인 관리를 받아보세요
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="rounded-xl py-6 text-lg font-semibold text-black transition-all duration-200"
                >
                  <Link href="/signup">
                    무료로 시작하기
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-xl py-6 text-lg bg-white"
                >
                  <Link href="/login">이미 계정이 있으신가요?</Link>
                </Button>
              </div>
            </div>
          </section>
        )}
      </div>
    </MainLayout>
  );
}
