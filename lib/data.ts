
export type Lang='en'|'ur';
export const T:Record<Lang,Record<string,string>>={
en:{brand:"Islam Map",title:"A map of Islam, from the beginning",sub:"For anyone who wants to understand Islam from the ground up: the Quran, the prophets, the life of the Prophet ﷺ, hadith, history and scholars, connected in one clear picture.",wip:"Skeleton: content is being built and sourced",
mapH:"The whole map",mapP:"Tap any part to see what it will hold and how it links to the others. Everything connects: nothing here stands alone.",center:"Islam",
tlH:"The big picture: a timeline",tlP:"From the first prophets to today. Later, each stop opens into its own story: why it happened, what it was like to be there, and what followed.",tlNote:"Preview only. Dates are the commonly cited ones and will be sourced and reviewed before launch. Sunni and Shia accounts differ on some events; the full version will show both.",
prH:"The prophets: a tree (preview)",prP:"Twenty-five prophets are named in the Quran. The full tree will show how they are related, when they lived, and where their stories appear in the Quran.",prNote:"Sample of the layout only. The full tree needs careful sourcing from the Quran and classical scholars.",
rulH:"How we keep it trustworthy",rulP:"Many people feel Islam is explained to them through arguments. This site tries to show the sources instead.",
roadH:"What gets built, in order",roadP:"We start with the skeleton and fill it in one section at a time.",
foot:"Learning aid, not a source of religious rulings. For rulings, ask a qualified scholar. Content will be reviewed by scholars before the public launch.",
you:"You will find",links:"Connected to",soon:"Planned",open:"Skeleton ready"},
ur:{brand:"اسلام کا نقشہ",title:"اسلام کا نقشہ، شروع سے",sub:"ہر اس شخص کے لیے جو اسلام کو بنیاد سے سمجھنا چاہتا ہے: قرآن، انبیاء، سیرتِ نبی ﷺ، حدیث، تاریخ اور علماء، سب ایک واضح تصویر میں جڑے ہوئے۔",wip:"ابتدائی ڈھانچہ: مواد تیار اور مستند کیا جا رہا ہے",
mapH:"پورا نقشہ",mapP:"کسی بھی حصے پر ٹیپ کریں تاکہ دیکھ سکیں اس میں کیا ہو گا اور یہ دوسروں سے کیسے جڑا ہے۔ سب کچھ آپس میں جڑا ہوا ہے۔",center:"اسلام",
tlH:"بڑی تصویر: ایک ٹائم لائن",tlP:"ابتدائی انبیاء سے آج تک۔ آگے چل کر ہر پڑاؤ اپنی کہانی کھولے گا: کیوں ہوا، اس وقت کیسا ماحول تھا اور اس کے بعد کیا ہوا۔",tlNote:"صرف نمونہ۔ تاریخیں عام طور پر بیان کی جانے والی ہیں اور اجرا سے پہلے ان کے حوالے اور جائزہ مکمل کیا جائے گا۔ بعض واقعات میں سنی اور شیعہ روایات مختلف ہیں؛ مکمل ورژن میں دونوں دکھائی جائیں گی۔",
prH:"انبیاء کا شجرہ (نمونہ)",prP:"قرآن میں پچیس انبیاء کے نام آئے ہیں۔ مکمل شجرے میں ان کا باہمی تعلق، زمانہ اور قرآن میں ان کے قصوں کے مقامات دکھائے جائیں گے۔",prNote:"یہ صرف ترتیب کا نمونہ ہے۔ مکمل شجرے کے لیے قرآن اور کلاسیکی علماء سے احتیاط کے ساتھ حوالہ لینا ضروری ہے۔",
rulH:"اعتبار کیسے قائم رکھا جائے گا",rulP:"بہت سے لوگوں کو اسلام بحثوں کے ذریعے سمجھایا جاتا ہے۔ یہ سائٹ بحث کے بجائے مآخذ دکھانے کی کوشش کرتی ہے۔",
roadH:"کیا کب بنے گا",roadP:"ہم ڈھانچے سے شروع کرتے ہیں اور ایک ایک حصہ بھرتے جاتے ہیں۔",
foot:"یہ سیکھنے کا ذریعہ ہے، فتوے کا ماخذ نہیں۔ شرعی مسائل کے لیے مستند عالم سے رجوع کریں۔ عوامی اجرا سے پہلے علماء مواد کا جائزہ لیں گے۔",
you:"آپ کو کیا ملے گا",links:"ان سے جڑا ہوا",soon:"منصوبہ بند",open:"ڈھانچہ تیار"}
};
export const N=[
{id:"quran",en:"Quran",ur:"قرآن",d:{en:"The word of Allah. Verse, Urdu and English translation, and tafseer side by side.",ur:"اللہ کا کلام۔ آیت، اردو و انگریزی ترجمہ اور تفسیر ساتھ ساتھ۔"},
 f:{en:["Read by surah with Urdu and English translation","Context of revelation for each passage","Search by topic, prophet or event"],ur:["سورت وار مطالعہ، اردو اور انگریزی ترجمے کے ساتھ","ہر حصے کا پس منظرِ نزول","موضوع، نبی یا واقعے کے لحاظ سے تلاش"]},l:["tafseer","prophets","hadith"]},
{id:"prophets",en:"Prophets",ur:"انبیاء",d:{en:"From Adam to Muhammad ﷺ: the tree of prophets, their stories and where the Quran mentions them.",ur:"آدمؑ سے محمد ﷺ تک: نبیوں کا شجرہ، ان کے قصے اور قرآن میں ان کا ذکر۔"},
 f:{en:["Family tree and order of the prophets","Each story with its Quran references","Their message and their people"],ur:["انبیاء کا شجرہ اور ترتیب","ہر قصہ قرآنی حوالوں کے ساتھ","ان کا پیغام اور ان کی قومیں"]},l:["quran","seerah"]},
{id:"seerah",en:"Seerah",ur:"سیرتِ نبی ﷺ",d:{en:"The life of the Prophet ﷺ on a map and timeline: what happened, why, and what it was like to be there.",ur:"نبی ﷺ کی زندگی نقشے اور ترتیبِ واقعات کے ساتھ: کیا ہوا، کیوں ہوا، اور اس وقت کیسا ماحول تھا۔"},
 f:{en:["Makkah, Madinah and the journeys between them","The battles: causes, events, outcomes","Daily life and society of the time"],ur:["مکہ، مدینہ اور ان کے درمیان سفر","غزوات: اسباب، واقعات، نتائج","اس دور کی روزمرہ زندگی اور معاشرہ"]},l:["hadith","history","quran"]},
{id:"hadith",en:"Hadith",ur:"حدیث",d:{en:"Hadith collections with narrator chains and the grading given by named scholars, so you can see what is authentic and why.",ur:"حدیث کی کتابیں، راویوں کی سند، اور نامور علماء کی دی ہوئی درجہ بندی، تاکہ معلوم ہو کیا مستند ہے اور کیوں۔"},
 f:{en:["Sahih al-Bukhari, Sahih Muslim and other collections","Grade shown with who gave it (sahih, hasan, daif, mawdu)","Where scholars differ, both views are shown"],ur:["صحیح بخاری، صحیح مسلم اور دیگر مجموعے","درجہ اور اس کے دینے والے عالم کا نام (صحیح، حسن، ضعیف، موضوع)","جہاں علماء میں اختلاف ہے وہاں دونوں رائے"]},l:["seerah","scholars"]},
{id:"tafseer",en:"Tafseer",ur:"تفسیر",d:{en:"Explanation of the Quran from classical commentators, with the reasons behind each revelation.",ur:"کلاسیکی مفسرین کی روشنی میں قرآن کی تشریح، شانِ نزول کے ساتھ۔"},
 f:{en:["Verse-by-verse commentary","Which commentator said what","Simple summary before the detail"],ur:["آیت بہ آیت تفسیر","کس مفسر نے کیا کہا","تفصیل سے پہلے آسان خلاصہ"]},l:["quran","scholars"]},
{id:"history",en:"History",ur:"تاریخ",d:{en:"From the rightly guided caliphs to today: events, causes and consequences, including Karbala and the major wars.",ur:"خلفائے راشدین سے آج تک: واقعات، اسباب اور نتائج، جن میں کربلا اور بڑی جنگیں شامل ہیں۔"},
 f:{en:["Caliphates and dynasties on one timeline","Why each major event happened","How it shaped the Muslim world after it"],ur:["خلافتیں اور سلطنتیں ایک ٹائم لائن پر","ہر بڑے واقعے کا سبب","بعد کی مسلم دنیا پر اس کا اثر"]},l:["seerah","sects","scholars"]},
{id:"sects",en:"Schools & Sects",ur:"مکاتبِ فکر",d:{en:"How the schools of law and the sects formed. What is agreed is shown first; what is disputed is shown with each side's own sources.",ur:"فقہی مکاتب اور فرقے کیسے بنے۔ پہلے متفق علیہ باتیں، پھر اختلافی باتیں ہر فریق کے اپنے مآخذ کے ساتھ۔"},
 f:{en:["Sunni, Shia and others: origins, in their own words","Four Sunni schools and Jafari fiqh, compared","Where they agree, where they differ, and why"],ur:["سنی، شیعہ اور دیگر: آغاز، انہی کے اپنے الفاظ میں","چار سنی فقہی مکاتب اور فقہ جعفریہ کا موازنہ","کہاں اتفاق ہے، کہاں اختلاف، اور کیوں"]},l:["history","scholars"]},
{id:"scholars",en:"Scholars",ur:"علماء",d:{en:"The imams, hadith masters and commentators: who they were, when they lived, who taught whom.",ur:"ائمہ، محدثین اور مفسرین: کون تھے، کب ہوئے، کس نے کس سے پڑھا۔"},
 f:{en:["Short biography and era of each scholar","Teacher and student links","Their major works"],ur:["ہر عالم کا مختصر تعارف اور زمانہ","استاد اور شاگرد کے تعلقات","ان کی اہم کتب"]},l:["hadith","tafseer","sects","history"]}
];
export const TL=[
{y:{en:"Earliest era",ur:"ابتدائی دور"},t:{en:"Adam and the first prophets",ur:"آدمؑ اور ابتدائی انبیاء"}},
{y:{en:"Before the Prophet ﷺ",ur:"نبی ﷺ سے پہلے"},t:{en:"Nuh, Ibrahim, Musa, Isa and others",ur:"نوحؑ، ابراہیمؑ، موسیٰؑ، عیسیٰؑ اور دیگر"}},
{y:{en:"c. 570 CE",ur:"تقریباً 570 عیسوی"},t:{en:"Birth of the Prophet ﷺ in Makkah",ur:"مکہ میں ولادتِ نبی ﷺ"}},
{y:{en:"c. 610 CE",ur:"تقریباً 610 عیسوی"},t:{en:"First revelation",ur:"پہلی وحی"}},
{y:{en:"622 CE",ur:"622 عیسوی"},t:{en:"Hijra to Madinah",ur:"ہجرتِ مدینہ"}},
{y:{en:"632 CE",ur:"632 عیسوی"},t:{en:"Passing of the Prophet ﷺ",ur:"وفاتِ نبی ﷺ"}},
{y:{en:"632 to 661 CE",ur:"632 تا 661 عیسوی"},t:{en:"The rightly guided caliphs",ur:"خلفائے راشدین"}},
{y:{en:"680 CE",ur:"680 عیسوی"},t:{en:"Karbala",ur:"کربلا"}},
{y:{en:"750 CE",ur:"750 عیسوی"},t:{en:"Abbasids replace the Umayyads",ur:"عباسیوں کا اموی خلافت کی جگہ لینا"}},
{y:{en:"1258 CE",ur:"1258 عیسوی"},t:{en:"Mongols take Baghdad",ur:"منگولوں کا بغداد پر قبضہ"}},
{y:{en:"1924 CE",ur:"1924 عیسوی"},t:{en:"Ottoman caliphate abolished",ur:"عثمانی خلافت کا خاتمہ"}}
];
export const PR={en:{
a:"Line of Ibrahim ؑ",ia:["Ibrahim","Ismail","…","Muhammad ﷺ"],ib:["Ibrahim","Ishaq","Yaqub","Yusuf"],lb:"Another branch from Ibrahim",lc:"Before Ibrahim",ic:["Adam","Idris","Nuh","Hud","Salih"]},
ur:{a:"ابراہیمؑ کا سلسلہ",ia:["ابراہیم","اسماعیل","…","محمد ﷺ"],ib:["ابراہیم","اسحاق","یعقوب","یوسف"],lb:"ابراہیمؑ سے دوسری شاخ",lc:"ابراہیمؑ سے پہلے",ic:["آدم","ادریس","نوح","ہود","صالح"]}};
export const RULES={en:[
["1","Sources, not opinion","Quran text and translation, hadith and tafseer come from established open collections. Nothing is written from memory."],
["2","Show who said what","A hadith grade always shows the scholar who gave it. Where scholars differ, both views appear."],
["3","Agreed first, disputed second","Shared history is told once. Where Sunni and Shia accounts differ, each is given in its own sources, side by side."],
["4","Reviewed by scholars","Qualified scholars check the content before anything goes live, and corrections are welcome."]],
ur:[
["1","مآخذ، رائے نہیں","قرآن کا متن و ترجمہ، حدیث اور تفسیر معتبر کھلے ذخیروں سے لی جائیں گی۔ کچھ بھی یادداشت سے نہیں لکھا جائے گا۔"],
["2","کس نے کیا کہا، واضح ہو","حدیث کے درجے کے ساتھ ہمیشہ دینے والے عالم کا نام ہو گا۔ جہاں علماء میں اختلاف ہے وہاں دونوں رائے دکھائی جائیں گی۔"],
["3","پہلے متفق علیہ، پھر اختلافی","مشترک تاریخ ایک بار بیان ہو گی۔ جہاں سنی اور شیعہ روایات مختلف ہیں وہاں ہر ایک اپنے مآخذ کے ساتھ برابر برابر دکھائی جائے گی۔"],
["4","علماء کا جائزہ","اجرا سے پہلے مستند علماء مواد دیکھیں گے، اور اصلاح کا خیر مقدم ہو گا۔"]]};
export const ROAD={en:[
["Phase 1","Skeleton and map (this page)","Open"],["Phase 2","Prophets tree and timeline","Planned"],["Phase 3","Seerah on a map","Planned"],
["Phase 4","Quran and tafseer reader","Planned"],["Phase 5","Hadith library with gradings","Planned"],["Phase 6","History, schools and scholars","Planned"]],
ur:[
["مرحلہ 1","ڈھانچہ اور نقشہ (یہی صفحہ)","تیار"],["مرحلہ 2","انبیاء کا شجرہ اور ٹائم لائن","منصوبہ بند"],["مرحلہ 3","نقشے پر سیرت","منصوبہ بند"],
["مرحلہ 4","قرآن اور تفسیر ریڈر","منصوبہ بند"],["مرحلہ 5","درجہ بندی کے ساتھ حدیث لائبریری","منصوبہ بند"],["مرحلہ 6","تاریخ، مکاتبِ فکر اور علماء","منصوبہ بند"]]};

