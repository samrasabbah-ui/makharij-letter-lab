// Diagrams extracted from the uploaded textbook (مادة كتاب تلاوة ٩ — مخارج الحروف).
const modules = import.meta.glob<{ url: string }>("../assets/book/*.asset.json", {
  eager: true,
  import: "default",
});

const byKey: Record<string, string> = {};
for (const [path, mod] of Object.entries(modules)) {
  const key = path.split("/").pop()!.replace(".jpg.asset.json", "");
  byKey[key] = mod.url;
}

export type BookImageKey =
  | "p4_1" | "p5_1" | "p6_1" | "p6_2" | "p8_1" | "p8_2" | "p9_1" | "p9_2" | "p10_1"
  | "p11_1" | "p11_2" | "p11_3" | "p11_4" | "p12_1" | "p13_1" | "p13_2" | "p15_1" | "p15_2"
  | "p16_1" | "p16_2" | "p16_3" | "p17_1" | "p17_2" | "p17_3" | "p18_1" | "p19_1" | "p19_2"
  | "p20_1" | "p20_2" | "p21_1" | "p22_1" | "p22_2" | "p23_1";

export function bookImage(key: BookImageKey): string {
  return byKey[key] ?? "";
}
