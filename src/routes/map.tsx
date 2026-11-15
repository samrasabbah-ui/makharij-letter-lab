import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { BookFigure } from "@/components/site/book-figure";
import { MakharijCards } from "@/components/site/lesson-blocks";
import { PageHeader } from "@/components/site/site-shell";
import { bookImage } from "@/lib/book-images";
import { MAKHARIJ, REGIONS, REGION_STYLES, makharijOfRegion, regionById, type RegionId } from "@/lib/makharij";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "خريطة مخارج الحروف التفاعلية — ١٧ مخرجًا" },
      { name: "description", content: "اضغط على أجزاء الفم والحلق لتكتشف المخارج السبعة عشر وحروف كل مخرج." },
      { property: "og:title", content: "خريطة مخارج الحروف التفاعلية" },
      { property: "og:description", content: "١٧ مخرجًا في ٥ مواضع: الجوف والحلق واللسان والشفتان والخيشوم." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MapPage,
});

/** Hotspot positions over the textbook's main-makharij diagram (percent of image box). */
const HOTSPOTS: Record<RegionId, { x: number; y: number }> = {
  khayshum: { x: 45, y: 36 },
  jawf: { x: 53, y: 53 },
  shafatan: { x: 32, y: 58 },
  lisan: { x: 46, y: 69 },
  halq: { x: 63, y: 86 },
};

function MapPage() {
  const [active, setActive] = useState<RegionId>("halq");
  const region = regionById(active);
  const s = REGION_STYLES[active];
  const makharij = makharijOfRegion(active);

  return (
    <div>
      <PageHeader
        eyebrow="الخريطة التفاعلية"
        title="١٧ مخرجًا في ٥ مواضع"
        description="اضغط على الدوائر المرقّمة فوق الرسم لتتعرّف إلى كل مخرج رئيس ومخارجه الفرعية."
      />
      <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2">
        <div className="min-w-0 md:sticky md:top-20 md:self-start">
          <div className="relative overflow-hidden rounded-3xl border-4 border-card bg-card shadow-lift" dir="ltr">
            <img src={bookImage("p5_1")} alt="المخارج الرئيسة للحروف العربية" className="w-full" />
            {REGIONS.map((r) => {
              const pos = HOTSPOTS[r.id];
              const on = r.id === active;
              return (
                <button
                  key={r.id}
                  onClick={() => setActive(r.id)}
                  aria-label={r.name}
                  aria-pressed={on}
                  className={cn(
                    "absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-card font-bold shadow-lift transition-transform",
                    REGION_STYLES[r.id].solid,
                    on ? "z-10 scale-125" : "animate-pulse-ring hover:scale-110",
                  )}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                >
                  {r.order.toLocaleString("ar-EG")}
                </button>
              );
            })}
          </div>
          <div className="mt-4 grid grid-cols-5 gap-1.5">
            {REGIONS.map((r) => (
              <button
                key={r.id}
                onClick={() => setActive(r.id)}
                className={cn(
                  "rounded-2xl px-1 py-2 text-center transition-all",
                  r.id === active ? REGION_STYLES[r.id].solid : cn(REGION_STYLES[r.id].soft, REGION_STYLES[r.id].text),
                )}
              >
                <span className="block font-display text-base leading-tight">{r.name}</span>
                <span className="block text-[10px] opacity-80">
                  {r.makharijCount.toLocaleString("ar-EG")} {r.makharijCount > 2 ? "مخارج" : "مخرج"}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex h-3 overflow-hidden rounded-full" aria-label="توزيع المخارج السبعة عشر">
            {REGIONS.map((r) => (
              <span
                key={r.id}
                className={cn(REGION_STYLES[r.id].solid, r.id !== active && "opacity-35")}
                style={{ width: `${(r.makharijCount / MAKHARIJ.length) * 100}%` }}
              />
            ))}
          </div>
        </div>

        <div key={active} className="min-w-0 animate-pop space-y-4">
          <div className={cn("rounded-3xl p-5", s.soft)}>
            <p className={cn("text-sm font-medium", s.text)}>
              المخرج {region.order.toLocaleString("ar-EG")} · مخرج {region.kind}
            </p>
            <h2 className={cn("mt-1 text-3xl", s.text)}>{region.name}</h2>
            <p className="mt-2 leading-7">{region.definition}</p>
            <p className="mt-2 text-sm text-foreground/75">{region.lettersLabel}</p>
            <Link
              to="/lessons/$lessonId"
              params={{ lessonId: region.lessonId }}
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary"
            >
              ادرس هذا المخرج <ArrowLeft className="size-4" />
            </Link>
          </div>
          <MakharijCards ids={makharij.map((m) => m.id)} />
        </div>
      </div>

      <section className="mx-auto mt-10 max-w-5xl px-4">
        <h2 className="text-2xl">مخطط مخارج الحروف كما في الكتاب</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <BookFigure image="p18_1" caption="صورة المخارج: من الجوف إلى الشفتين" />
          <BookFigure image="p23_1" caption="مخطط مخارج الحروف (اضغط للتكبير)" />
        </div>
      </section>
    </div>
  );
}
