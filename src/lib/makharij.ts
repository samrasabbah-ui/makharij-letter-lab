export type RegionId = "jawf" | "halq" | "lisan" | "shafatan" | "khayshum";

export type Region = {
  id: RegionId;
  order: number;
  name: string;
  kind: "محقق" | "مقدّر";
  makharijCount: number;
  lettersLabel: string;
  definition: string;
  lessonId: string;
  image: import("./book-images").BookImageKey;
};

export const REGIONS: Region[] = [
  {
    id: "jawf",
    order: 1,
    name: "الجَوف",
    kind: "مقدّر",
    makharijCount: 1,
    lettersLabel: "حروف المد الثلاثة (ا، و، ي)",
    definition: "الفراغ الممتد مما وراء الحلق إلى الفم، ويشمل تجويف الحلق وتجويف الفم.",
    lessonId: "jawf",
    image: "p6_1",
  },
  {
    id: "halq",
    order: 2,
    name: "الحَلْق",
    kind: "محقق",
    makharijCount: 3,
    lettersLabel: "ستة أحرف (ء، هـ، ع، ح، غ، خ)",
    definition: "المنطقة المحصورة بين الحنجرة وأقصى اللسان.",
    lessonId: "halq",
    image: "p8_1",
  },
  {
    id: "lisan",
    order: 3,
    name: "اللسان",
    kind: "محقق",
    makharijCount: 10,
    lettersLabel: "ثمانية عشر حرفًا",
    definition: "فيه عشرة مخارج لثمانية عشر حرفًا، موزعة على أقصاه ووسطه وحافتيه وطرفه.",
    lessonId: "lisan-1",
    image: "p10_1",
  },
  {
    id: "shafatan",
    order: 4,
    name: "الشفتان",
    kind: "محقق",
    makharijCount: 2,
    lettersLabel: "أربعة أحرف (ف، و، ب، م)",
    definition: "فيهما مخرجان لأربعة أحرف: الفاء، والواو غير المدية، والباء، والميم.",
    lessonId: "shafatan",
    image: "p19_1",
  },
  {
    id: "khayshum",
    order: 5,
    name: "الخَيْشوم",
    kind: "مقدّر",
    makharijCount: 1,
    lettersLabel: "الغُنّة المصاحبة للنون والميم",
    definition: "التجويف الأنفي فوق الفم إلى الحلق، وهو مخرج الغنة وليس مخرجًا للحروف.",
    lessonId: "khayshum",
    image: "p21_1",
  },
];

export type Makhraj = {
  id: string;
  region: RegionId;
  /** sub-area of the tongue, used to group the 10 tongue makharij */
  group?: string;
  name: string;
  place: string;
  letterIds: string[];
  image: import("./book-images").BookImageKey;
};

