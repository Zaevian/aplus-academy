import { aplus } from "@/lib/aplus-path";
import {
  BookMarked,
  BookOpen,
  ClipboardList,
  Gauge,
  GraduationCap,
  Compass,
  Library,
  Search,
  ListChecks,
  MonitorPlay,
  Repeat,
  Settings,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
};

export const PRIMARY_NAV: NavItem[] = [
  { href: aplus("/start"), label: "Start here", shortLabel: "Start", icon: Compass },
  { href: aplus("/course"), label: "Full course map", shortLabel: "Map", icon: BookOpen },
  { href: aplus("/course/core-1"), label: "Core 1", shortLabel: "Core 1", icon: GraduationCap },
  { href: aplus("/course/core-2"), label: "Core 2", shortLabel: "Core 2", icon: GraduationCap },
  { href: aplus("/labs"), label: "Labs", shortLabel: "Labs", icon: Wrench },
  { href: aplus("/practice"), label: "Practice", shortLabel: "Practice", icon: ListChecks },
  { href: aplus("/review"), label: "Review Queue", shortLabel: "Review", icon: Repeat },
  { href: aplus("/exam"), label: "Exam Simulator", shortLabel: "Exam", icon: MonitorPlay },
  { href: aplus("/search"), label: "Search", shortLabel: "Search", icon: Search },
  { href: aplus("/glossary"), label: "Glossary", shortLabel: "Glossary", icon: Library },
  { href: aplus("/progress"), label: "Progress / overview", shortLabel: "Progress", icon: Gauge },
  { href: aplus("/notes"), label: "Notes", shortLabel: "Notes", icon: BookMarked },
  { href: aplus("/objectives"), label: "Objectives", shortLabel: "Objectives", icon: ClipboardList },
  { href: aplus("/settings"), label: "Settings", shortLabel: "Settings", icon: Settings },
];

export const MOBILE_TAB_HREFS = [
  aplus("/start"),
  aplus("/course/core-1"),
  aplus("/course/core-2"),
  aplus("/labs"),
  aplus("/search"),
] as const;
