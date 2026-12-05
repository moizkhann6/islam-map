import raw from "@/content/prophets.json";
import type { Lang } from "@/lib/data";

type Bi = { en: string; ur: string };
export type Source = { title: string; url: string };
export type Item = {
  text: Bi;
  basis: "quran" | "hadith" | "scripture" | "tradition";
  refs?: string[];
  source?: Source;
  grade?: Bi;
  kind?: "hardship" | "gratitude" | "forgiveness" | "guidance";
};
export const SECTIONS = ["sent","accomplished","abilities","duas","teachings","conflicts","companions","life","death","significance"] as const;
export type Section = (typeof SECTIONS)[number];

export type Rich = {
  profile?: Record<Section, Item[]>;
  basis: Source[];
  surahs?: number[];
  place?: { text: Bi; refs: string[] };
  story: { title: Bi; text: Bi; refs: string[] }[];
  lessons: { text: Bi; refs: string[]; source: Source }[];
  differences: { text: Bi; source: Source }[];
};
export type Prophet = {
  id: string;
  name: { en: string; ur: string; ar: string };
  refs: string[];
  summary: Bi;
  notes: { text: Bi; source: Source }[];
  rich?: Rich;
};
export type Group = { id: string; title: Bi; note: Bi; members: string[] };
export type Relation = {
  type: string;
  from: string;
  to: string;
  basis: "quran" | "tradition";
  ref?: string;
  source?: Source;
};

export const prophetData = raw as unknown as {
  status: string;
  groups: Group[];
  prophets: Prophet[];
  relations: Relation[];
};

export const prophetById = Object.fromEntries(prophetData.prophets.map((p) => [p.id, p]));

export function quranUrl(ref: string) {
  const [s, a] = ref.split(":");
  return `https://quran.com/${s}/${a}`;
}