export const MAKHARIJ: Makhraj[] = [
  {
    id: "jawf",
    region: "jawf",
    name: "الجوف",
    place: "الخلاء الداخل في الحلق والفم، وتنتهي حروفه بانتهاء الهواء",
    letterIds: ["alif", "waw-madd", "ya-madd"],
    image: "p6_2",
  },
  {
    id: "aqsa-halq",
    region: "halq",
    name: "أقصى الحلق",
    place: "أبعده مما يلي الصدر",
    letterIds: ["hamza", "ha"],
    image: "p8_2",
  },
  {
    id: "wasat-halq",
    region: "halq",
    name: "وسط الحلق",
    place: "منطقة لسان المزمار",
    letterIds: ["ayn", "hha"],
    image: "p9_1",
  },
  {
    id: "adna-halq",
    region: "halq",
    name: "أدنى الحلق",
    place: "أقربه مما يلي الفم، منطقة جذر اللسان مع الحنك اللحمي",
    letterIds: ["ghayn", "kha"],
    image: "p9_2",
  },
  {
    id: "qaf",
    region: "lisan",
    group: "أقصى اللسان",
    name: "مخرج القاف",
    place: "أقصى اللسان مع ما يحاذيه من الحنك الأعلى اللحمي (الرخو)",
    letterIds: ["qaf"],
    image: "p11_2",
  },
  {
    id: "kaf",
    region: "lisan",
    group: "أقصى اللسان",
    name: "مخرج الكاف",
    place: "أقصى اللسان مع ما يحاذيه من الحنك الأعلى اللحمي والعظمي، أسفل مخرج القاف قليلًا",
    letterIds: ["kaf"],
    image: "p11_1",
  },
  {
    id: "wasat-lisan",
    region: "lisan",
    group: "وسط اللسان",
    name: "وسط اللسان",
    place: "وسط اللسان مع ما يحاذيه من وسط الحنك الأعلى، وحروفه تجمع في كلمة (جَيْش)",
    letterIds: ["jim", "shin", "ya"],
    image: "p11_4",
  },
  {
    id: "dad",
    region: "lisan",
    group: "حافتا اللسان",
    name: "مخرج الضاد",
    place: "إحدى حافتي اللسان أو كلتاهما مع ما يحاذيها من الأضراس العليا يمينًا أو شمالًا",
    letterIds: ["dad"],
    image: "p13_1",
  },
  {
    id: "lam",
    region: "lisan",
    group: "حافتا اللسان",
    name: "مخرج اللام",
    place: "من أدنى حافتي اللسان إلى منتهى طرفه مع ما يحاذيها من لثة الأسنان العليا",
    letterIds: ["lam"],
    image: "p13_2",
  },
  {
    id: "nun",
    region: "lisan",
    group: "طرف اللسان",
    name: "مخرج النون",
    place: "طرف اللسان مع ما يحاذيه من لثة الثنايا العليا، ويصاحبه غنة من الخيشوم",
    letterIds: ["nun"],
    image: "p15_1",
  },
  {
    id: "ra",
    region: "lisan",
    group: "طرف اللسان",
    name: "مخرج الراء",
    place: "طرف اللسان مع ظهره مع ما يحاذيه من اللثة، قريبًا من مخرج النون",
    letterIds: ["ra"],
    image: "p15_2",
  },
  {
    id: "nitiyya",
    region: "lisan",
    group: "طرف اللسان",
    name: "مخرج الطاء والدال والتاء",
    place: "طرف اللسان مع أصول الثنايا العليا",
    letterIds: ["tta", "dal", "ta"],
    image: "p16_1",
  },
  {
    id: "safir",
    region: "lisan",
    group: "طرف اللسان",
    name: "مخرج الصاد والسين والزاي",
    place: "منتهى طرف اللسان مع أسفل الصفحة الداخلية للثنايا السفلى، فيخرج الصوت من فوقها مارًّا بين الثنايا (حروف الصفير)",
    letterIds: ["sad", "sin", "zay"],
    image: "p16_2",
  },
  {
    id: "lithawiyya",
    region: "lisan",
    group: "طرف اللسان",
    name: "مخرج الظاء والذال والثاء",
    place: "طرف اللسان مع أطراف الثنايا العليا (الحروف اللثوية)",
    letterIds: ["zza", "dhal", "tha"],
    image: "p16_3",
  },
  {
    id: "batn-shafa",
    region: "shafatan",
    name: "باطن الشفة السفلى",
    place: "باطن الشفة السفلى مع أطراف الثنايا العليا",
    letterIds: ["fa"],
    image: "p20_1",
  },
  {
    id: "bayn-shafatayn",
    region: "shafatan",
    name: "بين الشفتين",
    place: "من بين الشفتين معًا: بانطباقهما للباء والميم، وبانضمامهما للواو غير المدية",
    letterIds: ["waw", "ba", "mim"],
    image: "p19_1",
  },
  {
    id: "khayshum",
    region: "khayshum",
    name: "الخيشوم",
    place: "خرق الأنف المنجذب إلى داخل الفم، تخرج منه الغنة المصاحبة للنون والميم",
    letterIds: [],
    image: "p21_1",
  },
];

export type Letter = {
  id: string;
  char: string;
  name: string;
  makhrajId: string;
  /** how the textbook tests the makhraj: the letter saakin after a voweled hamza */
  test: string;
  example: string;
  detail: string;
  image: import("./book-images").BookImageKey;
};

