import { EL_LABS, EL_LEVEL1_LESSONS, EL_LEVEL1_QUESTIONS } from "./level1";
import { EL_LEVEL1_REST_LESSONS, EL_LEVEL1_REST_QUESTIONS } from "./level1-rest";
import { EL_LEVEL1_TAIL_LESSONS, EL_LEVEL1_TAIL_QUESTIONS } from "./level1-tail";
import { EL_LEVEL2_LABS, EL_LEVEL2_LESSONS, EL_LEVEL2_QUESTIONS } from "./level2";
import { EL_LEVEL2_AC_LABS, EL_LEVEL2_AC_LESSONS, EL_LEVEL2_AC_QUESTIONS } from "./level2-ac";
import { EL_LEVEL3_LABS, EL_LEVEL3_LESSONS, EL_LEVEL3_QUESTIONS } from "./level3";
import { EL_LEVEL4_LABS, EL_LEVEL4_LESSONS, EL_LEVEL4_QUESTIONS } from "./level4";
import { EL_LEVEL5_LABS, EL_LEVEL5_LESSONS, EL_LEVEL5_QUESTIONS } from "./level5";
import {
  EL_LEVEL4_CT_LESSONS,
  EL_LEVEL4_CT_QUESTIONS,
  EL_LEVEL6_LABS,
  EL_LEVEL6_LESSONS,
  EL_LEVEL6_QUESTIONS,
} from "./level6";
import { EL_LEVEL7_LABS, EL_LEVEL7_LESSONS, EL_LEVEL7_QUESTIONS } from "./level7";
import { EL_LEVEL8_LESSONS, EL_LEVEL8_QUESTIONS } from "./level8";
import { EL_LEVEL9_LESSONS, EL_LEVEL9_QUESTIONS, EL_STORAGE_LABS } from "./level9";
import { EL_LEVEL10_LABS, EL_LEVEL10_LESSONS, EL_LEVEL10_QUESTIONS } from "./level10";
import { EL_LEVEL11_LABS, EL_LEVEL11_LESSONS, EL_LEVEL11_QUESTIONS } from "./level11";
import { EL_LEVEL12_LABS, EL_LEVEL12_LESSONS, EL_LEVEL12_QUESTIONS } from "./level12";
import { EL_LEVEL13_LESSONS, EL_LEVEL13_QUESTIONS } from "./level13";
import { EL_LEVEL14_LABS, EL_LEVEL14_LESSONS, EL_LEVEL14_QUESTIONS } from "./level14";
import type { ElLab, ElLesson, ElQuestion } from "./model";
import { applyDepth } from "./depth";

const LESSONS: ElLesson[] = [
  ...EL_LEVEL1_LESSONS,
  ...EL_LEVEL1_REST_LESSONS,
  ...EL_LEVEL1_TAIL_LESSONS,
  ...EL_LEVEL2_LESSONS,
  ...EL_LEVEL2_AC_LESSONS,
  ...EL_LEVEL3_LESSONS,
  ...EL_LEVEL4_LESSONS,
  ...EL_LEVEL4_CT_LESSONS,
  ...EL_LEVEL5_LESSONS,
  ...EL_LEVEL6_LESSONS,
  ...EL_LEVEL7_LESSONS,
  ...EL_LEVEL8_LESSONS,
  ...EL_LEVEL9_LESSONS,
  ...EL_LEVEL10_LESSONS,
  ...EL_LEVEL11_LESSONS,
  ...EL_LEVEL12_LESSONS,
  ...EL_LEVEL13_LESSONS,
  ...EL_LEVEL14_LESSONS,
];

const QUESTIONS: ElQuestion[] = [
  ...EL_LEVEL1_QUESTIONS,
  ...EL_LEVEL1_REST_QUESTIONS,
  ...EL_LEVEL1_TAIL_QUESTIONS,
  ...EL_LEVEL2_QUESTIONS,
  ...EL_LEVEL2_AC_QUESTIONS,
  ...EL_LEVEL3_QUESTIONS,
  ...EL_LEVEL4_QUESTIONS,
  ...EL_LEVEL4_CT_QUESTIONS,
  ...EL_LEVEL5_QUESTIONS,
  ...EL_LEVEL6_QUESTIONS,
  ...EL_LEVEL7_QUESTIONS,
  ...EL_LEVEL8_QUESTIONS,
  ...EL_LEVEL9_QUESTIONS,
  ...EL_LEVEL10_QUESTIONS,
  ...EL_LEVEL11_QUESTIONS,
  ...EL_LEVEL12_QUESTIONS,
  ...EL_LEVEL13_QUESTIONS,
  ...EL_LEVEL14_QUESTIONS,
];

const depth = applyDepth(LESSONS, QUESTIONS);
export const ELECTRICAL_LESSONS: ElLesson[] = depth.lessons;
export const ELECTRICAL_QUESTIONS: ElQuestion[] = depth.questions;

export const ELECTRICAL_LABS: ElLab[] = [
  ...EL_LABS,
  ...EL_LEVEL2_LABS,
  ...EL_LEVEL2_AC_LABS,
  ...EL_LEVEL3_LABS,
  ...EL_LEVEL4_LABS,
  ...EL_LEVEL5_LABS,
  ...EL_LEVEL6_LABS,
  ...EL_LEVEL7_LABS,
  ...EL_STORAGE_LABS,
  ...EL_LEVEL10_LABS,
  ...EL_LEVEL11_LABS,
  ...EL_LEVEL12_LABS,
  ...EL_LEVEL14_LABS,
];

const lessonById = new Map(ELECTRICAL_LESSONS.map((lesson) => [lesson.id, lesson]));
const lessonBySlug = new Map(ELECTRICAL_LESSONS.map((lesson) => [lesson.slug, lesson]));
const questionById = new Map(ELECTRICAL_QUESTIONS.map((question) => [question.id, question]));
const labBySlug = new Map(ELECTRICAL_LABS.map((lab) => [lab.slug, lab]));

export function getElectricalLesson(id: string): ElLesson | undefined {
  return lessonById.get(id);
}

export function getElectricalLessonBySlug(slug: string): ElLesson | undefined {
  return lessonBySlug.get(slug);
}

export function getElectricalQuestion(id: string): ElQuestion | undefined {
  return questionById.get(id);
}

export function getElectricalLab(slug: string): ElLab | undefined {
  return labBySlug.get(slug);
}

export function electricalLessonHref(lesson: ElLesson): string {
  return `/electrical/lessons/${lesson.slug}`;
}