export const U: Record<Lang, Record<string, string>> = {
  en: {
    back: "All prophets",
    title: "The prophets named in the Quran",
    intro:
      "Twenty-five prophets are named in the Quran. Every entry below links to the verses it is based on. Anything that comes from tradition rather than the Quran is marked and given its source.",
    draft: "Draft: pending review by qualified scholars",
    families: "Family links",
    familiesNote: "Each link shows whether the Quran states it or tradition reports it.",
    quran: "Stated in the Quran",
    tradition: "Reported by tradition",
    inQuran: "In the Quran",
    story: "The story, step by step",
    storyNote: "Each step is only what the verses say. Open a step to read the verses.",
    openVerses: "Read the verses",
    lessons: "What the text brings out",
    lessonsNote: "Themes drawn from the text, with the source that draws them. They are reflections, not rulings.",
    differ: "Where scholars differ",
    readIt: "Read it in the Quran",
    surah: "Surah",
    place: "Place",
    basis: "How we know: outline based on",
    prev: "Previous",
    next: "Next",
    translator: "Urdu translation",
    modeTimeline: "Timeline",
    modeParagraphs: "Paragraphs",
    profileTitle: "His life, in full",
    profileNote: "Everything here is labelled by where it comes from: the Quran, hadith (with grading), earlier scripture, or tradition.",
    notStated: "The sources we used do not say.",
    sec_sent: "Why he was sent",
    sec_accomplished: "What he accomplished",
    sec_abilities: "Abilities and gifts",
    sec_duas: "His duas, in hardship and in ease",
    sec_teachings: "What he taught",
    sec_conflicts: "Conflicts and battles",
    sec_companions: "Companions and family",
    sec_life: "His life",
    sec_death: "His death and resting place",
    sec_significance: "His significance",
    b_quran: "Quran",
    b_hadith: "Hadith",
    b_scripture: "Earlier scripture",
    b_tradition: "Tradition",
    grade: "Grading",
    k_hardship: "In hardship",
    k_gratitude: "In gratitude",
    k_forgiveness: "Seeking forgiveness",
    k_guidance: "Seeking guidance",
    verses: "The verses",
    verseCredit: "Arabic text and Urdu translation provided by Quran Foundation (Quran.com).",
    relations: "Family and connections",
    notes: "From scholars and tradition",
    source: "Source",
    readVerse: "Read on Quran.com",
    father_of: "is the father of",
    brother_of: "is the brother of",
    heir_of: "inherited from",
    delivered_with: "was delivered together with",
    came_before: "came before",
    nephew_of: "was the nephew of",
    ancestor_of: "is an ancestor of",
    sourcesNote: "Names: Wikipedia, Prophets and messengers in Islam. Verses: Quran.com.",
  },
  ur: {
    back: "تمام انبیاء",
    title: "قرآن میں مذکور انبیاء",
    intro:
      "قرآن میں پچیس انبیاء کے نام آئے ہیں۔ ہر اندراج ان آیات سے جڑا ہے جن پر وہ مبنی ہے۔ جو بات قرآن کے بجائے روایت سے ہے اس پر نشان ہے اور اس کا ماخذ دیا گیا ہے۔",
    draft: "مسودہ: مستند علماء کے جائزے کا منتظر",
    families: "خاندانی تعلقات",
    familiesNote: "ہر تعلق کے ساتھ لکھا ہے کہ وہ قرآن میں مذکور ہے یا روایت میں۔",
    quran: "قرآن میں مذکور",
    tradition: "روایت میں مذکور",
    inQuran: "قرآن میں",
    story: "کہانی، مرحلہ وار",
    storyNote: "ہر مرحلے میں صرف وہی ہے جو آیات بتاتی ہیں۔ آیات پڑھنے کے لیے مرحلہ کھولیں۔",
    openVerses: "آیات پڑھیں",
    lessons: "متن سے نمایاں ہونے والے پہلو",
    lessonsNote: "متن سے اخذ کیے گئے موضوعات، ساتھ اس ماخذ کے جس نے انہیں بیان کیا۔ یہ تاثرات ہیں، فتویٰ نہیں۔",
    differ: "جہاں علماء میں اختلاف ہے",
    readIt: "قرآن میں پڑھیں",
    surah: "سورت",
    place: "مقام",
    basis: "ہم کیسے جانتے ہیں: خاکہ اس پر مبنی ہے",
    prev: "پچھلا",
    next: "اگلا",
    translator: "اردو ترجمہ",
    modeTimeline: "ٹائم لائن",
    modeParagraphs: "عبارت",
    profileTitle: "ان کی پوری زندگی",
    profileNote: "یہاں ہر بات پر لکھا ہے کہ وہ کہاں سے ہے: قرآن، حدیث (درجے کے ساتھ)، سابقہ آسمانی کتاب، یا روایت۔",
    notStated: "ہمارے استعمال کردہ ماخذ اس بارے میں کچھ نہیں بتاتے۔",
    sec_sent: "کیوں بھیجے گئے",
    sec_accomplished: "کیا کارنامے انجام دیے",
    sec_abilities: "صلاحیتیں اور عطائیں",
    sec_duas: "ان کی دعائیں، سختی میں اور آسانی میں",
    sec_teachings: "ان کی تعلیمات",
    sec_conflicts: "جنگیں اور کشمکش",
    sec_companions: "ساتھی اور خاندان",
    sec_life: "ان کی زندگی",
    sec_death: "وفات اور مدفن",
    sec_significance: "ان کی اہمیت",
    b_quran: "قرآن",
    b_hadith: "حدیث",
    b_scripture: "سابقہ آسمانی کتاب",
    b_tradition: "روایت",
    grade: "درجہ",
    k_hardship: "سختی میں",
    k_gratitude: "شکر میں",
    k_forgiveness: "مغفرت کے لیے",
    k_guidance: "رہنمائی کے لیے",
    verses: "آیات",
    verseCredit: "عربی متن اور ترجمہ Quran Foundation (Quran.com) کی طرف سے۔",
    relations: "خاندان اور تعلقات",
    notes: "علماء اور روایت سے",
    source: "ماخذ",
    readVerse: "Quran.com پر پڑھیں",
    father_of: "کے والد ہیں",
    brother_of: "کے بھائی ہیں",
    heir_of: "کے وارث ہوئے",
    delivered_with: "کے ساتھ نجات پائی",
    came_before: "سے پہلے آئے",
    nephew_of: "کے بھتیجے تھے",
    ancestor_of: "کے جدِ امجد ہیں",
    sourcesNote: "نام: وکی پیڈیا، Prophets and messengers in Islam۔ آیات: Quran.com۔",
  },
};

export const order = prophetData.groups.flatMap((g) => g.members);

export function neighbours(id: string) {
  const i = order.indexOf(id);
  return { prev: i > 0 ? order[i - 1] : null, next: i < order.length - 1 ? order[i + 1] : null };
}

export function allRefs(p: Prophet): string[] {
  const set = new Set(p.refs);
  p.rich?.story.forEach((s) => s.refs.forEach((r) => set.add(r)));
  if (p.rich?.profile) for (const sec of SECTIONS) p.rich.profile[sec].forEach((it) => it.refs?.forEach((r) => set.add(r)));
  return [...set];
}
