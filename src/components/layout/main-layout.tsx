"use client";

import { Header } from "./header";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="relative min-h-screen bg-background">
      <Header />
      <main className="container px-4 py-6">{children}</main>
    </div>
  );
}
