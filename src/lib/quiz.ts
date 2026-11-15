import {
  LETTERS,
  MAKHARIJ,
  REGIONS,
  makhrajById,
  regionOfLetter,
  type Letter,
} from "./makharij";

export type QuizQuestion = {
  id: string;
  prompt: string;
  big?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

type Rand = () => number;

export function shuffle<T>(items: T[], rand: Rand = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

function withOptions(correct: string, distractors: string[], rand: Rand) {
  const unique = Array.from(new Set(distractors.filter((d) => d !== correct)));
  const options = shuffle([correct, ...shuffle(unique, rand).slice(0, 3)], rand);
  return { options, correctIndex: options.indexOf(correct) };
}

export function regionQuestion(letter: Letter, rand: Rand = Math.random): QuizQuestion {
  const region = regionOfLetter(letter);
  const { options, correctIndex } = withOptions(
    region.name,
    REGIONS.map((r) => r.name),
    rand,
  );
  return {
    id: `region-${letter.id}`,
    prompt: `من أيّ مخرج رئيس يخرج حرف ${letter.name}؟`,
    big: letter.char,
    options,
    correctIndex,
    explanation: `${letter.name} يخرج من ${region.name}: ${makhrajById(letter.makhrajId).place}.`,
  };
}

export function makhrajQuestion(letter: Letter, rand: Rand = Math.random): QuizQuestion {
  const m = makhrajById(letter.makhrajId);
  const { options, correctIndex } = withOptions(
    m.place,
    MAKHARIJ.filter((x) => x.id !== m.id && x.letterIds.length > 0).map((x) => x.place),
    rand,
  );
  return {
    id: `makhraj-${letter.id}`,
    prompt: `ما المخرج الدقيق لحرف ${letter.name}؟`,
    big: letter.char,
    options,
    correctIndex,
    explanation: `${letter.name}: ${letter.detail}`,
  };
}


const CONCEPT_BANK: { id: string; prompt: string; correct: string; wrong: string[]; explanation: string }[] = [
  {
    id: "c-def",
    prompt: "ما تعريف المخرج؟",
    correct: "محل خروج الحرف حيث ينقطع عنده الصوت",
    wrong: ["صفة تلازم الحرف عند النطق به", "مقدار مد الصوت بحرف المد", "اهتزاز الحرف الساكن عند نطقه"],
    explanation: "المخرج: محل خروج الحرف حيث ينقطع عنده الصوت.",
  },
  {
    id: "c-how",
    prompt: "كيف نعرف مخرج الحرف (غير المدي)؟",
    correct: "ننطقه ساكنًا أو مشددًا بعد همزة متحركة",
    wrong: ["ننطقه متحركًا بالفتح وحده", "نمدّه مقدار حركتين", "ننطقه بعد حرف مد"],
    explanation: "ننطق الحرف ساكنًا أو مشددًا بعد همزة، فحيث ينقطع الصوت يكون المخرج، مثل: أَبْ.",
  },
  {
    id: "c-count",
    prompt: "كم عدد مخارج الحروف على المذهب المختار؟",
    correct: "سبعة عشر مخرجًا",
    wrong: ["خمسة مخارج", "أربعة عشر مخرجًا", "ثمانية وعشرون مخرجًا"],
    explanation: "مخارج الحروف ١٧ مخرجًا تقع في ٥ مواضع رئيسة.",
  },
  {
    id: "c-main",
    prompt: "كم عدد المخارج الرئيسة (العامّة)؟",
    correct: "خمسة",
    wrong: ["ثلاثة", "سبعة عشر", "عشرة"],
    explanation: "الجوف، والحلق، واللسان، والشفتان، والخيشوم.",
  },
  {
    id: "c-muqaddar",
    prompt: "أيّ المخارج الآتية مخرج مقدّر؟",
    correct: "الجوف",
    wrong: ["الحلق", "اللسان", "الشفتان"],
    explanation: "الجوف والخيشوم مخرجان مقدّران لا يعتمدان على جزء معين.",
  },
  {
    id: "c-khayshum",
    prompt: "ماذا يخرج من الخيشوم؟",
    correct: "الغنّة المصاحبة للنون والميم",
    wrong: ["حروف المد", "الحروف الحلقية", "حروف الصفير"],
    explanation: "الخيشوم ليس مخرجًا للأحرف، بل هو مخرج للغنّة.",
  },
  {
    id: "c-lisan",
    prompt: "كم مخرجًا في اللسان، ولكم حرفًا؟",
    correct: "عشرة مخارج لثمانية عشر حرفًا",
    wrong: ["ثلاثة مخارج لستة أحرف", "خمسة مخارج لأحد عشر حرفًا", "مخرجان لأربعة أحرف"],
    explanation: "اللسان فيه عشرة مخارج لثمانية عشر حرفًا.",
  },
  {
    id: "c-halq",
    prompt: "كم مخرجًا في الحلق؟",
    correct: "ثلاثة مخارج لستة أحرف",
    wrong: ["مخرج واحد لثلاثة أحرف", "مخرجان لأربعة أحرف", "عشرة مخارج"],
    explanation: "أقصى الحلق (ء، هـ)، ووسطه (ع، ح)، وأدناه (غ، خ).",
  },
  {
    id: "c-ba-mim",
    prompt: "ما الذي يفرّق بين الباء والميم مع أن كليهما بانطباق الشفتين؟",
    correct: "الميم تصاحبها غنّة من الخيشوم",
    wrong: ["الباء تخرج من الجوف", "الميم تخرج من باطن الشفة السفلى", "لا فرق بينهما"],
    explanation: "الميم بانطباق الشفتين مع غنة، والباء بانطباقهما دون غنة.",
  },
  {
    id: "c-hawaiya",
    prompt: "لماذا سُمّيت أحرف المد بالأحرف الهوائية؟",
    correct: "لأنها لا تستقر في مكان محدد ينقطع عنده الصوت",
    wrong: ["لأنها تخرج من الأنف", "لأنها حروف قلقلة", "لأنها تخرج بانطباق الشفتين"],
    explanation: "حروف المد تنتهي بانتهاء الهواء.",
  },
  {
    id: "c-ghunna-akmal",
    prompt: "متى تكون الغنّة في أكمل مراتبها؟",
    correct: "في النون والميم المشددتين أو المدغمتين",
    wrong: ["في النون والميم المتحركتين", "في النون والميم الساكنتين المظهرتين", "في حروف المد"],
    explanation: "أكمل ما تكون في المشدد والمدغم، ثم المخفى، ثم الساكن المظهر، ثم المتحرك.",
  },
  {
    id: "c-dhalaq",
    prompt: "ما الحروف الذَّلَقية؟",
    correct: "اللام والنون والراء",
    wrong: ["الصاد والسين والزاي", "الجيم والشين والياء", "الطاء والدال والتاء"],
    explanation: "تُسمّى (ل، ن، ر) بالحروف الذلقية لخروجها من طرف اللسان.",
  },
];

export function conceptQuestions(rand: Rand = Math.random): QuizQuestion[] {
  return CONCEPT_BANK.map((c) => {
    const options = shuffle([c.correct, ...c.wrong], rand);
    return {
      id: c.id,
      prompt: c.prompt,
      options,
      correctIndex: options.indexOf(c.correct),
      explanation: c.explanation,
    };
  });
}

/** A mixed quiz: about half letter questions, half concept questions from the lessons. */
export function buildQuiz(count = 10, rand: Rand = Math.random): QuizQuestion[] {
  const letters = shuffle(LETTERS, rand);
  const letterQs = letters.slice(0, Math.ceil(count / 2)).map((l, i) =>
    i % 2 === 0 ? regionQuestion(l, rand) : makhrajQuestion(l, rand),
  );
  const concept = shuffle(conceptQuestions(rand), rand).slice(0, count - letterQs.length);
  return shuffle([...letterQs, ...concept], rand);
}

/** Main region a letter belongs to — used by the sorting game. */
export function isCorrectRegion(letterId: string, regionId: string) {
  const l = LETTERS.find((x) => x.id === letterId);
  return !!l && regionOfLetter(l).id === regionId;
}
