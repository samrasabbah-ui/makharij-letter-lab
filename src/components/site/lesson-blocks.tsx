import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Feather,
  HelpCircle,
  Lightbulb,
  Music2,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookFigure } from "./book-figure";
import { LetterTile } from "./letter-tile";
import { LessonLetter, LessonText } from "./lesson-audio";
import type { Block, Verse } from "@/lib/lessons";
import {
  LETTERS,
  REGION_STYLES,
  letterById,
  makhrajById,
  regionById,
  regionOfLetter,
} from "@/lib/makharij";
import { shuffle } from "@/lib/quiz";
import { cn } from "@/lib/utils";

export function LessonBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          {block.title && <SectionTitle>{block.title}</SectionTitle>}
          {block.paragraphs.map((p, i) => (
            <p key={i} className="text-[17px] leading-8 text-foreground/90">
              <LessonText text={p} />
            </p>
          ))}
        </section>
      );
    case "list":
      return (
        <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          {block.title && <SectionTitle>{block.title}</SectionTitle>}
          <ol className="space-y-3">
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-3 text-[17px] leading-8">
                <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary">
                  {block.ordered ? (i + 1).toLocaleString("ar-EG") : "•"}
                </span>
                <span className="text-foreground/90"><LessonText text={item} /></span>
              </li>
            ))}
          </ol>
        </section>
      );
    case "figure":
      return <BookFigure image={block.image} caption={block.caption} />;
    case "figures":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.items.map((f) => (
            <BookFigure key={f.image} image={f.image} caption={f.caption} />
          ))}
        </div>
      );
    case "note":
      return <NoteBox block={block} />;
    case "verses":
      return <Training block={block} />;
    case "letterDrill":
      return <LetterDrill intro={block.intro} letterIds={block.letterIds} />;
    case "syllables":
      return <SyllableLab />;
    case "nashid":
      return <Nashid lines={block.lines} />;
    case "makharij":
      return <MakharijCards ids={block.ids} />;
    case "pronunciation":
      return <PronunciationCheck block={block} />;
    case "ghunna":
      return <GhunnaLevels />;
    case "cta":
      return (
        <Link
          to={block.to}
          search={block.mode ? { mode: block.mode } : {}}
          className="group flex items-center justify-between gap-4 rounded-2xl bg-hero p-5 text-primary-foreground shadow-lift"
        >
          <span>
            <span className="block font-display text-xl">{block.label}</span>
            <span className="mt-1 block text-sm opacity-85">{block.text}</span>
          </span>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold text-foreground transition-transform group-hover:-translate-x-1">
            <ArrowLeft className="size-5" />
          </span>
        </Link>
      );
  }
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 flex items-center gap-2 text-xl text-primary">
      <span className="h-6 w-1.5 rounded-full bg-accent" />
      {children}
    </h2>
  );
}

const NOTE_STYLES = {
  faida: { box: "bg-gold-soft border-gold/50", icon: Lightbulb, iconCls: "text-shafatan" },
  ataallam: { box: "bg-success-soft border-success/30", icon: Feather, iconCls: "text-success" },
  nulahiz: { box: "bg-primary-soft border-primary/25", icon: Eye, iconCls: "text-primary" },
  natadhakkar: { box: "bg-accent-soft border-accent/30", icon: Sparkles, iconCls: "text-accent" },
  tanbih: { box: "bg-destructive-soft border-destructive/40", icon: AlertTriangle, iconCls: "text-destructive" },
  afakkir: { box: "bg-muted border-border", icon: HelpCircle, iconCls: "text-halq" },
} as const;

