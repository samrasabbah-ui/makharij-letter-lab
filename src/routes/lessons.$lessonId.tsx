import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Sparkles, Target } from "lucide-react";
import { LessonBlock } from "@/components/site/lesson-blocks";
import { LessonQuiz } from "@/components/site/lesson-quiz";
import { LessonAudio } from "@/components/site/lesson-audio";
import { LESSONS, lessonById } from "@/lib/lessons";
import { REGION_STYLES } from "@/lib/makharij";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/lessons/$lessonId")({
  loader: ({ params }) => {
    const lesson = lessonById(params.lessonId);
    if (!lesson) throw notFound();
    return { lessonId: lesson.id, title: lesson.title, short: lesson.short };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — دروس مخارج الحروف` },
          { name: "description", content: `${loaderData.title}: ${loaderData.short}. شرح وتدريبات تفاعلية من كتاب التلاوة.` },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.short },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "الدرس غير موجود" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="text-2xl">الدرس غير موجود</h1>
      <Link to="/lessons" className="mt-4 inline-block text-primary">
        العودة إلى الدروس
      </Link>
    </div>
  ),
  component: LessonPage,
});

function LessonPage() {
  const { lessonId } = Route.useLoaderData();
  const lesson = lessonById(lessonId);
  if (!lesson) throw notFound();
  const index = LESSONS.findIndex((l) => l.id === lesson.id);
  const prev = LESSONS[index - 1];
  const next = LESSONS[index + 1];
  const s = lesson.region ? REGION_STYLES[lesson.region] : null;

  return (
    <article className="pb-6">
      <header className={cn("border-b border-border", s ? s.soft : "bg-primary-soft")}>
        <div className="mx-auto max-w-3xl px-4 pb-6 pt-6">
          <p className="text-sm text-muted-foreground">
            الدرس {(index + 1).toLocaleString("ar-EG")} من {LESSONS.length.toLocaleString("ar-EG")}
          </p>
          <h1 className={cn("mt-1 text-3xl md:text-4xl", s ? s.text : "text-primary")}>{lesson.title}</h1>
          <p className="mt-1 text-base text-foreground/80">التلاوة: {lesson.recitation}</p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-card">
            <div
              className={cn("h-full rounded-full", s ? s.solid : "bg-primary")}
              style={{ width: `${((index + 1) / LESSONS.length) * 100}%` }}
            />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-5 px-4 pt-6">
        <section className="rounded-2xl border border-gold/50 bg-gold-soft p-5">
          <h2 className="mb-2 flex items-center gap-2 text-lg">
            <Target className="size-5 text-shafatan" /> الأهداف
          </h2>
          <p className="mb-2 text-sm text-muted-foreground">يتوقّع من الطلبة في نهاية الدرس أن يكونوا قادرين على:</p>
          <ol className="list-inside list-[arabic-indic] space-y-1 text-[16px] leading-7">
            {lesson.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ol>
        </section>

        <LessonAudio key={lesson.id}>
          {lesson.blocks.map((b, i) => (
            <LessonBlock key={`${lesson.id}-${i}`} block={b} />
          ))}
        </LessonAudio>

        <Link
          to="/tutor"
          search={{ lesson: lesson.id }}
          className="flex items-center gap-3 rounded-2xl border border-dashed border-primary/40 bg-primary-soft p-4"
        >
          <Sparkles className="size-5 shrink-0 text-primary" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-primary">هل يصعب عليك شيء في هذا الدرس؟</span>
            <span className="block text-xs text-muted-foreground">اكتب ملاحظتك للمعلّم الذكي ليشرح لك ويعطيك تمارين.</span>
          </span>
          <ArrowLeft className="size-4 shrink-0 text-primary" />
        </Link>

        <LessonQuiz key={lesson.id} questions={lesson.quiz} />

        <nav className="grid grid-cols-2 gap-3 pt-4">
          {prev ? (
            <Link
              to="/lessons/$lessonId"
              params={{ lessonId: prev.id }}
              className="flex items-center gap-2 rounded-2xl border border-border bg-card p-4 shadow-soft"
            >
              <ArrowRight className="size-4 shrink-0" />
              <span className="min-w-0">
                <span className="block text-xs text-muted-foreground">السابق</span>
                <span className="block truncate text-sm font-medium">{prev.title}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to="/lessons/$lessonId"
              params={{ lessonId: next.id }}
              className="flex items-center justify-end gap-2 rounded-2xl bg-primary p-4 text-end text-primary-foreground shadow-lift"
            >
              <span className="min-w-0">
                <span className="block text-xs opacity-80">التالي</span>
                <span className="block truncate text-sm font-medium">{next.title}</span>
              </span>
              <ArrowLeft className="size-4 shrink-0" />
            </Link>
          ) : (
            <Link
              to="/quiz"
              className="flex items-center justify-end gap-2 rounded-2xl bg-accent p-4 text-end text-accent-foreground shadow-lift"
            >
              <span>
                <span className="block text-xs opacity-80">أنهيت الدروس</span>
                <span className="block text-sm font-medium">اختبر نفسك</span>
              </span>
              <ArrowLeft className="size-4" />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
