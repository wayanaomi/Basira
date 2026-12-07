import {
  LayoutDashboard,
  Route,
  ClipboardCheck,
  ClipboardList,
  BarChart3,
  Target,
  RotateCcw,
  Trophy,
  Settings,
  ShieldCheck,
  Crown,
  LineChart,
} from "lucide-react";

export const NAV_ITEMS = [
  { href: "/dashboard", labelKey: "dashboard", icon: LayoutDashboard, adminOnly: false },
  { href: "/learn", labelKey: "learn", icon: Route, adminOnly: false },
  { href: "/assessments", labelKey: "assessments", icon: ClipboardList, adminOnly: false },
  { href: "/mock", labelKey: "mockExams", icon: ClipboardCheck, adminOnly: false },
  { href: "/mock-analysis", labelKey: "mockAnalysis", icon: LineChart, adminOnly: false },
  { href: "/performance", labelKey: "performance", icon: BarChart3, adminOnly: false },
  { href: "/recommendations", labelKey: "recommendations", icon: Target, adminOnly: false },
  { href: "/wrong-answers", labelKey: "wrongAnswers", icon: RotateCcw, adminOnly: false },
  { href: "/leaderboard", labelKey: "leaderboard", icon: Trophy, adminOnly: false },
  { href: "/settings", labelKey: "settings", icon: Settings, adminOnly: false },
  { href: "/upgrade", labelKey: "upgrade", icon: Crown, adminOnly: false },
  { href: "/admin", labelKey: "admin", icon: ShieldCheck, adminOnly: true },
] as const;
