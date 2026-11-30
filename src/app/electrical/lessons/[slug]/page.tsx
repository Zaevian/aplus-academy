import { notFound } from "next/navigation";
import { ElectricalLessonView } from "@/components/electrical/lesson-view";
import { getElectricalLessonBySlug } from "@/content/electrical";

export default async function ElectricalLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getElectricalLessonBySlug(slug);
  if (!lesson) notFound();
  return <ElectricalLessonView lesson={lesson} />;
}