function NoteBox({ block }: { block: Extract<Block, { type: "note" }> }) {
  const [show, setShow] = useState(false);
  const st = NOTE_STYLES[block.variant];
  const Icon = st.icon;
  return (
    <aside className={cn("rounded-2xl border-2 p-5", st.box)}>
      <h3 className="mb-2 flex items-center gap-2 text-lg">
        <Icon className={cn("size-5", st.iconCls)} />
        {block.title}
      </h3>
      <ul className="space-y-2">
        {block.items.map((t, i) => (
          <li key={i} className="text-[16px] leading-8 text-foreground/90">
            <LessonText text={t} />
          </li>
        ))}
      </ul>
      {block.answer && (
        <div className="mt-3">
          {show ? (
            <p className="animate-pop rounded-xl bg-card p-3 text-[16px] leading-8">{block.answer}</p>
          ) : (
            <Button size="sm" variant="outline" onClick={() => setShow(true)}>
              <Eye /> أظهر الإجابة
            </Button>
          )}
        </div>
      )}
    </aside>
  );
}

function VerseText({ verse }: { verse: Verse }) {
  return (
    <p className="font-quran text-[23px] leading-[2.3] text-foreground">
      <span className="text-primary">﴿</span>
      {verse.segments.map((seg, i) => (
        <span key={i}>
          {i > 0 && " "}
          {typeof seg === "string" ? (
            seg
          ) : (
            <span className="text-accent underline decoration-accent/40 decoration-2 underline-offset-[10px]">{seg.hl}</span>
          )}
        </span>
      ))}
      <span className="text-primary">﴾</span>{" "}
      <span className="whitespace-nowrap font-sans text-xs text-primary">({verse.ref})</span>
    </p>
  );
}

