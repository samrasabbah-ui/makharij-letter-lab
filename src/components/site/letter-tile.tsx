import type { Letter } from "@/lib/makharij";
import { REGION_STYLES, regionOfLetter } from "@/lib/makharij";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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
    <Button
      variant="tile"
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={letter.name}
      className={cn(
        "relative flex flex-col items-center justify-center whitespace-normal rounded-2xl border-2 p-0 transition-all active:scale-95",
        size === "md" ? "aspect-square h-auto min-h-30 w-full" : "h-14 min-w-14 px-2",
        selected ? cn(s.solid, "border-transparent shadow-lift") : cn(s.soft, "border-transparent hover:shadow-soft"),
      )}
    >
      <span className={cn("font-quran leading-[1.4]", size === "md" ? "-translate-y-10 text-4xl" : "text-2xl", !selected && s.text)}>
        {letter.char}
      </span>
      {size === "md" && (
        <span className={cn("absolute inset-x-1 bottom-2 flex min-h-8 items-center justify-center text-center text-[11px] leading-4", selected ? "opacity-90" : "text-muted-foreground")}>
          {letter.name.replace("الواو ", "واو ").replace("الياء ", "ياء ")}
        </span>
      )}
    </Button>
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
