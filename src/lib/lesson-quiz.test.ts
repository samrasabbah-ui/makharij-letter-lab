import { describe, expect, it } from "vitest";
import { LESSONS } from "./lessons";

describe("end-of-lesson question data", () => {
  it("covers all ten lessons with three answerable questions each", () => {
    expect(LESSONS).toHaveLength(10);
    for (const lesson of LESSONS) {
      expect(lesson.quiz).toHaveLength(3);
      for (const question of lesson.quiz) {
        expect(new Set(question.options).size).toBe(3);
        expect(Number.isInteger(question.correctIndex)).toBe(true);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(question.options.length);
        expect(question.explanation.length).toBeGreaterThan(0);
      }
    }
  });

  it.each([
    ["definition", "محل خروج الحرف حيث ينقطع عنده الصوت"],
    ["divisions", "خمسة"],
    ["jawf", "الجوف"],
    ["halq", "ثلاثة مخارج"],
    ["lisan-1", "القاف والكاف"],
    ["lisan-2", "حافة اللسان مع الأضراس العليا"],
    ["lisan-3", "الطاء والدال والتاء"],
    ["review", "الألف المدية"],
    ["shafatan", "باطن الشفة السفلى مع أطراف الثنايا العليا"],
    ["khayshum", "الغنّة"],
  ])("marks the textbook answer for %s", (id, correct) => {
    const question = LESSONS.find((lesson) => lesson.id === id)?.quiz[0];
    expect(question).toBeDefined();
    if (!question) throw new Error(`Missing quiz for ${id}`);
    expect(question.options[question.correctIndex]).toBe(correct);
  });
});