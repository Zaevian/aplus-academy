import { saltFromId, shuffle } from "@/lib/questions";

/**
 * Display order for one question. The salt is the same function A+ practice
 * and the mock exam use, so equal-length ids do not share a shuffle.
 */
export function displayedChoices<T>(questionId: string, choices: readonly T[]): T[] {
  return shuffle([...choices], saltFromId(questionId));
}
