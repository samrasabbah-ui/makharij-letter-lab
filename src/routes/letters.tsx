import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Volume2 } from "lucide-react";
import { useSpeak } from "@/hooks/use-speak";
import { BookFigure } from "@/components/site/book-figure";
import { LetterTile } from "@/components/site/letter-tile";
import { PageHeader } from "@/components/site/site-shell";
import {
  LETTERS,
  REGIONS,
  REGION_STYLES,
  letterById,
  makhrajById,
  regionOfLetter,
  type RegionId,
} from "@/lib/makharij";
import { cn } from "@/lib/utils";
import { letterAudio, letterVideo } from "@/lib/letter-media";

export const Route = createFileRoute("/letters")({
  head: () => ({
    meta: [
      { title: "مستكشف الحروف — اعرف مخرج كل حرف" },
      { name: "description", content: "اضغط على أي حرف عربي لترى مخرجه الدقيق ورسمه التوضيحي وطريقة اختباره بالنطق." },
      { property: "og:title", content: "مستكشف الحروف ومخارجها" },
      { property: "og:description", content: "كل الحروف العربية ومخارجها في مكان واحد." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LettersPage,
});

function LettersPage() {
  const [filter, setFilter] = useState<RegionId | "all">("all");
  const [selected, setSelected] = useState("ba");
  const detailRef = useRef<HTMLDivElement>(null);
  const { speak, speaking, supported } = useSpeak();
  const letter = letterById(selected);
  const region = regionOfLetter(letter);
  const makhraj = makhrajById(letter.makhrajId);
  const s = REGION_STYLES[region.id];
  const shown = LETTERS.filter((l) => filter === "all" || regionOfLetter(l).id === filter);
  const siblings = makhraj.letterIds.filter((id) => id !== letter.id).map(letterById);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sayLetter = (id: string) => {
    const url = letterAudio(id);
    audioRef.current?.pause();
    if (url) {
      window.speechSynthesis?.cancel();
      const a = new Audio(url);
      audioRef.current = a;
      void a.play().catch(() => speak(letterById(id).test));
    } else speak(letterById(id).test);
  };
  const recorded = Boolean(letterAudio(letter.id));
  const video = letterVideo(letter.id);
  const pick = (id: string) => {
    setSelected(id);
    sayLetter(id);
    requestAnimationFrame(() => {
      const el = detailRef.current;
      if (el && el.getBoundingClientRect().top < 60) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <div>
      <PageHeader eyebrow="مستكشف الحروف" title="من أين يخرج كل حرف؟" description="اضغط على الحرف لترى مخرجه، ثم انطقه ساكنًا بعد همزة لتشعر بمكانه." />
      <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-[1fr_1.1fr]">
        <div ref={detailRef} className="min-w-0 scroll-mt-20 md:sticky md:top-20 md:self-start">
          <div key={letter.id} className={cn("animate-pop overflow-hidden rounded-3xl border-2 bg-card shadow-lift", s.border)}>
            <div className={cn("flex items-center gap-4 p-5", s.soft)}>
              <span className={cn("grid size-24 shrink-0 place-items-center rounded-3xl font-quran text-6xl", s.solid)}>
                {letter.char}
              </span>
              <div className="min-w-0">
                <p className={cn("text-sm font-medium", s.text)}>
                  {region.name}
                  {makhraj.group ? ` · ${makhraj.group}` : ""}
                </p>
                <h2 className="text-2xl">{letter.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  اختبره بالنطق: <span className="font-quran text-xl text-foreground">{letter.test}</span>
                </p>
                {(supported || recorded) && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button type="button" onClick={() => sayLetter(letter.id)} className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm", s.solid, speaking && "animate-pulse")}>
                      <Volume2 className="size-4" /> استمع: <span className="font-quran text-lg leading-none">{letter.test}</span>
                    </button>
                    <button type="button" onClick={() => speak(letter.example)} className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5 text-sm">
                      <Volume2 className="size-4" /> المثال
                    </button>
                  </div>
                )}
                {recorded && <p className="mt-1 text-xs text-muted-foreground">نطق مسجَّل بصوت قارئ</p>}
              </div>
            </div>
            <div className="space-y-3 p-5">
              <p className="text-[16px] leading-8">
                <b>المخرج:</b> {makhraj.place}.
              </p>
              <p className="text-sm leading-7 text-foreground/80">{letter.detail}</p>
              <p className="text-sm">
                مثال: <span className="font-quran text-2xl text-accent">{letter.example}</span>
              </p>
              {siblings.length > 0 && (
                <p className="text-sm text-muted-foreground">
                  يشاركه المخرج:{" "}
                  {siblings.map((x) => (
                    <button key={x.id} onClick={() => pick(x.id)} className={cn("mx-0.5 rounded-lg px-2 font-quran text-xl", s.soft, s.text)}>
                      {x.char}
                    </button>
                  ))}
                </p>
              )}
              {video && (
                <figure className="overflow-hidden rounded-2xl border bg-muted">
                  <video key={video} src={video} controls playsInline preload="metadata" className="aspect-[476/360] w-full" />
                  <figcaption className="p-2 text-center text-xs text-muted-foreground">شرح مصوَّر لمخرج {letter.name}</figcaption>
                </figure>
              )}
              <BookFigure image={letter.image} caption={`مخرج ${letter.name}`} />
              <Link
                to="/lessons/$lessonId"
                params={{ lessonId: lessonForMakhraj(makhraj.id, region.lessonId) }}
                className="inline-flex items-center gap-1 text-sm font-medium text-primary"
              >
                اقرأ الدرس <ArrowLeft className="size-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
            <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
              الكل
            </FilterChip>
            {REGIONS.filter((r) => r.id !== "khayshum").map((r) => (
              <FilterChip key={r.id} active={filter === r.id} onClick={() => setFilter(r.id)} region={r.id}>
                {r.name}
              </FilterChip>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-5">
            {shown.map((l) => (
              <LetterTile key={l.id} letter={l} selected={l.id === selected} onClick={() => pick(l.id)} />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-xs text-muted-foreground">
            {REGIONS.filter((r) => r.id !== "khayshum").map((r) => (
              <span key={r.id} className="inline-flex items-center gap-1.5">
                <span className={cn("size-3 rounded-full", REGION_STYLES[r.id].solid)} /> {r.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function lessonForMakhraj(id: string, fallback: string) {
  if (["dad", "lam"].includes(id)) return "lisan-2";
  if (["nun", "ra", "nitiyya", "safir", "lithawiyya"].includes(id)) return "lisan-3";
  return fallback;
}

function FilterChip({
  active,
  onClick,
  region,
  children,
}: {
  active: boolean;
  onClick: () => void;
  region?: RegionId;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full px-4 py-1.5 text-sm transition-colors",
        active ? (region ? REGION_STYLES[region].solid : "bg-foreground text-background") : "bg-muted text-foreground/80",
      )}
    >
      {children}
    </button>
  );
}
