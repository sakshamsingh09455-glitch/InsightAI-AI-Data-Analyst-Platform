"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BrainCircuit, BrushCleaning, ChartNoAxesCombined, Database, Home, LineChart, Lock, Share2, Shield, Sparkles, Wand2 } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: ChartNoAxesCombined },
  { href: "/datasets", label: "Datasets", icon: Database },
  { href: "/analyst", label: "AI Analyst", icon: BrainCircuit },
  { href: "/charts", label: "Charts", icon: BarChart3 },
  { href: "/builder", label: "Builder", icon: Wand2 },
  { href: "/forecasting", label: "Forecasting", icon: LineChart },
  { href: "/cleaning", label: "Cleaning", icon: BrushCleaning },
  { href: "/admin", label: "Admin", icon: Shield },
  { href: "/shared/demo", label: "Shared", icon: Share2 }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-steel/80 bg-white/92 px-4 py-5 backdrop-blur lg:block">
        <Link href="/" className="flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded bg-ink text-white">
            <Sparkles size={20} />
          </span>
          <span>
            <span className="block text-lg font-semibold">InsightAI</span>
            <span className="block text-xs text-slate-500">AI Data Analyst</span>
          </span>
        </Link>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 rounded px-3 py-2.5 text-sm font-medium transition",
                  active ? "bg-ink text-white" : "text-slate-600 hover:bg-panel hover:text-ink"
                )}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-5 left-4 right-4 rounded border border-steel bg-panel p-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Lock size={16} />
            Enterprise-ready
          </div>
          <p className="mt-1 text-xs leading-5 text-slate-600">Workspace auth, audit logs, and RBAC are mapped into the roadmap.</p>
        </div>
      </aside>
      <main className="lg:pl-64">
        <div className="mx-auto min-h-screen max-w-7xl px-4 py-5 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}
