import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart3,
  Bot,
  Check,
  Copy,
  ExternalLink,
  FileCode2,
  Headphones,
  Info,
  Quote,
  Scale,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { PageHeader } from "@/components/site/site-shell";
import { Button } from "@/components/ui/button";
import {
  AI_DISCLOSURE,
  AUDIO_SOURCE,
  CODE_LICENSE,
  CONTENT_LICENSE,
  RESOURCE,
} from "@/lib/license";

export const Route = createFileRoute("/license")({
  head: () => ({
    meta: [
      { title: "الترخيص وحقوق الملكية الفكرية | مورد مخارج الحروف التفاعلي" },
      {
        name: "description",
        content:
          "ترخيص مورد مخارج الحروف التفاعلي للصف التاسع، وحقوق المحتوى والتسجيلات، والإفصاح عن استخدام الذكاء الاصطناعي، وطريقة توثيق المورد.",
      },
      {
        property: "og:title",
        content: "الترخيص وحقوق الملكية الفكرية | مورد مخارج الحروف التفاعلي",
      },
      {
        property: "og:description",
        content:
          "مورد تعليمي مفتوح من إعداد سمراء صباح، بترخيص CC BY-SA 4.0 للمحتوى التعليمي الأصلي مع بيان حقوق المواد الخارجية.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LicensePage,
});

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Scale;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-soft md:p-7">
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
          <Icon className="size-5" />
        </span>
        <h2 className="text-2xl leading-snug md:text-3xl">{title}</h2>
      </div>
      <div className="mt-5 leading-8 text-foreground/90">{children}</div>
    </section>
  );
}

function LicensePage() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyCitation() {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(RESOURCE.citation);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = RESOURCE.citation;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        textarea.remove();
        if (!copied) throw new Error("Copy command was rejected");
      }
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="مورد تعليمي رقمي تفاعلي مفتوح"
        title="الترخيص وحقوق الملكية الفكرية"
        description="بيان واضح بحقوق استخدام المورد وإعادة توزيعه، ومصادر مواده، والأدوات التي أسهمت في تطويره."
      />

      <div className="mx-auto grid max-w-5xl gap-5 px-4 pb-10">
        <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
          <div className="bg-hero px-5 py-6 text-primary-foreground md:px-7">
            <p className="text-sm opacity-85">بطاقة تعريف المورد</p>
            <h2 className="mt-1 text-2xl leading-snug md:text-3xl">{RESOURCE.name}</h2>
          </div>
          <dl className="grid gap-4 p-5 sm:grid-cols-2 md:grid-cols-3 md:p-7">
            {[
              ["إعداد وإشراف وتطوير المحتوى التعليمي", RESOURCE.author],
              ["المبحث", RESOURCE.subject],
              ["الصف المستهدف", RESOURCE.grade],
              ["المنهاج", RESOURCE.curriculum],
              ["نوع المورد", RESOURCE.type],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-muted/70 p-4">
                <dt className="text-xs leading-5 text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-medium leading-7">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section title="ترخيص المحتوى التعليمي" icon={Scale}>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={CONTENT_LICENSE.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="رخصة المشاع الإبداعي CC BY-SA 4.0"
              className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <img
                src={CONTENT_LICENSE.badgeUrl}
                alt="شعار رخصة المشاع الإبداعي النسبة إلى المؤلف — المشاركة بالمثل 4.0"
                className="h-[62px] w-[176px]"
              />
            </a>
            <div className="min-w-0 flex-1">
              <p className="font-display text-xl text-primary">{CONTENT_LICENSE.shortName}</p>
              <a
                href={CONTENT_LICENSE.url}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-1 inline-flex items-center gap-1 text-sm text-primary underline underline-offset-4"
              >
                {CONTENT_LICENSE.name}
                <ExternalLink className="size-3.5" />
              </a>
            </div>
          </div>

          <p className="mt-5">
            المحتوى التعليمي الأصلي الذي أعدته <strong>سمراء صباح</strong>، والذي تملك حقوق
            ترخيصه، متاح وفق رخصة المشاع الإبداعي {CONTENT_LICENSE.shortName}. ويجوز استخدامه
            ونسخه وتعديله وترجمته وإعادة توزيعه، بما في ذلك الاستخدام التجاري، وفق الشروط الآتية:
          </p>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-primary-soft/70 p-4">
              <h3 className="text-lg text-primary">الاستخدامات المسموحة</h3>
              <ul className="mt-3 space-y-2">
                {CONTENT_LICENSE.permissions.map((permission) => (
                  <li key={permission} className="flex items-start gap-2">
                    <Check className="mt-1.5 size-4 shrink-0 text-primary" />
                    <span>{permission}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-gold-soft p-4">
              <h3 className="text-lg text-shafatan">شروط إعادة الاستخدام</h3>
              <ol className="mt-3 space-y-2">
                {CONTENT_LICENSE.conditions.map((condition, index) => (
                  <li key={condition} className="flex items-start gap-2">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-shafatan text-xs font-bold text-on-region">
                      {(index + 1).toLocaleString("ar-EG")}
                    </span>
                    <span>{condition}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="mt-5 rounded-2xl border border-accent/20 bg-accent-soft p-4">
            <strong>المواد الخارجية:</strong> لا يُطبق هذا الترخيص تلقائيًا على المواد التابعة
            لأطراف أخرى، ومنها التسجيلات الصوتية والصور أو النصوص المنقولة من مصادر خارجية؛ وتبقى
            حقوقها وشروط استخدامها لأصحابها.
          </p>
        </Section>

        <Section title="الإفصاح عن استخدام أدوات الذكاء الاصطناعي" icon={Bot}>
          <p>
            تم تصميم وتطوير هذا الموقع التعليمي التفاعلي بمساعدة أداة الذكاء الاصطناعي{" "}
            <a
              href={AI_DISCLOSURE.toolUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="font-semibold text-primary underline underline-offset-4"
            >
              Lovable
            </a>
            ، التي استُخدمت للمساعدة في بناء الواجهة الرقمية وتنفيذ المكونات والوظائف التفاعلية
            للموقع.
          </p>
          <p className="mt-3">{AI_DISCLOSURE.paragraphs[1]}</p>
          <p className="mt-3">{AI_DISCLOSURE.paragraphs[2]}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Lovable أداة مساعدة في التطوير، وليست صاحبة المحتوى التعليمي أو المؤلفة البشرية للمورد.
          </p>
        </Section>

        <Section title="مصادر المواد الصوتية والوسائط الخارجية" icon={Headphones}>
          <p>
            تتضمن بعض الأنشطة التعليمية في هذا المورد تسجيلات صوتية استُفيد منها من قناة تيليجرام
            المسماة (
            <a
              href={AUDIO_SOURCE.url}
              target="_blank"
              rel="noreferrer noopener"
              className="font-semibold text-primary underline underline-offset-4"
            >
              {AUDIO_SOURCE.channelName}
            </a>
            )، وذلك لأغراض دعم التعلم والتدريب على مخارج الحروف.
          </p>
          <p className="mt-3">
            رابط المصدر:{" "}
            <a
              href={AUDIO_SOURCE.url}
              target="_blank"
              rel="noreferrer noopener"
              dir="ltr"
              className="inline-flex items-center gap-1 break-all text-primary underline underline-offset-4"
            >
              {AUDIO_SOURCE.url}
              <ExternalLink className="size-3.5 shrink-0" />
            </a>
          </p>
          <p className="mt-3">
            تُذكر هذه القناة بوصفها مصدرًا للتسجيلات الصوتية المستخدمة، ولا يعني ذلك أن صاحبة
            المورد تملك حقوق هذه التسجيلات أو تمنح ترخيصًا مفتوحًا لها.
          </p>
          <p className="mt-3">
            وتظل حقوق التسجيلات الصوتية لأصحابها الأصليين، ويخضع نسخها أو إعادة توزيعها أو تعديلها
            أو إعادة ترخيصها لشروط أصحاب الحقوق وموافقاتهم.
          </p>
          <p className="mt-4 rounded-2xl bg-gold-soft p-4 font-medium">
            لا تدخل التسجيلات الصوتية ضمن المواد المرخصة بموجب {CONTENT_LICENSE.shortName} ما لم
            يُتحقق من إذن أصحاب حقوقها.
          </p>
        </Section>

        <Section title="ترخيص الشيفرة البرمجية" icon={FileCode2}>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={CODE_LICENSE.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="رخصة GNU AGPL-3.0"
              className="rounded-lg bg-card p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <img
                src={CODE_LICENSE.badgeUrl}
                alt="شعار رخصة GNU AGPL-3.0"
                className="h-[51px] w-[155px]"
              />
            </a>
            <a
              href={CODE_LICENSE.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4"
            >
              {CODE_LICENSE.name} ({CODE_LICENSE.shortName})
              <ExternalLink className="size-4" />
            </a>
          </div>
          <p className="mt-5">
            ستتاح الشيفرة البرمجية للموقع بموجب رخصة {CODE_LICENSE.shortName}، وهو ترخيص منفصل عن
            ترخيص المحتوى التعليمي.
          </p>
          <p className="mt-3 rounded-2xl bg-muted p-4">
            لا يُعلن أن الشيفرة متاحة بالفعل قبل نشر المستودع البرمجي والتحقق من توافق جميع
            مكوناته وتراخيصه مع هذه الرخصة.
          </p>
        </Section>

        <section className="rounded-3xl border border-primary/25 bg-primary-soft/60 p-5 shadow-soft md:p-7">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Quote className="size-5" />
            </span>
            <h2 className="text-2xl md:text-3xl">كيف توثق هذا المورد؟</h2>
          </div>
          <blockquote className="mt-5 rounded-2xl border border-border bg-card p-5 font-medium leading-9">
            {RESOURCE.citation}
          </blockquote>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button type="button" onClick={copyCitation} variant={copyStatus === "copied" ? "soft" : "default"}>
              {copyStatus === "copied" ? <Check /> : <Copy />}
              {copyStatus === "copied" ? "تم نسخ التوثيق" : "نسخ نص التوثيق"}
            </Button>
            <span aria-live="polite" className="text-sm text-muted-foreground">
              {copyStatus === "error" ? "تعذّر النسخ تلقائيًا؛ يمكنك تحديد النص ونسخه." : ""}
            </span>
          </div>
        </section>

        <Section title="إحصاءات الزيارة والبيانات التقنية" icon={BarChart3}>
          <p>
            عند نشر الموقع، تُستخدم إحصاءات الزيارة من Lovable. وهي لا تستخدم ملفات الارتباط، ولا
            تخزن شيئًا على جهاز الزائر، ولا تحتفظ بعناوين IP، ولا تحدد هوية الزائر. تجمع Lovable
            هذه البيانات لنا، وتوضح{" "}
            <a
              href={AI_DISCLOSURE.privacyUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="text-primary underline underline-offset-4"
            >
              سياسة الخصوصية الخاصة بـ Lovable
            </a>{" "}
            كيفية التعامل معها.
          </p>
          <p className="mt-3">
            تسجل الإحصاءات الصفحات التي تُزار، ومصدر الزيارة، والدولة، والمتصفح، ونظام التشغيل،
            ونوع الجهاز، ومدة البقاء، وسرعة تحميل الصفحات، والأخطاء، والنقرات. تُحفظ البيانات
            التفصيلية 90 يومًا، وتُحفظ الملخصات اليومية مدة سنة.
          </p>
          <p className="mt-3">
            تُسجل النقرات والإجراءات الأخرى لكل زائر، إلا إذا أرسل المتصفح إشارة Global Privacy
            Control. وتُحتسب لكل زائر إحصاءات الزيارة الأساسية: الصفحات التي تُزار، ومدة البقاء،
            وسرعة الصفحة، والأخطاء؛ وذلك دون ملفات ارتباط ودون تحديد هويته.
          </p>
          <p className="mt-3">
            يضع مزود الاستضافة ملف ارتباط واحدًا ضروريًا للغاية، يضمن أن تأتي كل صفحة تُحمّلها من
            الإصدار نفسه للموقع. لا يحتوي على معلومات عنك، وتنتهي صلاحيته خلال 7 أيام.
          </p>
          <div className="mt-4 rounded-2xl bg-muted p-4 text-sm leading-7 text-muted-foreground">
            <p className="flex items-start gap-2">
              <Info className="mt-1 size-4 shrink-0 text-primary" />
              <span>
                تُحمّل الخطوط من Google Fonts، وتُرسل ملاحظة الطالب والدرس المختار إلى Lovable AI
                Gateway فقط عند استخدام «المعلّم الذكي». تبقى الملاحظات المحفوظة في متصفح الطالب
                على جهازه. وعند فتح الروابط الخارجية، مثل قناة تيليجرام، تخضع البيانات لسياسات تلك
                المواقع.
              </span>
            </p>
          </div>
        </Section>
      </div>
    </div>
  );
}
