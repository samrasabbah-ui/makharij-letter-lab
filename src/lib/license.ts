export const RESOURCE = {
  name: "مورد مخارج الحروف التفاعلي – الصف التاسع",
  author: "سمراء صباح",
  subject: "التربية الإسلامية – التلاوة والتجويد",
  grade: "التاسع الأساسي",
  curriculum: "المنهاج الفلسطيني",
  type: "مورد تعليمي رقمي تفاعلي مفتوح",
  citation:
    "سمراء صباح. (2026). مورد مخارج الحروف التفاعلي – الصف التاسع. مورد تعليمي رقمي تفاعلي مفتوح، وفق رخصة المشاع الإبداعي CC BY-SA 4.0.",
} as const;

export const CONTENT_LICENSE = {
  shortName: "CC BY-SA 4.0",
  name: "Creative Commons Attribution-ShareAlike 4.0 International",
  arabicName: "النسبة إلى المؤلف — المشاركة بالمثل 4.0 دولي",
  url: "https://creativecommons.org/licenses/by-sa/4.0/",
  badgeUrl: "https://mirrors.creativecommons.org/presskit/buttons/88x31/svg/by-sa.svg",
  permissions: [
    "استخدام المحتوى التعليمي الأصلي ونسخه.",
    "تعديله وترجمته وإعادة توزيعه.",
    "الاستخدام التجاري ضمن شروط الرخصة.",
  ],
  conditions: [
    "نسب العمل إلى صاحبته: سمراء صباح.",
    "ذكر رابط الرخصة.",
    "توضيح أي تعديلات أُجريت على العمل.",
    "نشر الأعمال المشتقة بالترخيص نفسه.",
  ],
} as const;

export const AI_DISCLOSURE = {
  toolName: "Lovable",
  toolUrl: "https://lovable.dev/",
  privacyUrl: "https://lovable.dev/privacy",
  paragraphs: [
    "تم تصميم وتطوير هذا الموقع التعليمي التفاعلي بمساعدة أداة الذكاء الاصطناعي Lovable، التي استُخدمت للمساعدة في بناء الواجهة الرقمية وتنفيذ المكونات والوظائف التفاعلية للموقع.",
    "وقد تولت المعلمة سمراء صباح إعداد فكرة المورد التعليمي وتحديد أهدافه ومحتواه والإشراف على تطويره ومراجعته.",
    "ويأتي استخدام أدوات الذكاء الاصطناعي في إطار توظيف التقنيات الحديثة في تطوير الموارد التعليمية الرقمية.",
  ],
} as const;

export const AUDIO_SOURCE = {
  channelName: "تجميع مخارج الحروف",
  url: "https://t.me/CollectionOfAriculationpoints",
  coveredByContentLicense: false,
} as const;

export const CODE_LICENSE = {
  shortName: "AGPL-3.0",
  name: "GNU Affero General Public License v3.0",
  url: "https://www.gnu.org/licenses/agpl-3.0.html",
  badgeUrl: "https://upload.wikimedia.org/wikipedia/commons/0/06/AGPLv3_Logo.svg",
  repositoryPublished: false,
} as const;
