"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { liveQuery } from "dexie";
import {
  APLUS_PROGRESS_ID,
  db,
  ensureLocalState,
  readAplusProgress,
  type LearnerProfile,
  type Note,
  type ProgressSnapshot,
  type SettingsRow,
  type Bookmark,
  type QuizAttempt,
  type MasteryRow,
} from "@/db/client";
import { touchLocation } from "@/lib/progress-actions";
import { healedUnlocks, sameStringSet } from "@/lib/domain-unlock";
import { usePathname } from "next/navigation";

type AcademyState = {
  ready: boolean;
  profile?: LearnerProfile;
  progress?: ProgressSnapshot;
  settings?: SettingsRow;
  bookmarks: Bookmark[];
  notes: Note[];
  quizzes: QuizAttempt[];
  mastery: MasteryRow[];
  /** Separate snapshot. Studying Electrical does not write the A+ row. */
  electricalProgress?: ProgressSnapshot;
  refresh: () => Promise<void>;
};

const AcademyContext = createContext<AcademyState | null>(null);

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<LearnerProfile>();
  const [progress, setProgress] = useState<ProgressSnapshot>();
  const [settings, setSettings] = useState<SettingsRow>();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [quizzes, setQuizzes] = useState<QuizAttempt[]>([]);
  const [mastery, setMastery] = useState<MasteryRow[]>([]);
  const [electricalProgress, setElectricalProgress] = useState<ProgressSnapshot>();

  const refresh = useCallback(async () => {
    await ensureLocalState();
    setProfile(await db.profiles.get("local"));
    setProgress(await readAplusProgress());
    setSettings(await db.settings.get("local"));
    setBookmarks(await db.bookmarks.toArray());
    setNotes(await db.notes.toArray());
    setQuizzes(await db.quizzes.toArray());
    setMastery(await db.mastery.toArray());
    setReady(true);
  }, []);

  useEffect(() => {
    void (async () => {
      await ensureLocalState();
      const row = await readAplusProgress();
      if (row) {
        const unlocked = healedUnlocks(row);
        if (!sameStringSet(row.unlockedDomainIds, unlocked) || row.id !== APLUS_PROGRESS_ID) {
          await db.progress.put({
            ...row,
            id: APLUS_PROGRESS_ID,
            academyId: "a-plus",
            unlockedDomainIds: unlocked,
            updatedAt: Date.now(),
          });
        }
      }
    })();
    const subs = [
      liveQuery(() => readAplusProgress()).subscribe((p) => {
        if (p) setProgress(p);
        setReady(true);
      }),
      liveQuery(() => db.profiles.get("local")).subscribe(setProfile),
      liveQuery(() => db.settings.get("local")).subscribe((s) => {
        if (s) setSettings(s);
      }),
      liveQuery(() => db.bookmarks.toArray()).subscribe(setBookmarks),
      liveQuery(() => db.notes.toArray()).subscribe(setNotes),
      liveQuery(() => db.quizzes.toArray()).subscribe(setQuizzes),
      liveQuery(() => db.mastery.toArray()).subscribe(setMastery),
      liveQuery(() => db.progress.get("electrical")).subscribe((row) => {
        setElectricalProgress(row);
      }),
    ];
    return () => subs.forEach((s) => s.unsubscribe());
  }, []);

  useEffect(() => {
    if (!ready || !pathname) return;
    if (pathname === "/electrical" || pathname.startsWith("/electrical/")) return;
    void touchLocation(pathname);
  }, [pathname, ready]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      document.documentElement.classList.toggle(
        "reduce-motion",
        mq.matches || Boolean(settings?.reducedMotion),
      );
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [settings?.reducedMotion]);

  const value = useMemo(
    () => ({
      ready,
      profile,
      progress,
      settings,
      bookmarks,
      notes,
      quizzes,
      mastery,
      electricalProgress,
      refresh,
    }),
    [
      ready,
      profile,
      progress,
      settings,
      bookmarks,
      notes,
      quizzes,
      mastery,
      electricalProgress,
      refresh,
    ],
  );

  return (
    <AcademyContext.Provider value={value}>{children}</AcademyContext.Provider>
  );
}

export function useAcademy(): AcademyState {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error("useAcademy must be used within AcademyProvider");
  return ctx;
}
