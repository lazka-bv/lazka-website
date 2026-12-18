import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title}, ${p.place}`,
    description: p.summary,
    alternates: { canonical: `/projecten/${p.slug}` },
    openGraph: { images: [{ url: p.image.src, width: p.image.width, height: p.image.height, alt: p.image.alt }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs
            trail={[
              ["/projecten", "Projecten"],
              [`/projecten/${p.slug}`, p.title],
            ]}
          />
          <h1 className="display">
            {p.title}, {p.place}
          </h1>
          <p className="lead">{p.summary}</p>
        </div>
      </section>
      <section className="section section--tight">
        <div className="wrap">
          <figure className="project-photo">
            <Image src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} sizes="(min-width: 1280px) 1200px, 100vw" priority />
            {p.image.note && <figcaption>{p.image.note}</figcaption>}
          </figure>
          <div className="split project-body">
            <div className="prose">
              {p.body.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <p>
                <Link href="/diensten/renovatie" className="link-strong">
                  Meer over renovatie en transformatie
                </Link>
              </p>
            </div>
            <dl className="ledger ledger--light">
              <div>
                <dt>Soort werk</dt>
                <dd>{p.kind}</dd>
              </div>
              <div>
                <dt>Plaats</dt>
                <dd>
                  {p.title}, {p.place}
                </dd>
              </div>
              <div>
                <dt>Lazka</dt>
                <dd>{p.role}</dd>
              </div>
              <div>
                <dt>Planning</dt>
                <dd>{p.status}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
