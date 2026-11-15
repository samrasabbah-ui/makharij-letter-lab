import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/site/site-shell";
import { LESSONS } from "@/lib/lessons";
import { REGION_STYLES } from "@/lib/makharij";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/lessons/")({
  head: () => ({
    meta: [
      { title: "دروس مخارج الحروف — عشرة دروس تفاعلية" },
      { name: "description", content: "دروس مخارج الحروف كما في كتاب التلاوة للصف التاسع: من تعريف المخرج إلى الخيشوم ومراتب الغنة." },
      { property: "og:title", content: "دروس مخارج الحروف" },
      { property: "og:description", content: "عشرة دروس تفاعلية مع تدريبات وأناشيد ورسوم توضيحية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LessonsPage,
});

function LessonsPage() {
  return (
    <div>
      <PageHeader eyebrow="الوحدة كاملة" title="الدروس" description="كل درس فيه الأهداف، والشرح، والرسوم من الكتاب، وتدريبات تتحقق منها بنفسك." />
      <ol className="mx-auto grid max-w-5xl grid-cols-1 gap-4 px-4 md:grid-cols-2">
        {LESSONS.map((l, i) => {
          const s = l.region ? REGION_STYLES[l.region] : null;
          return (
            <li key={l.id} className="min-w-0">
              <Link
                to="/lessons/$lessonId"
                params={{ lessonId: l.id }}
                className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
              >
                <div className="flex items-center gap-3">
                  <span className={cn("grid size-11 place-items-center rounded-2xl font-display text-lg", s ? s.solid : "bg-primary text-primary-foreground")}>
                    {(i + 1).toLocaleString("ar-EG")}
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate text-xl">{l.title}</h2>
                    <p className="text-xs text-muted-foreground">{l.recitation}</p>
                  </div>
                </div>
                <p className="text-sm text-foreground/80">{l.short}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary">
                  ابدأ الدرس <ArrowLeft className="size-4" />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
