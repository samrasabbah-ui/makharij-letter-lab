import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { letterAudio } from "@/lib/letter-media";
import { letterById, REGION_STYLES, regionOfLetter, type Letter } from "@/lib/makharij";
import { lessonTextParts } from "@/lib/lesson-letter-text";
import { cn } from "@/lib/utils";

const AudioContext = createContext<{ play: (id: string) => void; active: string | null }>({ play: () => {}, active: null });

export function LessonAudio({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => () => { audio.current?.pause(); }, []);
  const play = (id: string) => {
    audio.current?.pause();
    setActive(null);
    setError(false);
    const url = letterAudio(id);
    if (!url) { setError(true); return; }
    const next = new Audio(url);
    audio.current = next;
    setActive(id);
    next.onended = () => { if (audio.current === next) setActive(null); };
    const fail = () => {
      if (audio.current === next) { setActive(null); setError(true); }
    };
    next.onerror = fail;
    void next.play().catch(fail);
  };
  return (
    <AudioContext.Provider value={{ play, active }}>
      {children}
      {error && <p role="status" className="text-sm text-destructive">تعذّر تشغيل التسجيل؛ اضغط على الحرف للمحاولة مرة أخرى.</p>}
    </AudioContext.Provider>
  );
}

export function LessonLetter({ letter, text }: { letter: Letter; text?: string }) {
  const { play, active } = useContext(AudioContext);
  const s = REGION_STYLES[regionOfLetter(letter).id];
  return (
    <Button
      type="button" variant="tile" onClick={() => play(letter.id)}
      aria-label={`استمع إلى ${letter.name}`} aria-pressed={active === letter.id}
      title={`استمع إلى ${letter.name}`}
      className={cn(
        "h-auto min-h-9 max-w-full flex-wrap gap-1.5 whitespace-normal rounded-lg px-2 py-1 align-middle leading-7",
        s.soft, active === letter.id && "ring-2 ring-primary",
      )}
    >
      {text ? <span className="text-base text-foreground">{text}</span> : <>
        <span className={cn("font-quran text-xl leading-[1.6]", s.text)}>{letter.char}</span>
        <span className="text-xs text-foreground/80">{letter.name}</span>
      </>}
      <Volume2 aria-hidden="true" className={s.text} />
    </Button>
  );
}

export function LessonText({ text }: { text: string }) {
  return <>{lessonTextParts(text).map((part, i) => part.letterId
    ? <LessonLetter key={i} letter={letterById(part.letterId)} text={part.text} />
    : <span key={i}>{part.text}</span>)}</>;
}