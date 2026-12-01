import { Link } from "@tanstack/react-router";
import { BookOpen, Gamepad2, Home, Map, Scale, Sparkles, Type } from "lucide-react";
import { CONTENT_LICENSE, RESOURCE } from "@/lib/license";

const NAV = [
  { to: "/", label: "الرئيسية", icon: Home },
  { to: "/lessons", label: "الدروس", icon: BookOpen },
  { to: "/letters", label: "الحروف", icon: Type },
  { to: "/map", label: "الخريطة", icon: Map },
  { to: "/quiz", label: "اختبر نفسك", icon: Gamepad2 },
  { to: "/tutor", label: "المعلّم", icon: Sparkles },
  { to: "/license", label: "الترخيص", icon: Scale },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-primary font-display text-lg text-primary-foreground shadow-soft">
            ح
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg text-foreground">مخارج الحروف</span>
            <span className="block text-[11px] text-muted-foreground">تلاوة ٩ · الفصل الأول</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground data-[status=active]:bg-primary-soft data-[status=active]:text-primary"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-7">
        {NAV.map((n) => (
          <Link
            key={n.to}
            to={n.to}
            activeOptions={{ exact: n.to === "/" }}
            className="group flex min-w-0 flex-col items-center gap-0.5 whitespace-nowrap py-2 text-[11px] text-muted-foreground data-[status=active]:text-primary"
          >
            <span className="grid h-7 w-11 place-items-center rounded-full transition-colors group-data-[status=active]:bg-primary-soft">
              <n.icon className="size-[18px]" />
            </span>
            {n.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-5xl px-4 pb-28 pt-10 text-center text-xs text-muted-foreground md:pb-10">
      <p>محتوى مأخوذ من مادة كتاب التلاوة للصف التاسع — وحدة مخارج الحروف.</p>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 leading-6">
        <Link to="/license" className="font-medium text-primary hover:underline">
          {RESOURCE.name}
        </Link>
        <span aria-hidden="true">|</span>
        <span>إعداد {RESOURCE.author}</span>
        <span aria-hidden="true">|</span>
        <a
          href={CONTENT_LICENSE.url}
          target="_blank"
          rel="noreferrer noopener"
          className="font-semibold text-primary hover:underline"
          dir="ltr"
        >
          {CONTENT_LICENSE.shortName}
        </a>
        <a
          href={CONTENT_LICENSE.url}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="شعار ورابط رخصة CC BY-SA 4.0"
          className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img src={CONTENT_LICENSE.badgeUrl} alt="" className="h-[22px] w-[62px]" />
        </a>
      </div>
    </footer>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-4 pt-6">
      {eyebrow && <p className="text-sm font-medium text-accent">{eyebrow}</p>}
      <h1 className="mt-1 text-3xl text-foreground md:text-4xl">{title}</h1>
      {description && <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>}
    </div>
  );
}
