import { z } from "zod";
import { LESSONS } from "./lessons";
import { LETTERS, MAKHARIJ, REGIONS, makhrajById, regionById } from "./makharij";

/** Limits for what a student can send to the AI tutor. */
export const NOTE_MIN = 5;
export const NOTE_MAX = 1000;

export const tutorInputSchema = z.object({
  note: z.string().trim().min(NOTE_MIN).max(NOTE_MAX),
  lessonId: z
    .string()
    .refine((id) => LESSONS.some((l) => l.id === id))
    .nullable(),
});
export type TutorInput = z.infer<typeof tutorInputSchema>;

export type TutorExercise = {
  title: string;
  instruction: string;
  items: string[];
  answer: string;
};

export type TutorReply = {
  summary: string;
  focusLetterIds: string[];
  explanation: { title: string; text: string }[];
  exercises: TutorExercise[];
  tip: string;
};

export type TutorResult = { ok: true; reply: TutorReply } | { ok: false; error: string };

const LETTER_IDS = LETTERS.map((l) => l.id);

/** Strict JSON schema the model must follow (all keys required, no extras). */
export const TUTOR_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "focusLetterIds", "explanation", "exercises", "tip"],
  properties: {
    summary: { type: "string", description: "جملة أو جملتان تعيدان صياغة صعوبة الطالب بلطف." },
    focusLetterIds: {
      type: "array",
      description: "معرّفات الحروف التي تتعلق بها الصعوبة (من القائمة فقط).",
      items: { type: "string", enum: LETTER_IDS },
    },
    explanation: {
      type: "array",
      description: "من ٢ إلى ٤ فقرات شرح قصيرة.",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "text"],
        properties: { title: { type: "string" }, text: { type: "string" } },
      },
    },
    exercises: {
      type: "array",
      description: "من ٣ إلى ٤ تمارين متدرجة.",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "instruction", "items", "answer"],
        properties: {
          title: { type: "string" },
          instruction: { type: "string" },
          items: { type: "array", items: { type: "string" } },
          answer: { type: "string" },
        },
      },
    },
    tip: { type: "string", description: "نصيحة تشجيعية قصيرة للتدرّب اليومي." },
  },
} as const;

const replySchema = z.object({
  summary: z.string(),
  focusLetterIds: z.array(z.string()),
  explanation: z.array(z.object({ title: z.string(), text: z.string() })),
  exercises: z.array(
    z.object({ title: z.string(), instruction: z.string(), items: z.array(z.string()), answer: z.string() }),
  ),
  tip: z.string(),
});

/** Parse the model's JSON text; keep only letters that exist in the textbook data. */
export function parseTutorReply(text: string): TutorReply | null {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return null;
  }
  const parsed = replySchema.safeParse(raw);
  if (!parsed.success) return null;
  const reply = parsed.data;
  const focusLetterIds = [...new Set(reply.focusLetterIds.filter((id) => LETTER_IDS.includes(id)))];
  if (reply.explanation.length === 0 && reply.exercises.length === 0) return null;
  return { ...reply, focusLetterIds };
}

/** Compact summary of the textbook content the tutor must stay within. */
export function textbookContext(): string {
  const regions = REGIONS.map(
    (r) => `- ${r.name} (${r.kind}، ${r.makharijCount} مخارج): ${r.definition} الحروف: ${r.lettersLabel}.`,
  ).join("\n");
  const makharij = MAKHARIJ.map((m) => {
    const letters = LETTERS.filter((l) => l.makhrajId === m.id)
      .map((l) => `${l.name} [${l.id}] (اختباره: ${l.test}، مثال: ${l.example}) — ${l.detail}`)
      .join("؛ ");
    return `- ${m.name} — ضمن ${regionById(m.region).name}: ${m.place}. ${letters || "لا حروف (الغنة)"}`;
  }).join("\n");
  const lessons = LESSONS.map((l) => `- [${l.id}] ${l.title}: ${l.short}`).join("\n");
  return [
    "تعريف المخرج: محلّ خروج الحرف حيث ينقطع عنده الصوت. لمعرفة مخرج حرف ننطقه ساكنًا أو مشددًا بعد همزة متحركة (مثل: أَبْ، إِبْ، أُبْ).",
    "عدد المخارج ١٧ مخرجًا في ٥ مواضع رئيسة.",
    "المواضع:",
    regions,
    "المخارج والحروف:",
    makharij,
    "الدروس:",
    lessons,
  ].join("\n");
}

export function tutorInstructions(lessonTitle: string | null): string {
  return `أنت معلّم تلاوة وتجويد لطيف لطلاب الصف التاسع، تشرح وحدة «مخارج الحروف» فقط.
يكتب الطالب ملاحظاته أو ما يصعب عليه، فتقدّم له شرحًا مخصّصًا وتمارين مناسبة.

القواعد:
- اعتمد فقط على مادة الكتاب أدناه. لا تضف مخارج أو تقسيمات أو مصطلحات غير واردة فيها.
- لا تقتبس آيات قرآنية ولا تكتب نصًّا قرآنيًّا من عندك إطلاقًا. استخدم بدلًا من ذلك المقاطع التدريبية (مثل: أَبْ، أَصْ، أَسْ) وكلمات الأمثلة الواردة في المادة، أو كلمات عربية شائعة مشكولة.
- اكتب بالعربية الفصحى البسيطة، بجمل قصيرة، وبنبرة مشجّعة. اشكل الكلمات التدريبية شكلًا تامًّا.
- اشرح أين يخرج الحرف (موضع اللسان أو الشفتين أو الحلق) وكيف يميّزه الطالب عن الحرف الذي يختلط به.
- التمارين: من ٣ إلى ٤ تمارين متدرّجة (نطق مقاطع ساكنة بعد همزة، ثم كلمات، ثم تمييز بين حرفين، ثم تحديد المخرج). كل تمرين فيه تعليمات واضحة وعناصر قصيرة وإجابة أو معيار للتحقق.
- اختر في focusLetterIds معرّفات الحروف المعنية من القائمة بين الأقواس المربعة فقط.
- إذا كانت الملاحظة خارج موضوع مخارج الحروف، فأعد توجيه الطالب بلطف إلى الموضوع واقترح تمارين عامة على المخارج.
${lessonTitle ? `- الطالب يدرس الآن درس: «${lessonTitle}»؛ اربط الشرح به إن كان مناسبًا.\n` : ""}
مادة الكتاب:
${textbookContext()}`;
}

export const lessonTitleOf = (id: string | null) => (id ? (LESSONS.find((l) => l.id === id)?.title ?? null) : null);
export const makhrajNameOfLetter = (id: string) => makhrajById(LETTERS.find((l) => l.id === id)!.makhrajId).name;