function Training({ block }: { block: Extract<Block, { type: "verses" }> }) {
  const [show, setShow] = useState(false);
  const hasAnswer = !!(block.answers?.length || block.reveal?.length);
  return (
    <section className="overflow-hidden rounded-2xl border-2 border-primary/20 bg-card shadow-soft">
      <div className="flex items-center gap-2 bg-primary-soft px-5 py-3">
        <span className="rounded-full bg-accent px-3 py-0.5 text-sm font-semibold text-accent-foreground">تدريب</span>
        <p className="text-sm text-foreground/80">{block.intro}</p>
      </div>
      <div className="space-y-3 p-5">
        {block.verses.map((v, i) => (
          <VerseText key={i} verse={v} />
        ))}
      </div>
      {hasAnswer && (
        <div className="border-t border-border bg-muted/40 p-4">
          <Button variant={show ? "outline" : "default"} size="sm" onClick={() => setShow((s) => !s)}>
            {show ? <EyeOff /> : <Eye />}
            {show ? "إخفاء الإجابة" : "تحقّق من إجابتك"}
          </Button>
          {show && (
            <div className="mt-4 animate-pop space-y-3">
              {block.answers?.map((a, i) => (
                <div key={i} className="rounded-xl border border-border bg-card p-3">
                  <p className="font-quran text-2xl leading-[1.8] text-accent">{a.word}</p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {a.letterIds.map((id, j) => {
                      const l = letterById(id);
                      const m = makhrajById(l.makhrajId);
                      return (
                        <span key={j} className="inline-flex flex-col items-start gap-0.5">
                          <LessonLetter letter={l} />
                          <span className="ps-2 text-[11px] text-muted-foreground">
                            {shortPlace(m)}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                  {a.note && <p className="mt-2 text-sm text-muted-foreground">{a.note}</p>}
                </div>
              ))}
              {block.reveal?.map((r, i) => (
                <p key={i} className="rounded-xl border border-border bg-card p-3 text-[16px] leading-8">
                  {r}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function shortPlace(m: ReturnType<typeof makhrajById>) {
  if (m.region === "lisan") return m.group ?? "اللسان";
  if (m.region === "halq") return m.name;
  return regionById(m.region).name;
}

function LetterDrill({ intro, letterIds }: { intro: string; letterIds: string[] }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  return (
    <section className="rounded-2xl border-2 border-primary/20 bg-card p-5 shadow-soft">
      <div className="mb-4 flex items-start gap-2">
        <span className="rounded-full bg-accent px-3 py-0.5 text-sm font-semibold text-accent-foreground">تدريب</span>
        <p className="text-sm text-foreground/80">{intro}</p>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {letterIds.map((id) => {
          const l = letterById(id);
          const isOpen = open.has(id);
          return (
            <div key={id} className="flex flex-col gap-2">
              <LetterTile
                letter={l}
                selected={isOpen}
                onClick={() =>
                  setOpen((s) => {
                    const n = new Set(s);
                    if (n.has(id)) n.delete(id);
                    else n.add(id);
                    return n;
                  })
                }
              />
              {isOpen && (
                <p className="animate-pop text-center text-xs leading-5 text-foreground/80">
                  <span className="font-quran text-lg">{l.test}</span>
                  <br />
                  {makhrajById(l.makhrajId).place.split("،")[0]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

const SYLLABLE_LETTERS = LETTERS.filter((l) => makhrajById(l.makhrajId).region !== "jawf");

function SyllableLab() {
  const [id, setId] = useState("ba");
  const l = letterById(id);
  const base = l.char.replace("ـ", "");
  const tiles = [`أَ${base}ْ`, `إِ${base}ْ`, `أُ${base}ْ`];
  const s = REGION_STYLES[regionOfLetter(l).id];
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <SectionTitle>جرّب بنفسك: أين ينقطع الصوت؟</SectionTitle>
      <p className="mb-4 text-sm text-muted-foreground">
        اختر حرفًا، ثم انطقه ساكنًا بعد همزة متحركة، ولاحظ المكان الذي ينقطع عنده صوتك.
      </p>
      <div className="flex items-center justify-center gap-2 sm:gap-4" dir="rtl">
        {tiles.map((t, i) => (
          <span key={t} className="flex items-center gap-2 sm:gap-4">
            <span
              className={cn(
                "grid size-20 place-items-center rounded-2xl font-quran text-4xl shadow-soft sm:size-24 sm:text-5xl",
                s.solid,
              )}
            >
              {t}
            </span>
            {i < tiles.length - 1 && <span className="size-2.5 rounded-full bg-gold" />}
          </span>
        ))}
      </div>
      <p className={cn("mt-4 rounded-xl p-3 text-center text-sm", s.soft)}>
        مخرج <b>{l.name}</b>: {makhrajById(l.makhrajId).place}
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {SYLLABLE_LETTERS.map((x) => (
          <button
            key={x.id}
            onClick={() => setId(x.id)}
            className={cn(
              "grid size-10 place-items-center rounded-xl font-quran text-xl transition-all",
              x.id === id ? "bg-foreground text-background" : "bg-muted hover:bg-secondary",
            )}
            aria-label={x.name}
          >
            {x.char}
          </button>
        ))}
      </div>
    </section>
  );
}

function Nashid({ lines }: { lines: [string, string][] }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border-2 border-accent bg-accent-soft p-5">
      <h3 className="mb-3 flex items-center gap-2 text-lg text-accent">
        <Music2 className="size-5" /> هيّا ننشد
      </h3>
      <div className="space-y-3">
        {lines.map(([a, b], i) => (
          <div key={i} className="grid gap-1 font-quran text-[22px] leading-[2] sm:grid-cols-2 sm:gap-6">
            <p>{a}</p>
            <p className="ps-6 sm:ps-0">{b}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">من المقدمة الجزرية</p>
    </section>
  );
}

export function MakharijCards({ ids }: { ids: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {ids.map((id, i) => {
        const m = makhrajById(id);
        const s = REGION_STYLES[m.region];
        return (
          <article key={id} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <BookFigure image={m.image} caption={m.name} className="rounded-none border-0 shadow-none" />
            <div className="flex flex-1 flex-col gap-3 p-4">
              <div className="flex items-center gap-2">
                <span className={cn("grid size-7 place-items-center rounded-full text-xs font-bold", s.solid)}>
                  {(i + 1).toLocaleString("ar-EG")}
                </span>
                <span className={cn("text-xs font-medium", s.text)}>
                  {regionById(m.region).name}
                  {m.group ? ` · ${m.group}` : ""}
                </span>
              </div>
              <p className="text-[15px] leading-7 text-foreground/90">{m.place}</p>
              {m.letterIds.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {m.letterIds.map((lid) => (
                    <LessonLetter key={lid} letter={letterById(lid)} />
                  ))}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function PronunciationCheck({ block }: { block: Extract<Block, { type: "pronunciation" }> }) {
  const deck = useMemo(
    () => block.pairs.flatMap((p) => [{ word: p.right, ok: true }, { word: p.wrong, ok: false }]),
    [block.pairs],
  );
  const [order, setOrder] = useState(() => deck.map((_, i) => i));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [showTable, setShowTable] = useState(false);
  const done = idx >= order.length;
  const card = done ? null : deck[order[idx]!];

  const answer = (ok: boolean) => {
    if (picked !== null || !card) return;
    setPicked(ok);
    if (ok === card.ok) setScore((s) => s + 1);
  };
  const next = () => {
    setPicked(null);
    setIdx((i) => i + 1);
  };
  const restart = () => {
    setOrder(shuffle(deck.map((_, i) => i)));
    setIdx(0);
    setScore(0);
    setPicked(null);
  };

  return (
    <section className="overflow-hidden rounded-2xl border-2 border-destructive/30 bg-card shadow-soft">
      <div className="bg-destructive-soft px-5 py-3">
        <h3 className="flex items-center gap-2 text-lg">
          <AlertTriangle className="size-5 text-destructive" /> {block.title}
        </h3>
        <p className="mt-1 text-sm leading-6 text-foreground/80">{block.reason}</p>
      </div>
      <div className="p-5">
        <p className="mb-3 text-center text-sm text-muted-foreground">
          هل هذا النطق صحيح أم خاطئ؟ ({Math.min(idx + 1, order.length).toLocaleString("ar-EG")} /{" "}
          {order.length.toLocaleString("ar-EG")})
        </p>
        {card ? (
          <div className="flex flex-col items-center gap-4">
            <div
              key={idx}
              className={cn(
                "grid min-h-24 w-full max-w-xs animate-pop place-items-center rounded-2xl border-2 px-4 font-quran text-4xl transition-colors",
                picked === null && "border-border bg-muted",
                picked !== null && card.ok && "border-success bg-success-soft",
                picked !== null && !card.ok && "border-destructive bg-destructive-soft line-through decoration-destructive/60",
              )}
            >
              {card.word}
            </div>
            {picked === null ? (
              <div className="flex gap-3">
                <Button variant="soft" size="lg" onClick={() => answer(true)}>
                  <Check /> صحيح
                </Button>
                <Button variant="outline" size="lg" onClick={() => answer(false)}>
                  <X /> خاطئ
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <p className={cn("text-sm font-semibold", picked === card.ok ? "text-success" : "text-destructive")}>
                  {picked === card.ok ? "أحسنت!" : "انتبه!"} {card.ok ? "هذا هو النطق الصحيح." : "هذا نطق خاطئ."}
                </p>
                <Button onClick={next}>
                  التالي <ArrowLeft />
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-2">
            <p className="font-display text-2xl">
              نتيجتك: {score.toLocaleString("ar-EG")} من {order.length.toLocaleString("ar-EG")}
            </p>
            <Button onClick={restart}>
              <RotateCcw /> أعد المحاولة
            </Button>
          </div>
        )}
        <div className="mt-5 border-t border-border pt-4">
          <Button variant="ghost" size="sm" onClick={() => setShowTable((s) => !s)}>
            {showTable ? <EyeOff /> : <Eye />} {showTable ? "إخفاء الجدول" : "عرض جدول التصحيح كاملًا"}
          </Button>
          {showTable && (
            <div className="mt-3 overflow-hidden rounded-xl border border-border">
              <table className="w-full text-center">
                <thead className="bg-muted text-sm">
                  <tr>
                    <th className="p-2 text-success">✓ ننطق</th>
                    <th className="p-2 text-destructive">✗ لا ننطق</th>
                  </tr>
                </thead>
                <tbody>
                  {block.pairs.map((p) => (
                    <tr key={p.right} className="border-t border-border">
                      <td className="p-2">
                        <span className="font-quran text-xl">{p.right}</span>
                        {p.verse && <span className="block font-quran text-sm text-muted-foreground">﴿{p.verse}﴾</span>}
                      </td>
                      <td className="p-2 font-quran text-xl text-destructive/80">{p.wrong}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const GHUNNA = [
  {
    name: "أكمل",
    when: "في النون والميم المشددتين أو المدغمتين",
    examples: ["قُلْ أَعُوذُ بِرَبِّ النَّاسِ (الناس: ١)", "فَاقْذِفِيهِ فِي الْيَمِّ فَلْيُلْقِهِ الْيَمُّ بِالسَّاحِلِ (طه: ٣٩)"],
    level: 4,
  },
  {
    name: "كاملة",
    when: "في النون والميم المخفاتين",
    examples: ["لَن تَنَالُوا الْبِرَّ حَتَّىٰ تُنفِقُوا مِمَّا تُحِبُّونَ (آل عمران: ٩٢)", "تَرْمِيهِم بِحِجَارَةٍ (الفيل: ٤)"],
    level: 3,
  },
  {
    name: "ناقصة",
    when: "في النون والميم الساكنتين المظهرتين",
    examples: ["الْأَنْهَارُ", "وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ (البقرة: ٦٢)"],
    level: 2,
  },
  {
    name: "أنقص",
    when: "في النون والميم المتحركتين",
    examples: ["قُلْ بِئْسَمَا يَأْمُرُكُم بِهِ إِيمَانُكُمْ إِن كُنتُم مُّؤْمِنِينَ (البقرة: ٩٣)"],
    level: 1,
  },
];

function GhunnaLevels() {
  const [sel, setSel] = useState(0);
  const g = GHUNNA[sel]!;
  return (
    <section className="rounded-2xl border-2 border-khayshum/30 bg-card p-5 shadow-soft">
      <SectionTitle>مراتب الغنّة</SectionTitle>
      <div className="grid grid-cols-4 gap-2">
        {GHUNNA.map((x, i) => (
          <button
            key={x.name}
            onClick={() => setSel(i)}
            className={cn(
              "flex flex-col items-center gap-2 rounded-2xl border-2 p-2 pb-3 transition-all",
              sel === i ? "border-khayshum bg-khayshum-soft" : "border-transparent bg-muted",
            )}
          >
            <span className="flex h-14 items-end gap-1">
              {[1, 2, 3, 4].map((b) => (
                <span
                  key={b}
                  className={cn("w-2 rounded-full transition-colors", b <= x.level ? "bg-khayshum" : "bg-border")}
                  style={{ height: `${b * 25}%` }}
                />
              ))}
            </span>
            <span className="font-display text-base">{x.name}</span>
          </button>
        ))}
      </div>
      <div key={sel} className="mt-4 animate-pop rounded-xl bg-khayshum-soft p-4">
        <p className="font-semibold text-khayshum">
          {(sel + 1).toLocaleString("ar-EG")}- {g.name} ما تكون: {g.when}
        </p>
        <ul className="mt-2 space-y-1">
          {g.examples.map((e) => (
            <li key={e} className="font-quran text-xl">
              ﴿{e.replace(/ \(.*\)$/, "")}﴾{" "}
              <span className="font-sans text-xs text-muted-foreground">{e.match(/\((.*)\)$/)?.[0] ?? ""}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <BookFigure image="p22_2" caption="تكوّن الغنة: أكمل ما تكون، وكاملة" />
        <BookFigure image="p22_1" caption="تكوّن الغنة: ناقصة، وأنقص ما تكون" />
      </div>
    </section>
  );
}
