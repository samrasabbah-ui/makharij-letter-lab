import { createServerFn } from "@tanstack/react-start";
import { GatewayError, generateResponse } from "@lovable.dev/ai-gateway";
import {
  TUTOR_JSON_SCHEMA,
  lessonTitleOf,
  parseTutorReply,
  tutorInputSchema,
  tutorInstructions,
  type TutorResult,
} from "./tutor";

function friendlyError(err: GatewayError): string {
  switch (err.code) {
    case "rate_limited":
      return "المعلّم مشغول الآن بطلبات كثيرة. انتظر دقيقة ثم حاول مرة أخرى.";
    case "payment_required":
      return "انتهى رصيد المساعد الذكي مؤقتًا. أخبر معلّمك بذلك.";
    default:
      return "تعذّر الحصول على الشرح الآن. حاول مرة أخرى بعد قليل.";
  }
}

export const askTutor = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => tutorInputSchema.parse(data))
  .handler(async ({ data }): Promise<TutorResult> => {
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions: tutorInstructions(lessonTitleOf(data.lessonId)),
        input: [{ role: "user", content: data.note }],
        reasoning: { effort: "low" },
        text: {
          format: { type: "json_schema", name: "makharij_tutor_reply", strict: true, schema: TUTOR_JSON_SCHEMA },
        },
      });
      const text = res.output
        .flatMap((item) => (item.type === "message" ? item.content : []))
        .map((c) => (c.type === "output_text" ? c.text : ""))
        .join("");
      const reply = parseTutorReply(text);
      if (!reply) {
        console.error("tutor: unparseable reply", text.slice(0, 500));
        return { ok: false, error: "لم أفهم ملاحظتك جيدًا. جرّب أن تكتبها بطريقة أخرى." };
      }
      return { ok: true, reply };
    } catch (err) {
      if (err instanceof GatewayError) {
        console.error("tutor gateway error", err.code, err.httpStatus, err.ids);
        return { ok: false, error: friendlyError(err) };
      }
      console.error("tutor error", err);
      return { ok: false, error: "حدث خطأ غير متوقع. حاول مرة أخرى." };
    }
  });
