"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { User } from "@supabase/supabase-js";

const navItems = [
  { href: "/", label: "홈" },
  { href: "/screening", label: "검사하기" },
  { href: "/info", label: "ADHD 정보" },
  { href: "/community", label: "커뮤니티" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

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

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-bold text-xl text-primary">FocusOS</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6 text-base font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-all duration-200 hover:text-primary py-1",
                pathname === item.href
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-2">
          {user ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="hidden md:inline-flex text-muted-foreground hover:text-foreground"
            >
              로그아웃
            </Button>
          ) : (
            <div className="hidden md:flex items-center space-x-2">
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <Link href="/login">로그인</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="bg-primary hover:bg-primary-hover text-black rounded-xl"
              >
                <Link href="/signup">회원가입</Link>
              </Button>
            </div>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-background">
              <nav className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "text-lg py-2 px-3 rounded-xl transition-all duration-200",
                      pathname === item.href
                        ? "text-foreground font-semibold bg-primary-muted"
                        : "text-muted-foreground hover:bg-background-soft"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                {user ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      handleLogout();
                      setOpen(false);
                    }}
                    className="mt-4 rounded-xl"
                  >
                    로그아웃
                  </Button>
                ) : (
                  <div className="flex flex-col space-y-2 mt-4">
                    <Button
                      asChild
                      variant="outline"
                      className="rounded-xl"
                    >
                      <Link href="/login" onClick={() => setOpen(false)}>
                        로그인
                      </Link>
                    </Button>
                    <Button
                      asChild
                      className="bg-primary hover:bg-primary-hover text-black rounded-xl"
                    >
                      <Link href="/signup" onClick={() => setOpen(false)}>
                        회원가입
                      </Link>
                    </Button>
                  </div>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
