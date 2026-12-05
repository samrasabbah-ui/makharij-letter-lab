import { describe, expect, it } from "vitest";
import { lessonTextParts } from "./lesson-letter-text";

describe("lesson letter references", () => {
  it("identifies the letters beside their makhraj explanation", () => {
    expect(lessonTextParts("أقصى الحلق: ويخرج منه حرفا (ء، هـ).").filter(p => p.letterId).map(p => p.letterId)).toEqual(["hamza", "ha"]);
    expect(lessonTextParts("يخرج منه (الطاء، الدال، التاء).").filter(p => p.letterId).map(p => p.letterId)).toEqual(["tta", "dal", "ta"]);
  });
  it("keeps madd recordings distinct from non-madd letters", () => {
    expect(lessonTextParts("حروف المد الثلاثة (ا، و، ي)").filter(p => p.letterId).map(p => p.letterId)).toEqual(["alif", "waw-madd", "ya-madd"]);
    expect(lessonTextParts("الواو اللينة غير المدية").filter(p => p.letterId).map(p => p.letterId)).toEqual(["waw"]);
  });
  it("never splits words or Quranic text", () => {
    const text = "مثل: (يأتون) و(اهدنا)، ﴿ن وَالْقَلَمِ﴾";
    const parts = lessonTextParts(text);
    expect(parts.map(p => p.text).join("")).toBe(text);
    expect(parts.filter(p => p.letterId)).toEqual([]);
  });
  it("uses the madd waw recording in the jawf explanation shown by the student", () => {
    expect(lessonTextParts("الواو الساكنة بعد ضم، مثل: (تَأْكُلُون).").filter(p => p.letterId).map(p => p.letterId)).toEqual(["waw-madd"]);
  });
  it("uses the madd ya recording in the matching jawf explanation", () => {
    expect(lessonTextParts("الياء الساكنة بعد كسر، مثل: (المُسْتَقِيم).").filter(p => p.letterId).map(p => p.letterId)).toEqual(["ya-madd"]);
  });
  it("keeps the waw after fathah on the non-madd recording", () => {
    expect(lessonTextParts("الواو الساكنة بعد فتح، مثل: (خَوْف).").filter(p => p.letterId).map(p => p.letterId)).toEqual(["waw"]);
  });
});