export const LETTERS: Letter[] = [
  { id: "alif", char: "ا", name: "الألف المدية", makhrajId: "jawf", test: "جَا", example: "كَان", detail: "الألف الساكنة المفتوح ما قبلها، ولا تكون إلا مدية.", image: "p6_2" },
  { id: "waw-madd", char: "و", name: "الواو المدية", makhrajId: "jawf", test: "جُو", example: "تَأْكُلُون", detail: "الواو الساكنة المضموم ما قبلها.", image: "p6_2" },
  { id: "ya-madd", char: "ي", name: "الياء المدية", makhrajId: "jawf", test: "جِي", example: "المُسْتَقِيم", detail: "الياء الساكنة المكسور ما قبلها.", image: "p6_2" },
  { id: "hamza", char: "ء", name: "الهمزة", makhrajId: "aqsa-halq", test: "أَءْ", example: "يَأْتُون", detail: "تخرج من أقصى الحلق، أبعده مما يلي الصدر.", image: "p8_2" },
  { id: "ha", char: "هـ", name: "الهاء", makhrajId: "aqsa-halq", test: "أَهْ", example: "اهْدِنَا", detail: "تخرج من أقصى الحلق بعد الهمزة.", image: "p8_2" },
  { id: "ayn", char: "ع", name: "العين", makhrajId: "wasat-halq", test: "أَعْ", example: "نَعْبُدُ", detail: "تخرج من وسط الحلق، ثم الحاء بعدها.", image: "p9_1" },
  { id: "hha", char: "ح", name: "الحاء", makhrajId: "wasat-halq", test: "أَحْ", example: "الرَّحْمٰن", detail: "تخرج من وسط الحلق بعد العين.", image: "p9_1" },
  { id: "ghayn", char: "غ", name: "الغين", makhrajId: "adna-halq", test: "أَغْ", example: "مَغْفِرَة", detail: "تخرج من أدنى الحلق، ثم الخاء بعدها.", image: "p9_2" },
  { id: "kha", char: "خ", name: "الخاء", makhrajId: "adna-halq", test: "أَخْ", example: "يَخْشَى", detail: "تخرج من أدنى الحلق، أقربه إلى الفم.", image: "p9_2" },
  { id: "qaf", char: "ق", name: "القاف", makhrajId: "qaf", test: "أَقْ", example: "بِالْحَقّ", detail: "أقصى اللسان مع الحنك اللحمي، وهي والكاف حرفان لهويّان.", image: "p11_2" },
  { id: "kaf", char: "ك", name: "الكاف", makhrajId: "kaf", test: "أَكْ", example: "الْكِتَاب", detail: "أقصى اللسان أسفل مخرج القاف قليلًا مع الحنك اللحمي والعظمي.", image: "p11_1" },
  { id: "jim", char: "ج", name: "الجيم", makhrajId: "wasat-lisan", test: "أَجْ", example: "الْجِبَال", detail: "وسط اللسان مع وسط الحنك الأعلى، من الحروف الشجرية.", image: "p11_4" },
  { id: "shin", char: "ش", name: "الشين", makhrajId: "wasat-lisan", test: "أَشْ", example: "الشَّجَر", detail: "وسط اللسان مع وسط الحنك الأعلى، من الحروف الشجرية.", image: "p11_3" },
  { id: "ya", char: "ي", name: "الياء غير المدية", makhrajId: "wasat-lisan", test: "أَيْ", example: "رَيْبَ", detail: "الياء المتحركة أو الساكنة بعد فتح (اللينة)، تخرج من وسط اللسان.", image: "p12_1" },
  { id: "dad", char: "ض", name: "الضاد", makhrajId: "dad", test: "أَضْ", example: "الْأَرْض", detail: "من إحدى حافتي اللسان أو كلتيهما مع الأضراس العليا.", image: "p13_1" },
  { id: "lam", char: "ل", name: "اللام", makhrajId: "lam", test: "أَلْ", example: "اللَّيْل", detail: "من أدنى حافتي اللسان إلى منتهى طرفه مع لثة الأسنان العليا.", image: "p13_2" },
  { id: "nun", char: "ن", name: "النون", makhrajId: "nun", test: "أَنْ", example: "النَّهَار", detail: "طرف اللسان مع لثة الثنايا العليا، تحت مخرج اللام قليلًا، وتصاحبها غنة.", image: "p15_1" },
  { id: "ra", char: "ر", name: "الراء", makhrajId: "ra", test: "أَرْ", example: "رَبِّي", detail: "طرف اللسان مع ظهره مع ما يحاذيه من اللثة، قريبًا من مخرج النون.", image: "p15_2" },
  { id: "tta", char: "ط", name: "الطاء", makhrajId: "nitiyya", test: "أَطْ", example: "أَطْعَمَهُم", detail: "طرف اللسان مع أصول الثنايا العليا.", image: "p16_1" },
  { id: "dal", char: "د", name: "الدال", makhrajId: "nitiyya", test: "أَدْ", example: "هُدًى", detail: "طرف اللسان مع أصول الثنايا العليا.", image: "p16_1" },
  { id: "ta", char: "ت", name: "التاء", makhrajId: "nitiyya", test: "أَتْ", example: "تَبَّتْ", detail: "طرف اللسان مع أصول الثنايا العليا.", image: "p16_1" },
  { id: "sad", char: "ص", name: "الصاد", makhrajId: "safir", test: "أَصْ", example: "الصَّيْف", detail: "منتهى طرف اللسان مع الصفحة الداخلية للثنايا السفلى، من حروف الصفير.", image: "p16_2" },
  { id: "sin", char: "س", name: "السين", makhrajId: "safir", test: "أَسْ", example: "السَّاعَة", detail: "منتهى طرف اللسان مع الصفحة الداخلية للثنايا السفلى، من حروف الصفير.", image: "p16_2" },
  { id: "zay", char: "ز", name: "الزاي", makhrajId: "safir", test: "أَزْ", example: "الرِّزْق", detail: "منتهى طرف اللسان مع الصفحة الداخلية للثنايا السفلى، من حروف الصفير.", image: "p16_2" },
  { id: "zza", char: "ظ", name: "الظاء", makhrajId: "lithawiyya", test: "أَظْ", example: "عَظِيم", detail: "طرف اللسان مع أطراف الثنايا العليا.", image: "p16_3" },
  { id: "dhal", char: "ذ", name: "الذال", makhrajId: "lithawiyya", test: "أَذْ", example: "ذٰلِكَ", detail: "طرف اللسان مع أطراف الثنايا العليا.", image: "p16_3" },
  { id: "tha", char: "ث", name: "الثاء", makhrajId: "lithawiyya", test: "أَثْ", example: "ثُمَّ", detail: "طرف اللسان مع أطراف الثنايا العليا.", image: "p16_3" },
  { id: "fa", char: "ف", name: "الفاء", makhrajId: "batn-shafa", test: "أَفْ", example: "فَضْلِه", detail: "باطن الشفة السفلى مع أطراف الثنايا العليا.", image: "p20_1" },
  { id: "waw", char: "و", name: "الواو غير المدية", makhrajId: "bayn-shafatayn", test: "أَوْ", example: "خَوْف", detail: "بانضمام الشفتين إلى الأمام مع ارتفاع أقصى اللسان.", image: "p20_2" },
  { id: "ba", char: "ب", name: "الباء", makhrajId: "bayn-shafatayn", test: "أَبْ", example: "وَتَبَّ", detail: "بانطباق الشفتين انطباقًا أقوى من الميم، دون غنة.", image: "p19_2" },
  { id: "mim", char: "م", name: "الميم", makhrajId: "bayn-shafatayn", test: "أَمْ", example: "مَوْعِدُهُم", detail: "بانطباق الشفتين، ويصاحب ذلك غنة من الخيشوم.", image: "p19_1" },
];

