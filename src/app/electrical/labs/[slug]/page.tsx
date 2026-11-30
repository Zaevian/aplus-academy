import { notFound } from "next/navigation";
import { CoulombLab, GeneratorLab, KclLab, LineLab, MeterLab, MotorLab, OhmLab, PhasorLab, RlcLab, ScopeLab, SeriesParallelLab, TheveninLab, TransformerLab, TransientLab } from "@/components/electrical/labs";
import { getElectricalLab } from "@/content/electrical";

export default async function ElectricalLabPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lab = getElectricalLab(slug);
  if (!lab) notFound();
  return (
    <main className="mx-auto max-w-3xl space-y-4 px-4 py-8">
      <h1 className="text-2xl font-semibold">{lab.title}</h1>
      <p className="text-sm leading-6 text-muted-foreground">{lab.description}</p>
      {lab.component === "OhmLab" ? <OhmLab labId={lab.id} /> : null}
      {lab.component === "SeriesParallelLab" ? <SeriesParallelLab labId={lab.id} /> : null}
      {lab.component === "KclLab" ? <KclLab labId={lab.id} /> : null}
      {lab.component === "TheveninLab" ? <TheveninLab labId={lab.id} /> : null}
      {lab.component === "TransientLab" ? <TransientLab labId={lab.id} /> : null}
      {lab.component === "CoulombLab" ? <CoulombLab labId={lab.id} /> : null}
      {lab.component === "PhasorLab" ? <PhasorLab labId={lab.id} /> : null}
      {lab.component === "RlcLab" ? <RlcLab labId={lab.id} /> : null}
      {lab.component === "MeterLab" ? <MeterLab labId={lab.id} /> : null}
      {lab.component === "ScopeLab" ? <ScopeLab labId={lab.id} /> : null}
      {lab.component === "GeneratorLab" ? <GeneratorLab labId={lab.id} /> : null}
      {lab.component === "TransformerLab" ? <TransformerLab labId={lab.id} /> : null}
      {lab.component === "MotorLab" ? <MotorLab labId={lab.id} /> : null}
      {lab.component === "LineLab" ? <LineLab labId={lab.id} /> : null}
    </main>
  );
}
