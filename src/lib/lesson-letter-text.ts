import { LETTERS } from "./makharij";

export type LessonTextPart = { text: string; letterId?: string };
const names = new Map(LETTERS.map((letter) => [letter.name, letter.id]));
names.set("الواو", "waw");
names.set("الياء", "ya");
names.set("الألف", "alif");
names.set("الواو اللينة غير المدية", "waw");
const chars = new Map(LETTERS.map((letter) => [letter.char, letter.id]));
chars.set("و", "waw");
chars.set("ي", "ya");
const tokens = [...names.keys(), ...chars.keys()].sort((a, b) => b.length - a.length);
const pattern = new RegExp(`(?<![\\p{L}\\p{M}])(${tokens.join("|")})(?![\\p{L}\\p{M}])`, "gu");

/** Only isolated letter symbols/names are interactive; Arabic words and verses stay intact. */
export function lessonTextParts(text: string): LessonTextPart[] {
  const parts: LessonTextPart[] = [];
  const madd = /(?:حروف|أحرف|الحروف) المد/.test(text);
  for (const segment of text.split(/(﴿[^﴾]*﴾)/u)) {
    if (segment.startsWith("﴿")) {
      parts.push({ text: segment });
      continue;
    }
    let offset = 0;
    for (const match of segment.matchAll(pattern)) {
      const token = match[0];
      const index = match.index;
      if (!names.has(token)) {
        const start = segment.lastIndexOf("(", index);
        const end = segment.indexOf(")", index);
        const group = start >= 0 && end > index ? segment.slice(start + 1, end) : "";
        if (!/^[اءهـعحغخقكجشيضلنرطدتصسزظذثفوب،\s]+$/u.test(group)) continue;
      }
      if (index > offset) parts.push({ text: segment.slice(offset, index) });
      let letterId = names.get(token) ?? chars.get(token);
      const after = segment.slice(index + token.length);
      if ((madd || /^\s+الساكنة بعد ضم/u.test(after)) && (token === "و" || token === "الواو")) letterId = "waw-madd";
      if ((madd || /^\s+الساكنة بعد كسر/u.test(after)) && (token === "ي" || token === "الياء")) letterId = "ya-madd";
      parts.push(letterId ? { text: token, letterId } : { text: token });
      offset = index + token.length;
    }
    if (offset < segment.length) parts.push({ text: segment.slice(offset) });
  }
  return parts;
}