import raw from "@/content/prophets.json";
import type { Lang } from "@/lib/data";

type Bi = { en: string; ur: string };
export type Source = { title: string; url: string };
export type Prophet = {
  id: string;
  name: { en: string; ur: string; ar: string };
  refs: string[];
  summary: Bi;
  notes: { text: Bi; source: Source }[];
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
    verses: "The verses",
    verseCredit: "Arabic text and translation provided by Quran Foundation (Quran.com).",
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
