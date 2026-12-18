import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";

/**
 * A project shown as a Dutch bouwbord, the sign at the gate of a building site
 * that says what is built, where, by whom and when.
 */
export function Bouwbord({ project, link = true, headingLevel = 3 }: { project: Project; link?: boolean; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as const;
  return (
    <article className="bouwbord">
      <div className="bouwbord__board">
        <H className="bouwbord__title">
          {project.title}
          <span>{project.place}</span>
        </H>
        <p className="bouwbord__summary">{project.summary}</p>
        <dl className="bouwbord__facts">
          <div>
            <dt>Soort werk</dt>
            <dd>{project.kind}</dd>
          </div>
          <div>
            <dt>Lazka</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Planning</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>
        {link && (
          <Link href={`/projecten/${project.slug}`} className="link-strong">
            Over dit project
          </Link>
        )}
      </div>
      <figure className="bouwbord__photo">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 960px) 58vw, 100vw"
        />
        {project.image.note && <figcaption>{project.image.note}</figcaption>}
      </figure>
    </article>
  );
}
