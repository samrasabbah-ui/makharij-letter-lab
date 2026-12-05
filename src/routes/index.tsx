import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, Gamepad2, Map, Sparkles, Type } from "lucide-react";
import coverAsset from "@/assets/makharij-cover.jpg.asset.json";
import bgAsset from "@/assets/makharij-bg.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { bookImage } from "@/lib/book-images";
import { LESSONS } from "@/lib/lessons";
import { REGIONS, REGION_STYLES, lettersOfRegion } from "@/lib/makharij";
import { cn } from "@/lib/utils";

const SITE_ORIGIN = "https://makharij-letter-lab.lovable.app";
const COVER_URL = `${SITE_ORIGIN}${coverAsset.url}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مخارج الحروف — تعلّم تفاعلي لطلبة الصف التاسع" },
      {
        name: "description",
        content: "دروس تفاعلية في مخارج الحروف العربية: الجوف والحلق واللسان والشفتان والخيشوم، مع تدريبات وخريطة واختبارات.",
      },
      { property: "og:title", content: "مخارج الحروف — تعلّم تفاعلي" },
      { property: "og:description", content: "١٧ مخرجًا في ٥ مواضع: دروس وتدريبات وألعاب لتعلّم مخارج الحروف." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: COVER_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: COVER_URL },
    ],
  }),
  component: Index,
});

const TOOLS = [
  { to: "/letters", title: "مستكشف الحروف", text: "اضغط على أي حرف لترى مخرجه ورسمه التوضيحي.", icon: Type },
  { to: "/map", title: "الخريطة التفاعلية", text: "اكتشف المخارج السبعة عشر على رسم الفم والحلق.", icon: Map },
  { to: "/quiz", title: "اختبر نفسك", text: "أسئلة متجددة ولعبة لتصنيف الحروف في مخارجها.", icon: Gamepad2 },
  { to: "/tutor", title: "المعلّم الذكي", text: "اكتب ما يصعب عليك، واحصل على شرح وتمارين مخصّصة لك.", icon: Sparkles },
] as const;

function Index() {
  return (
    <div>
      {/* Hero — غلاف الوحدة كخلفية للصفحة الأولى فقط */}
      <section className="relative isolate overflow-hidden bg-hero text-primary-foreground">
        <img
          src={bgAsset.url}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_45%] md:object-[50%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/85 via-primary/60 to-primary/85" />
        <div className="pattern-star absolute inset-0 -z-10 opacity-30" />
        <div className="relative mx-auto grid max-w-5xl gap-8 px-4 pb-12 pt-10 md:grid-cols-[1.1fr_1fr] md:items-center md:py-16">
          <div className="min-w-0">
            <p className="inline-flex rounded-full bg-primary-foreground/10 px-3 py-1 text-xs">
              كتاب التلاوة · الصف التاسع
            </p>
            <h1 className="mt-4 text-5xl leading-tight md:text-6xl">مخارج الحروف</h1>
            <p className="mt-3 max-w-md text-lg leading-8 opacity-90">
              لكلّ حرفٍ مكانٌ خاصٌّ يخرج منه. تعلّم أين ينقطع صوت كل حرف، وجرّب بنفسك، ثم اختبر فهمك.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="lg">
                <Link to="/lessons/$lessonId" params={{ lessonId: "definition" }}>
                  ابدأ الدرس الأول <ArrowLeft />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg">
                <Link to="/quiz">اختبر نفسك</Link>
              </Button>
            </div>
            <dl className="mt-8 grid max-w-sm grid-cols-3 gap-3 text-center">
              {[
                ["١٧", "مخرجًا"],
                ["٥", "مواضع رئيسة"],
                ["١٠", "دروس"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-primary-foreground/10 py-3">
                  <dt className="font-display text-3xl text-gold">{n}</dt>
                  <dd className="text-xs opacity-85">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Link to="/map" className="group relative block min-w-0">
            <div className="animate-float overflow-hidden rounded-3xl border-4 border-primary-foreground/15 bg-card shadow-lift">
              <img src={bookImage("p5_1")} alt="المخارج الرئيسة للحروف العربية" className="w-full" />
            </div>
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-foreground shadow-lift">
              اضغط لاستكشاف الخريطة
            </span>
          </Link>
        </div>
      </section>

      {/* Definition */}
      <section className="mx-auto max-w-5xl px-4 pt-10">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:flex md:items-center md:gap-8">
          <div className="flex-1">
            <p className="text-sm font-medium text-accent">ما المخرج؟</p>
            <p className="mt-2 font-display text-2xl leading-10 md:text-3xl">محلّ خروج الحرف حيث ينقطع عنده الصوت.</p>
            <p className="mt-2 text-muted-foreground">
              لنعرف مخرج أي حرف ننطقه ساكنًا أو مشددًا بعد همزة متحركة.
            </p>
          </div>
          <div className="mt-5 flex justify-center gap-3 md:mt-0">
            {["أَبْ", "إِبْ", "أُبْ"].map((t) => (
              <span key={t} className="grid size-16 place-items-center rounded-2xl bg-lisan-soft font-quran text-3xl text-lisan">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="mx-auto max-w-5xl px-4 pt-12">
        <h2 className="text-2xl md:text-3xl">المخارج الرئيسة الخمسة</h2>
        <p className="mt-1 text-muted-foreground">اختر مخرجًا لتبدأ درسه.</p>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">
          {REGIONS.map((r) => {
            const s = REGION_STYLES[r.id];
            const letters = lettersOfRegion(r.id);
            return (
              <Link
                key={r.id}
                to="/lessons/$lessonId"
                params={{ lessonId: r.lessonId }}
                className={cn(
                  "group flex flex-col justify-between rounded-3xl p-4 transition-all hover:-translate-y-1 hover:shadow-lift",
                  s.soft,
                  r.id === "khayshum" && "col-span-2 md:col-span-1",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cn("grid size-8 place-items-center rounded-full text-sm font-bold", s.solid)}>
                    {r.order.toLocaleString("ar-EG")}
                  </span>
                  <span className="text-[11px] text-muted-foreground">مخرج {r.kind}</span>
                </div>
                <h3 className={cn("mt-4 text-2xl", s.text)}>{r.name}</h3>
                <p className="mt-1 text-xs leading-5 text-foreground/75">{r.lettersLabel}</p>
                <p className={cn("mt-3 font-quran text-2xl leading-none tracking-wide", s.text)}>
                  {letters.length ? letters.map((l) => l.char).join(" ") : "غُنّة"}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Lessons path */}
      <section className="mx-auto max-w-5xl px-4 pt-12">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl">مسار الدروس</h2>
            <p className="mt-1 text-muted-foreground">عشرة دروس مرتبة كما في الكتاب.</p>
          </div>
          <Link to="/lessons" className="text-sm font-medium text-primary">
            كل الدروس
          </Link>
        </div>
        <ol className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {LESSONS.map((l, i) => {
            const s = l.region ? REGION_STYLES[l.region] : null;
            return (
              <li key={l.id} className="min-w-0">
                <Link
                  to="/lessons/$lessonId"
                  params={{ lessonId: l.id }}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft transition-all hover:border-primary/40"
                >
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-2xl font-display text-lg",
                      s ? s.solid : "bg-primary text-primary-foreground",
                    )}
                  >
                    {(i + 1).toLocaleString("ar-EG")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-lg">{l.title}</span>
                    <span className="block truncate text-sm text-muted-foreground">{l.short}</span>
                  </span>
                  <ArrowLeft className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-5xl px-4 pt-12">
        <h2 className="text-2xl md:text-3xl">تعلّم باللعب</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {TOOLS.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className="group rounded-3xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                <t.icon className="size-6" />
              </span>
              <h3 className="mt-4 text-xl">{t.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-gold-soft p-4 text-sm">
          <BookOpen className="size-5 shrink-0 text-shafatan" />
          <p>
            <b>فائدة:</b> لُبّ (أساس) علم التجويد مخارج الحروف وصفاتها.
          </p>
        </div>
      </section>
    </div>
  );
}
