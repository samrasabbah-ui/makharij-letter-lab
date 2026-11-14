import { useState } from "react";
import { Expand } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { bookImage, type BookImageKey } from "@/lib/book-images";
import { cn } from "@/lib/utils";

export function BookFigure({
  image,
  caption,
  className,
}: {
  image: BookImageKey;
  caption: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <figure className={cn("overflow-hidden rounded-2xl border border-border bg-card shadow-soft", className)}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative block w-full bg-card"
          aria-label={`تكبير: ${caption}`}
        >
          <img src={bookImage(image)} alt={caption} loading="lazy" className="mx-auto max-h-80 w-full object-contain" />
          <span className="absolute bottom-2 left-2 grid size-8 place-items-center rounded-full bg-foreground/70 text-background opacity-80 transition-opacity group-hover:opacity-100">
            <Expand className="size-4" />
          </span>
        </button>
        <figcaption className="border-t border-border bg-muted/60 px-3 py-2 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      </figure>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl p-2 sm:p-4">
          <DialogTitle className="px-2 pt-2 text-base">{caption}</DialogTitle>
          <img src={bookImage(image)} alt={caption} className="max-h-[75vh] w-full rounded-lg object-contain" />
        </DialogContent>
      </Dialog>
    </>
  );
}
