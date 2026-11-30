import type { Transaction } from "dexie";
import type { ProgressSnapshot } from "@/db/client";
import { migrateAplusHref } from "@/lib/aplus-path";

export const APLUS_PROGRESS_ROW = "a-plus";

const OWNED_STORES = [
  "attempts",
  "quizzes",
  "mastery",
  "bookmarks",
  "notes",
  "sessions",
] as const;

/** Copy a version-1 progress row onto the A+ academy id. Does not mutate the input. */
export function progressFromLegacy(local: ProgressSnapshot): ProgressSnapshot {
  const current = migrateAplusHref(local.currentLocation) ?? "/a-plus/start";
  const last = local.lastContentHref
    ? migrateAplusHref(local.lastContentHref)
    : local.lastContentHref;
  return {
    ...local,
    id: APLUS_PROGRESS_ROW,
    academyId: "a-plus",
    currentLocation: current,
    lastContentHref: last,
  };
}

/**
 * Dexie version 2. Copies `local` to `a-plus` once, rewrites stored hrefs,
 * and stamps academyId. Content ids are not changed. The `local` row is kept
 * so a rolled-back build can still open the database.
 */
export async function upgradeAplusProgress(tx: Transaction): Promise<void> {
  const progress = tx.table("progress");
  const existing = await progress.get(APLUS_PROGRESS_ROW);
  if (!existing) {
    const local = (await progress.get("local")) as ProgressSnapshot | undefined;
    if (local) {
      const migrated = progressFromLegacy(local);
      await progress.put(migrated);
      await progress.put({
        ...local,
        currentLocation: migrated.currentLocation,
        lastContentHref: migrated.lastContentHref,
      });
    }
  }

  for (const name of OWNED_STORES) {
    await tx
      .table(name)
      .toCollection()
      .modify((row: { academyId?: string }) => {
        if (!row.academyId) row.academyId = "a-plus";
      });
  }
}
