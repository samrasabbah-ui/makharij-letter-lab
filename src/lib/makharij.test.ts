import { describe, expect, it } from "vitest";
import { LETTERS, MAKHARIJ, REGIONS, lettersOfRegion, makharijOfRegion, letterById, regionOfLetter } from "./makharij";
import { buildQuiz, isCorrectRegion, regionQuestion } from "./quiz";
import { LESSONS } from "./lessons";

describe("مخارج الحروف — data from the textbook", () => {
  it("has 17 makharij in 5 main regions", () => {
    expect(MAKHARIJ).toHaveLength(17);
    expect(REGIONS).toHaveLength(5);
  });

  it("matches each region's makharij count", () => {
    for (const r of REGIONS) expect(makharijOfRegion(r.id)).toHaveLength(r.makharijCount);
  });

  it("the tongue has 18 letters, the throat 6, the jawf 3, the lips 4", () => {
    expect(lettersOfRegion("lisan")).toHaveLength(18);
    expect(lettersOfRegion("halq")).toHaveLength(6);
    expect(lettersOfRegion("jawf")).toHaveLength(3);
    expect(lettersOfRegion("shafatan")).toHaveLength(4);
    expect(lettersOfRegion("khayshum")).toHaveLength(0);
  });

  it("every letter belongs to exactly one makhraj", () => {
    for (const l of LETTERS) {
      expect(MAKHARIJ.filter((m) => m.letterIds.includes(l.id))).toHaveLength(1);
    }
  });

  it("places ف in the lips and ض in the tongue", () => {
    expect(regionOfLetter(letterById("fa")).id).toBe("shafatan");
    expect(regionOfLetter(letterById("dad")).id).toBe("lisan");
    expect(isCorrectRegion("waw", "shafatan")).toBe(true);
    expect(isCorrectRegion("waw-madd", "jawf")).toBe(true);
    expect(isCorrectRegion("hamza", "lisan")).toBe(false);
  });

  it("all training answers reference real letters", () => {
    for (const lesson of LESSONS)
      for (const b of lesson.blocks) {
        if (b.type === "verses") b.answers?.forEach((a) => a.letterIds.forEach((id) => expect(letterById(id)).toBeDefined()));
        if (b.type === "letterDrill") b.letterIds.forEach((id) => expect(letterById(id)).toBeDefined());
      }
  });
});

describe("quiz", () => {
  it("region question marks the letter's true region as correct", () => {
    const q = regionQuestion(letterById("qaf"));
    expect(q.options[q.correctIndex]).toBe("اللسان");
    expect(new Set(q.options).size).toBe(q.options.length);
  });

  it("builds 10 questions, each with 4 unique options and one valid answer", () => {
    const qs = buildQuiz(10);
    expect(qs).toHaveLength(10);
    for (const q of qs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
    }
  });
});
