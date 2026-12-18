import type { Metadata } from "next";
import { Bouwbord } from "@/components/Bouwbord";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projecten",
  description: "Projecten van Lazka in Drunen en omgeving, zoals de transformatie van Grotestraat 133 in Drunen.",
  alternates: { canonical: "/projecten" },
};

export default function ProjectenPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs trail={[["/projecten", "Projecten"]]} />
          <h1 className="display">Projecten</h1>
          <p className="lead">We laten hier alleen ons eigen werk zien, met eigen foto&apos;s. Nieuwe projecten zetten we erbij zodra ze klaar zijn.</p>
        </div>
      </section>
      <section className="section section--tight">
        <div className="wrap project-list">
          {projects.map((p) => (
            <Bouwbord key={p.slug} project={p} headingLevel={2} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
