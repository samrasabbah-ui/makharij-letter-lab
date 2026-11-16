import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Eye, EyeOff, Lightbulb, Loader2, NotebookPen, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { LetterChip } from "@/components/site/letter-tile";
import { PageHeader } from "@/components/site/site-shell";
import { LESSONS } from "@/lib/lessons";
import { letterById } from "@/lib/makharij";
import { NOTE_MAX, NOTE_MIN, makhrajNameOfLetter, type TutorExercise, type TutorReply } from "@/lib/tutor";
import { askTutor } from "@/lib/tutor.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tutor")({
  validateSearch: (search: Record<string, unknown>): { lesson?: string } => {
    const lesson = search["lesson"];
    return typeof lesson === "string" && LESSONS.some((l) => l.id === lesson) ? { lesson } : {};
  },
  head: () => ({
    meta: [
      { title: "المعلّم الذكي — شرح وتمارين مخصّصة في مخارج الحروف" },
      {
        name: "description",
        content: "اكتب ملاحظاتك أو ما يصعب عليك في مخارج الحروف، واحصل على شرح مبسّط وتمارين مناسبة لك.",
      },
      { property: "og:title", content: "المعلّم الذكي لمخارج الحروف" },
      { property: "og:description", content: "شرح مخصّص وتمارين متدرّجة بناءً على ملاحظاتك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TutorPage,
});

const SUGGESTIONS = [
  "أخلط بين السين والصاد ولا أعرف الفرق.",
  "لا أفرّق بين مخرج العين والحاء.",
  "أجد صعوبة في نطق الضاد.",
  "متى تكون الواو مدّية ومتى تكون غير مدّية؟",
  "لا أفهم ما معنى المخرج المقدَّر.",
];

type SavedNote = { id: string; at: number; note: string; lessonId: string | null; reply: TutorReply };
const STORAGE_KEY = "makharij-tutor-notes";
const MAX_SAVED = 12;

function loadNotes(): SavedNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? (JSON.parse(raw) as SavedNote[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
function storeNotes(list: SavedNote[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, MAX_SAVED)));
  } catch {
    /* storage full or blocked — keep working without saving */
  }
}

function TutorPage() {
  const search = Route.useSearch();
  const ask = useServerFn(askTutor);
  const [note, setNote] = useState("");
  const [lessonId, setLessonId] = useState<string>(search.lesson ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [current, setCurrent] = useState<SavedNote | null>(null);
  const [saved, setSaved] = useState<SavedNote[]>([]);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => setSaved(loadNotes()), []);

  const trimmed = note.trim();
  const canSend = trimmed.length >= NOTE_MIN && trimmed.length <= NOTE_MAX && !loading;

  async function submit() {
    if (!canSend) return;
    setLoading(true);
    setError(null);
    setCurrent(null);
    try {
      const res = await ask({ data: { note: trimmed, lessonId: lessonId || null } });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      const entry: SavedNote = {
        id: crypto.randomUUID(),
        at: Date.now(),
        note: trimmed,
        lessonId: lessonId || null,
        reply: res.reply,
      };
      setCurrent(entry);
      const next = [entry, ...saved].slice(0, MAX_SAVED);
      setSaved(next);
      storeNotes(next);
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch {
      setError("تعذّر الاتصال بالمعلّم الذكي. تأكّد من الإنترنت وحاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  function removeNote(id: string) {
    const next = saved.filter((n) => n.id !== id);
    setSaved(next);
    storeNotes(next);
    if (current?.id === id) setCurrent(null);
  }

  return (
    <div>
      <PageHeader
        eyebrow="المعلّم الذكي"
        title="ما الذي يصعب عليك؟"
        description="اكتب ملاحظاتك أو صف الحرف الذي يتعبك في نطقه، وسيشرح لك المعلّم الذكي من مادة الكتاب ويقترح عليك تمارين مناسبة."
      />

      <div className="mx-auto max-w-2xl space-y-6 px-4">
        <section className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <label htmlFor="tutor-lesson" className="text-sm font-medium">
            الدرس الذي تدرسه (اختياري)
          </label>
          <select
            id="tutor-lesson"
            value={lessonId}
            onChange={(e) => setLessonId(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-input bg-background px-3 py-2.5 text-base"
          >
            <option value="">كل الدروس</option>
            {LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title}
              </option>
            ))}
          </select>

          <label htmlFor="tutor-note" className="mt-4 block text-sm font-medium">
            ملاحظتك
          </label>
          <Textarea
            id="tutor-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={NOTE_MAX}
            rows={5}
            placeholder="مثال: عندما أقرأ أنطق الثاء مثل السين، ولا أعرف أين أضع لساني…"
            className="mt-1.5 rounded-xl bg-background text-base leading-7 md:text-base"
          />
          <div className="mt-1 flex justify-between text-xs text-muted-foreground">
            <span>{trimmed.length > 0 && trimmed.length < NOTE_MIN ? "اكتب جملة أطول قليلًا." : " "}</span>
            <span>
              {note.length.toLocaleString("ar-EG")} / {NOTE_MAX.toLocaleString("ar-EG")}
            </span>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">أو اختر صعوبة شائعة:</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setNote(s)}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-start text-sm transition-colors hover:border-primary hover:text-primary"
              >
                {s}
              </button>
            ))}
          </div>

          <Button variant="hero" size="lg" className="mt-5 w-full" disabled={!canSend} onClick={submit}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" /> يحضّر المعلّم شرحك…
              </>
            ) : (
              <>
                <Sparkles /> اشرح لي وأعطني تمارين
              </>
            )}
          </Button>
          {loading && (
            <p className="mt-2 text-center text-xs text-muted-foreground">قد يستغرق ذلك نصف دقيقة تقريبًا.</p>
          )}
          {error && (
            <p role="alert" className="mt-3 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </p>
          )}
        </section>

        <div ref={resultRef} className="scroll-mt-20">
          {current && <ReplyView entry={current} />}
        </div>

        {saved.length > 0 && (
          <section>
            <h2 className="flex items-center gap-2 text-xl">
              <NotebookPen className="size-5 text-accent" /> ملاحظاتي السابقة
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">محفوظة على هذا الجهاز فقط.</p>
            <ul className="mt-3 space-y-2">
              {saved.map((n) => (
                <li
                  key={n.id}
                  className={cn(
                    "flex items-center gap-2 rounded-2xl border bg-card p-3",
                    current?.id === n.id ? "border-primary" : "border-border",
                  )}
                >
                  <button
                    type="button"
                    className="min-w-0 flex-1 text-start"
                    onClick={() => {
                      setCurrent(n);
                      setError(null);
                      requestAnimationFrame(() =>
                        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
                      );
                    }}
                  >
                    <span className="block truncate text-sm font-medium">{n.note}</span>
                    <span className="block text-xs text-muted-foreground">
                      {new Date(n.at).toLocaleDateString("ar-EG", { day: "numeric", month: "long" })}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="حذف الملاحظة"
                    onClick={() => removeNote(n.id)}
                    className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

function ReplyView({ entry }: { entry: SavedNote }) {
  const { reply } = entry;
  return (
    <article className="space-y-4">
      <div className="rounded-3xl bg-hero p-5 text-primary-foreground shadow-lift">
        <p className="flex items-center gap-2 text-sm opacity-85">
          <Sparkles className="size-4" /> شرح مخصّص لك
        </p>
        <p className="mt-2 text-sm opacity-80">«{entry.note}»</p>
        <p className="mt-3 text-lg leading-8">{reply.summary}</p>
      </div>

      {reply.focusLetterIds.length > 0 && (
        <section className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <h3 className="text-lg text-primary">الحروف المعنيّة</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {reply.focusLetterIds.map((id) => (
              <li key={id} className="flex flex-col items-start gap-1">
                <LetterChip letter={letterById(id)} />
                <span className="ps-2 text-[11px] text-muted-foreground">{makhrajNameOfLetter(id)}</span>
              </li>
            ))}
          </ul>
          <Link to="/letters" className="mt-3 inline-block text-sm font-medium text-primary">
            افتح مستكشف الحروف لترى رسم المخرج ←
          </Link>
        </section>
      )}

      {reply.explanation.map((p) => (
        <section key={p.title} className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <h3 className="flex items-center gap-2 text-lg text-primary">
            <span className="h-5 w-1.5 rounded-full bg-accent" />
            {p.title}
          </h3>
          <p className="mt-2 text-[17px] leading-8">{p.text}</p>
        </section>
      ))}

      {reply.exercises.length > 0 && (
        <section>
          <h3 className="text-xl">تمارين لك</h3>
          <div className="mt-3 space-y-3">
            {reply.exercises.map((ex, i) => (
              <ExerciseCard key={`${entry.id}-${i}`} exercise={ex} />
            ))}
          </div>
        </section>
      )}

      <div className="flex items-start gap-3 rounded-2xl bg-gold-soft p-4 text-sm leading-7">
        <Lightbulb className="mt-1 size-5 shrink-0 text-shafatan" />
        <p>{reply.tip}</p>
      </div>
      <p className="text-center text-xs text-muted-foreground">
        هذا الشرح من مساعد ذكي وقد يخطئ أحيانًا؛ راجع معلّمك في أي شيء لست متأكدًا منه.
      </p>
    </article>
  );
}

function ExerciseCard({ exercise }: { exercise: TutorExercise }) {
  const [show, setShow] = useState(false);
  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <h4 className="font-display text-lg">{exercise.title}</h4>
      <p className="mt-1 text-sm text-muted-foreground">{exercise.instruction}</p>
      {exercise.items.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {exercise.items.map((it, i) => (
            <li
              key={`${it}-${i}`}
              className="rounded-2xl bg-lisan-soft px-4 py-1.5 font-quran text-2xl leading-[1.8] text-lisan"
            >
              {it}
            </li>
          ))}
        </ul>
      )}
      <Button variant="outline" size="sm" className="mt-4" onClick={() => setShow((v) => !v)}>
        {show ? <EyeOff /> : <Eye />} {show ? "إخفاء الإجابة" : "تحقّق من إجابتك"}
      </Button>
      {show && <p className="mt-3 rounded-2xl bg-primary-soft p-3 text-sm leading-7">{exercise.answer}</p>}
    </div>
  );
}


