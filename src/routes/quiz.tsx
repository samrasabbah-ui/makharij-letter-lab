import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Check, RotateCcw, Trophy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/site-shell";
import { LETTERS, REGIONS, REGION_STYLES, makhrajById, regionOfLetter, type Letter, type RegionId } from "@/lib/makharij";
import { buildQuiz, isCorrectRegion, shuffle, type QuizQuestion } from "@/lib/quiz";
import { cn } from "@/lib/utils";

type QuizMode = "quiz" | "sort";

export const Route = createFileRoute("/quiz")({
  validateSearch: (search: Record<string, unknown>): { mode?: QuizMode } =>
    search["mode"] === "sort" ? { mode: "sort" } : {},
  head: () => ({
    meta: [
      { title: "اختبر نفسك في مخارج الحروف — أسئلة ولعبة تصنيف" },
      { name: "description", content: "اختبار متجدد في مخارج الحروف ولعبة لتصنيف الحروف في مخارجها الرئيسة." },
      { property: "og:title", content: "اختبر نفسك في مخارج الحروف" },
      { property: "og:description", content: "عشرة أسئلة متجددة ولعبة تصنيف الحروف." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuizPage,
});

function QuizPage() {
  const mode: QuizMode = Route.useSearch().mode ?? "quiz";
  const navigate = useNavigate({ from: "/quiz" });
  const setMode = (m: QuizMode) =>
    navigate({ search: m === "sort" ? { mode: "sort" } : {}, replace: true, resetScroll: false });
  return (
    <div>
      <PageHeader eyebrow="اختبر نفسك" title="هل أتقنت مخارج الحروف؟" description="اختر نوع التحدي: أسئلة متنوعة من الدروس، أو لعبة سريعة لتصنيف الحروف." />
      <div className="mx-auto max-w-2xl px-4">
        <div className="mb-5 grid grid-cols-2 gap-1 rounded-full bg-muted p-1">
          {(
            [
              ["quiz", "اختبار الأسئلة"],
              ["sort", "لعبة التصنيف"],
            ] as const
          ).map(([m, label]) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                "rounded-full py-2 text-sm font-medium transition-all",
                mode === m ? "bg-card text-primary shadow-soft" : "text-muted-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {mode === "quiz" ? <Quiz /> : <SortGame />}
      </div>
    </div>
  );
}

const BEST_KEY = "makharij-best-quiz";

function Quiz() {
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  // Random questions are built after hydration so server and client markup match.
  useEffect(() => {
    setQuestions(buildQuiz(10));
    setBest(Number(localStorage.getItem(BEST_KEY) ?? 0));
  }, []);

  const done = !!questions && i >= questions.length;
  useEffect(() => {
    if (done && score > best) {
      localStorage.setItem(BEST_KEY, String(score));
      setBest(score);
    }
  }, [done, score, best]);

  if (!questions) return <div className="h-80 animate-pulse rounded-3xl bg-muted" />;

  const restart = () => {
    setQuestions(buildQuiz(10));
    setI(0);
    setPicked(null);
    setScore(0);
  };

  if (done) {
    return (
      <Result
        title={score >= 8 ? "ممتاز! بارك الله فيك" : score >= 5 ? "أحسنت، واصل التدرّب" : "راجع الدروس وحاول مجددًا"}
        score={score}
        total={questions.length}
        best={Math.max(best, score)}
        onRestart={restart}
      />
    );
  }

  const q = questions[i]!;
  const answer = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.correctIndex) setScore((s) => s + 1);
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          السؤال {(i + 1).toLocaleString("ar-EG")} من {questions.length.toLocaleString("ar-EG")}
        </span>
        <span className="rounded-full bg-gold-soft px-3 py-0.5 font-medium text-foreground">
          النقاط: {score.toLocaleString("ar-EG")}
        </span>
      </div>
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(i / questions.length) * 100}%` }} />
      </div>
      <div key={q.id} className="animate-pop">
        {q.big && (
          <div className="mx-auto mb-4 grid size-24 place-items-center rounded-3xl bg-primary-soft font-quran text-6xl text-primary">
            {q.big}
          </div>
        )}
        <h2 className="text-center text-xl leading-9">{q.prompt}</h2>
        <div className="mt-5 grid gap-2.5">
          {q.options.map((opt, idx) => {
            const isCorrect = idx === q.correctIndex;
            const state = picked === null ? "idle" : isCorrect ? "correct" : idx === picked ? "wrong" : "dim";
            return (
              <button
                key={opt}
                onClick={() => answer(idx)}
                disabled={picked !== null}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-start text-[15px] leading-7 transition-all",
                  state === "idle" && "border-border bg-card hover:border-primary/50 hover:bg-primary-soft/40",
                  state === "correct" && "border-success bg-success-soft",
                  state === "wrong" && "border-destructive bg-destructive-soft",
                  state === "dim" && "border-border opacity-50",
                )}
              >
                <span>{opt}</span>
                {state === "correct" && <Check className="size-5 shrink-0 text-success" />}
                {state === "wrong" && <X className="size-5 shrink-0 text-destructive" />}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="mt-4 animate-pop space-y-3">
            <p className="rounded-2xl bg-muted p-3 text-sm leading-7">{q.explanation}</p>
            <Button className="w-full" size="lg" onClick={() => { setPicked(null); setI((x) => x + 1); }}>
              {i + 1 === questions.length ? "عرض النتيجة" : "السؤال التالي"} <ArrowLeft />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

const SORT_REGIONS: RegionId[] = ["jawf", "halq", "lisan", "shafatan"];
const ROUND = 12;

function SortGame() {
  const [deck, setDeck] = useState<Letter[] | null>(null);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; region: RegionId } | null>(null);

  useEffect(() => setDeck(shuffle(LETTERS).slice(0, ROUND)), []);
  if (!deck) return <div className="h-80 animate-pulse rounded-3xl bg-muted" />;

  const restart = () => {
    setDeck(shuffle(LETTERS).slice(0, ROUND));
    setI(0);
    setScore(0);
    setFeedback(null);
  };

  if (i >= deck.length)
    return <Result title="انتهت الجولة!" score={score} total={deck.length} onRestart={restart} />;

  const letter = deck[i]!;
  const truth = regionOfLetter(letter).id;
  const choose = (r: RegionId) => {
    if (feedback) return;
    const ok = isCorrectRegion(letter.id, r);
    if (ok) setScore((s) => s + 1);
    setFeedback({ ok, region: r });
    setTimeout(() => {
      setFeedback(null);
      setI((x) => x + 1);
    }, ok ? 900 : 2200);
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          الحرف {(i + 1).toLocaleString("ar-EG")} من {deck.length.toLocaleString("ar-EG")}
        </span>
        <span className="rounded-full bg-gold-soft px-3 py-0.5 font-medium text-foreground">
          النقاط: {score.toLocaleString("ar-EG")}
        </span>
      </div>
      <p className="text-center text-sm text-muted-foreground">إلى أيّ مخرج رئيس ينتمي هذا الحرف؟</p>
      <div
        key={letter.id + i}
        className={cn(
          "mx-auto my-5 grid size-32 animate-pop place-items-center rounded-[2rem] border-4 font-quran text-7xl transition-colors",
          !feedback && "border-border bg-muted",
          feedback?.ok && "border-success bg-success-soft",
          feedback && !feedback.ok && "border-destructive bg-destructive-soft",
        )}
      >
        {letter.char}
      </div>
      <p className="mb-5 h-12 text-center text-sm leading-6">
        {feedback ? (
          feedback.ok ? (
            <span className="font-semibold text-success">صحيح! {makhrajById(letter.makhrajId).name}</span>
          ) : (
            <span className="text-destructive">
              {letter.name} من <b>{REGIONS.find((r) => r.id === truth)!.name}</b>: {makhrajById(letter.makhrajId).place.split("،")[0]}
            </span>
          )
        ) : (
          <span className="text-foreground/80">{letter.name}</span>
        )}
      </p>
      <div className="grid grid-cols-2 gap-3">
        {SORT_REGIONS.map((r) => {
          const reg = REGIONS.find((x) => x.id === r)!;
          const st = REGION_STYLES[r];
          return (
            <button
              key={r}
              onClick={() => choose(r)}
              className={cn(
                "rounded-2xl py-4 font-display text-xl transition-all active:scale-95",
                feedback && r === truth ? cn(st.solid, "ring-4 ring-offset-2", st.ring) : cn(st.soft, st.text),
                feedback && r !== truth && "opacity-50",
              )}
            >
              {reg.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Result({
  title,
  score,
  total,
  best,
  onRestart,
}: {
  title: string;
  score: number;
  total: number;
  best?: number;
  onRestart: () => void;
}) {
  return (
    <div className="animate-pop rounded-3xl bg-hero p-8 text-center text-primary-foreground shadow-lift">
      <Trophy className="mx-auto size-12 text-gold" />
      <h2 className="mt-3 text-2xl">{title}</h2>
      <p className="mt-4 font-display text-6xl text-gold">
        {score.toLocaleString("ar-EG")}
        <span className="text-2xl text-primary-foreground/80"> / {total.toLocaleString("ar-EG")}</span>
      </p>
      {best !== undefined && <p className="mt-2 text-sm opacity-80">أفضل نتيجة لك: {best.toLocaleString("ar-EG")}</p>}
      <Button variant="hero" size="lg" className="mt-6" onClick={onRestart}>
        <RotateCcw /> جولة جديدة
      </Button>
    </div>
  );
}
