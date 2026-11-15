import type { Letter } from "@/lib/makharij";
import { REGION_STYLES, regionOfLetter } from "@/lib/makharij";
import { cn } from "@/lib/utils";

export function LetterTile({
  letter,
  selected,
  onClick,
  size = "md",
}: {
  letter: Letter;
  selected?: boolean;
  onClick?: () => void;
  size?: "sm" | "md";
}) {
  const region = regionOfLetter(letter);
  const s = REGION_STYLES[region.id];
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={letter.name}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-2xl border-2 transition-all active:scale-95",
        size === "md" ? "aspect-square gap-0.5" : "h-14 min-w-14 px-2",
        selected ? cn(s.solid, "border-transparent shadow-lift") : cn(s.soft, "border-transparent hover:shadow-soft"),
      )}
    >
      <span className={cn("font-quran leading-[1.4]", size === "md" ? "text-4xl" : "text-2xl", !selected && s.text)}>
        {letter.char}
      </span>
      {size === "md" && (
        <span className={cn("text-[10px] leading-tight", selected ? "opacity-90" : "text-muted-foreground")}>
          {letter.name.replace("الواو ", "واو ").replace("الياء ", "ياء ")}
        </span>
      )}
    </button>
  );
}

export function LetterChip({ letter }: { letter: Letter }) {
  const s = REGION_STYLES[regionOfLetter(letter).id];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs", s.soft)}>
      <span className={cn("font-quran text-xl leading-[1.6]", s.text)}>{letter.char}</span>
      <span className="text-foreground/80">{letter.name}</span>
    </span>
  );
}
