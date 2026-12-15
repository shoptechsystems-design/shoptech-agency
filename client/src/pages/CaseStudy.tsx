import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRoute } from "wouter";
import SiteLayout from "@/components/SiteLayout";
import { Eyebrow } from "@/components/brand";
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import { breadcrumbLd, usePageMeta } from "@/lib/seo";
import NotFound from "./NotFound";

export function CaseStudyIndex() {
  usePageMeta(
    "Case Studies | ShopTech Systems",
    "Real projects we have built: a dispatch SaaS platform, a freight dispatch website and a dual-brand freight and flooring site. See what each one does.",
    { jsonLd: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Case studies", path: "/work" }])] }
  );
  return (
    <SiteLayout>
      <section className="container">
        <Eyebrow>Our work</Eyebrow>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Case studies</h1>
        <p className="mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Live projects we have built, with what each one does and how it is put together.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CASE_STUDIES.map((c, i) => (
            <a key={c.slug} href={`/work/${c.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg">
              <img
                src={c.image.replace(/\.webp$/, "-640.webp")}
                srcSet={`${c.image.replace(/\.webp$/, "-640.webp")} 640w, ${c.image} 1200w`}
                sizes="(min-width: 768px) 400px, 100vw"
                alt={`${c.title} website`}
                width={640}
                height={336}
                loading={i === 0 ? "eager" : "lazy"}
                className="aspect-[1200/630] w-full border-b border-slate-100 object-cover object-top"
              />
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-teal-700">{c.category}</span>
                <h2 className="mt-2 text-lg font-semibold leading-snug text-slate-900 text-balance">{c.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{c.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700">
                  Read the case study <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}

export function CaseStudyPage() {
  const [, params] = useRoute("/work/:slug");
  const c = params ? getCaseStudy(params.slug) : undefined;
  usePageMeta(
    c ? `${c.title} | ShopTech Systems`.length <= 62 ? `${c.title} | ShopTech Systems` : c.title : "Not found | ShopTech Systems",
    c?.description ?? "",
    c
      ? {
          preload: { src: c.image },
          jsonLd: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Case studies", path: "/work" }, { name: c.title, path: `/work/${c.slug}` }])],
        }
      : { noindex: true }
  );
  if (!c) return <NotFound />;
  const others = CASE_STUDIES.filter((x) => x.slug !== c.slug);

  return (
    <SiteLayout>
      <article className="container">
        <a href="/work" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900">
          Case studies
        </a>
        <header className="mt-6 max-w-4xl">
          <span className="font-mono text-[11px] uppercase tracking-wider text-teal-700">{c.category}</span>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-900 text-balance sm:text-5xl">{c.title}</h1>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">{c.summary}</p>
          <a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-tech-glow mt-6 inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white">
            Visit the live site <ArrowUpRight className="h-4 w-4" />
          </a>
        </header>

        <img
          src={c.image}
          alt={`${c.title} website homepage`}
          width={1200}
          height={630}
          loading="eager"
          {...{ fetchPriority: "high" as const }}
          className="mt-8 aspect-[1200/630] w-full rounded-2xl border border-slate-200 object-cover object-top"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 text-[15px] leading-7 text-slate-700 sm:text-base sm:leading-8 lg:col-span-8">
            {c.sections.map((s) => (
              <section key={s.h} className="space-y-4">
                <h2 className="pt-4 text-xl font-semibold text-slate-900 sm:text-2xl">{s.h}</h2>
                {s.p?.map((t, j) => <p key={j}>{t}</p>)}
                {s.list && (
                  <ul className="list-disc space-y-2 pl-6">
                    {s.list.map((t, j) => <li key={j}>{t}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 lg:sticky lg:top-28">
              <h2 className="text-base font-semibold text-slate-900">At a glance</h2>
              <dl className="mt-4 space-y-4 text-sm">
                {c.glance.map((g) => (
                  <div key={g.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{g.label}</dt>
                    <dd className="mt-1 text-slate-800">{g.value}</dd>
                  </div>
                ))}
              </dl>
              <a href="/#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800">
                Talk about a similar project <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="text-xl font-semibold text-slate-900">More case studies</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {others.map((o) => (
              <a key={o.slug} href={`/work/${o.slug}`} className="rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-lg">
                <span className="font-mono text-[11px] uppercase tracking-wider text-teal-700">{o.category}</span>
                <h3 className="mt-2 text-base font-semibold text-slate-900">{o.title}</h3>
              </a>
            ))}
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}