export const regionById = (id: RegionId) => REGIONS.find((r) => r.id === id)!;
export const makhrajById = (id: string) => MAKHARIJ.find((m) => m.id === id)!;
export const letterById = (id: string) => LETTERS.find((l) => l.id === id)!;
export const regionOfLetter = (l: Letter) => regionById(makhrajById(l.makhrajId).region);
export const makharijOfRegion = (id: RegionId) => MAKHARIJ.filter((m) => m.region === id);
export const lettersOfRegion = (id: RegionId) =>
  LETTERS.filter((l) => makhrajById(l.makhrajId).region === id);

/** Tailwind classes for each region, kept together so they stay statically discoverable. */
export const REGION_STYLES: Record<
  RegionId,
  { solid: string; soft: string; text: string; border: string; ring: string }
> = {
  jawf: { solid: "bg-jawf text-on-region", soft: "bg-jawf-soft", text: "text-jawf", border: "border-jawf", ring: "ring-jawf" },
  halq: { solid: "bg-halq text-on-region", soft: "bg-halq-soft", text: "text-halq", border: "border-halq", ring: "ring-halq" },
  lisan: { solid: "bg-lisan text-on-region", soft: "bg-lisan-soft", text: "text-lisan", border: "border-lisan", ring: "ring-lisan" },
  shafatan: { solid: "bg-shafatan text-on-region", soft: "bg-shafatan-soft", text: "text-shafatan", border: "border-shafatan", ring: "ring-shafatan" },
  khayshum: { solid: "bg-khayshum text-on-region", soft: "bg-khayshum-soft", text: "text-khayshum", border: "border-khayshum", ring: "ring-khayshum" },
};
