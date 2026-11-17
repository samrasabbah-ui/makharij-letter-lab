import { describe, expect, it } from "vitest";
import { NOTE_MAX, parseTutorReply, tutorInputSchema, tutorInstructions } from "./tutor";

const reply = {
  summary: "s",
  focusLetterIds: ["sin", "sad", "not-a-letter", "sin"],
  explanation: [{ title: "t", text: "x" }],
  exercises: [{ title: "e", instruction: "i", items: ["أَسْ"], answer: "a" }],
  tip: "tip",
};

describe("AI tutor rules", () => {
  it("rejects notes shorter than 5 characters", () => {
    expect(tutorInputSchema.safeParse({ note: "سين", lessonId: null }).success).toBe(false);
  });
  it("rejects notes longer than 1000 characters", () => {
    expect(NOTE_MAX).toBe(1000);
    expect(tutorInputSchema.safeParse({ note: "س".repeat(1001), lessonId: null }).success).toBe(false);
  });
  it("rejects unknown lessons", () => {
    expect(tutorInputSchema.safeParse({ note: "أخلط بين السين والصاد", lessonId: "nope" }).success).toBe(false);
    expect(tutorInputSchema.safeParse({ note: "أخلط بين السين والصاد", lessonId: "halq" }).success).toBe(true);
  });
  it("keeps only textbook letters, without duplicates", () => {
    expect(parseTutorReply(JSON.stringify(reply))?.focusLetterIds).toEqual(["sin", "sad"]);
  });
  it("returns null for invalid model output", () => {
    expect(parseTutorReply("not json")).toBeNull();
  });
  it("forbids quoting Quranic verses in the tutor instructions", () => {
    expect(tutorInstructions(null)).toContain("لا تقتبس آيات قرآنية");
  });
});
