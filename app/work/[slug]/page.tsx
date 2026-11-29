import Image from "next/image";
import Link from "next/link";
import { CasePoster } from "@/components/CardArt";
import { ChapterSpy } from "@/components/ChapterSpy";
import { cardArt } from "@/content/card-art";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy, type Block } from "@/content/case-studies";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { BrandProcess } from "@/components/BrandProcess";
import { Label, Recipe } from "@/components/Label";
import { PicassoShowcase } from "@/components/PicassoShowcase";
import { healthDiagrams } from "@/components/HealthDiagrams";
import { dibbyDiagrams } from "@/components/DibbyDiagrams";
import { provisioningDiagrams } from "@/components/ProvisioningDiagrams";
import { merchantDiagrams } from "@/components/MerchantDiagrams";

const diagrams = { ...healthDiagrams, ...dibbyDiagrams, ...provisioningDiagrams, ...merchantDiagrams };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return { title: `${cs.title}, ${cs.subtitle}`, description: cs.summary };
}

const Check = () => (
  <svg className="chk" viewBox="0 0 18 18" aria-hidden="true">
    <rect x="2" y="2" width="14" height="14" rx="4" />
    <path className="tick" d="M5 9.5l2.8 2.8L13 6.5" />
  </svg>
);

function Render({ b }: { b: Block }) {
  switch (b.type) {
    case "h2":
      return <h2>{b.text}</h2>;
    case "h3":
      return <h3>{b.text}</h3>;
    case "p":
      return <p>{b.text}</p>;
    case "list":
      return (
        <ul className="ticks">
          {b.items.map((i) => (
            <li key={i}>
              <Check />
              <span>{i}</span>
            </li>
          ))}
        </ul>
      );
    case "numbered":
      return (
        <ol>
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      );
    case "process":
      return <BrandProcess />;
    case "picasso":
      return <PicassoShowcase />;
    case "code":
      return (
        <figure className="code">
          <pre>{b.text}</pre>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case "video":
      return (
        <figure className="video">
          <div className="frame">
            <iframe src={b.src} title={b.title} loading="lazy" allow="fullscreen" allowFullScreen />
          </div>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case "links":
      return (
        <ul className="ticks">
          {b.items.map((l) => (
            <li key={l.href}>
              <Check />
              {l.href.startsWith("/") ? (
                <Link href={l.href}>{l.label}</Link>
              ) : (
                <a href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      );
    case "note":
      return <blockquote className="aside">{b.text}</blockquote>;
    case "diagram": {
      const D = diagrams[b.name];
      return <D />;
    }
    case "decision":
      return (
        <div className="decision">
          <dl>
            <dt>The problem</dt>
            <dd>{b.problem}</dd>
            {b.instead && (
              <>
                <dt>Instead of</dt>
                <dd>{b.instead}</dd>
              </>
            )}
            <dt>We chose</dt>
            <dd className="chose">{b.chose}</dd>
            <dt>Why</dt>
            <dd>{b.why}</dd>
          </dl>
        </div>
      );
    case "screens":
      return (
        <div className="ph">
          {b.text}
        </div>
      );
    case "chapter":
      return (
        <h2 className="chapter" id={b.id}>
          {b.title}
        </h2>
      );
    case "shots":
      return (
        <figure className={`plate shots n${b.items.length}`}>
          <div className="plate-top" aria-hidden="true" />
          <div className="shots-row" role="img" aria-label={b.alt}>
            {b.items.map(([file, label], i) => (
              <div className="shot" key={file}>
                <div className="shot-img" style={b.ratio ? { aspectRatio: b.ratio } : undefined}>
                  <Image src={`${b.dir}/${file}`} alt="" width={360} height={640} sizes="(max-width: 800px) 45vw, 240px" />
                </div>
                <span className="shot-label">
                  <i>{String(i + 1).padStart(2, "0")}</i> {label}
                </span>
              </div>
            ))}
          </div>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case "figure":
      return (
        <figure className="plate shot">
          <div className="plate-top" aria-hidden="true" />
          <div className="plate-img">
            <Image src={b.src} alt={b.alt} width={b.width} height={b.height} sizes="(max-width: 800px) 100vw, 760px" />
          </div>
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();
  const others = caseStudies.filter((c) => c.slug !== cs.slug);

  return (
    <>
      <Nav wide />
      <main id="top" className="cs" style={{ ["--plate" as string]: cardArt[cs.slug]?.plate ?? "#1D2228", ["--plate-name" as string]: JSON.stringify(cs.title) }}>
        <div className="cs-layout">
        <article>
          <Link className="back" href="/#work">
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M12 7H2M6 3 2 7l4 4" />
            </svg>
            All work
          </Link>
          <CasePoster slug={cs.slug} kicker={cs.date} mark={cs.label.origin}>
            <h1>
              {cs.title} <span>{cs.subtitle}</span>
            </h1>
          </CasePoster>
          {cs.body.some((x) => x.type === "chapter") && (
            <nav className="chapters" aria-label="In this case study">
              {cs.body.flatMap((x) => (x.type === "chapter" ? [x] : [])).map((c, i) => (
                <a key={c.id} href={`#${c.id}`}>
                  <i>{String(i + 1).padStart(2, "0")}</i> {c.short}
                </a>
              ))}
            </nav>
          )}
          {cs.body.some((x) => x.type === "chapter") && <ChapterSpy />}
          <p className="demo-note">All product screens in this case study use made-up demo data. Names, businesses, numbers and IDs are not real customers, and anything identifying has been blurred.</p>
          <div className="bag-inline">
            <Label cs={cs} />
          </div>
          <p className="summary">{cs.summary}</p>
          {cs.cover && (
            <figure className="cover">
              <Image src={cs.cover.src} alt={cs.cover.alt} width={cs.cover.width} height={cs.cover.height} priority sizes="(max-width: 800px) 100vw, 760px" />
            </figure>
          )}
          <div className="impact">
            <h2>
              Impact
            </h2>
            <ul className="ticks">
              {cs.impact.map((i) => (
                <li key={i}>
                  <Check />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <Recipe cs={cs} />
          {cs.body.map((b, i) => (
            <Render key={i} b={b} />
          ))}
          <nav className="next" aria-label="More case studies">
            {others.map((o) => (
              <Link key={o.slug} href={`/work/${o.slug}`}>
                <span>Next case study</span>
                <b>
                  {o.title}, {o.subtitle.charAt(0).toLowerCase() + o.subtitle.slice(1)}
                </b>
              </Link>
            ))}
          </nav>
        </article>
        <aside className="bag-side" aria-label="Project label, floating">
          <Label cs={cs} />
        </aside>
        </div>
        <Footer />
      </main>
    </>
  );
}
