import { CATEGORIES_PART_A } from './categoriesPartA';
import { CATEGORIES_PART_B } from './categoriesPartB';
import { Category, CategorySeed, PromptItem } from '../types';
import { BAZAAR_CONFIG } from '../utils/bazaar';

const ALL_SEEDS: CategorySeed[] = [...CATEGORIES_PART_A, ...CATEGORIES_PART_B];

// Product specification: exactly 30 categories, 45 prompts in each category.
const SUPPLEMENTAL_TASKS: CategorySeed['tasks'] = [
  ['تحلیل نیاز مخاطب و مسئله اصلی', 'نیاز واقعی مخاطب را دقیق شناسایی کنید', 'تحلیل مسئله، نیازهای آشکار و پنهان و پیشنهادهای عملی', ['موضوع یا خدمت', 'مخاطب هدف', 'مسئله اصلی']],
  ['تدوین راهبرد مرحله‌به‌مرحله', 'از هدف تا اجرای قابل اندازه‌گیری', 'راهبرد اجرایی در چند مرحله با خروجی مشخص هر مرحله', ['هدف نهایی', 'منابع موجود', 'محدودیت‌ها']],
  ['طراحی چک‌لیست اجرایی', 'هیچ مرحله مهمی از قلم نیفتد', 'چک‌لیست اولویت‌بندی‌شده پیش از اجرا، حین اجرا و پس از آن', ['نوع فعالیت', 'سطح پیچیدگی', 'نتیجه مطلوب']],
  ['تهیه برنامه عملیاتی ۳۰ روزه', 'یک برنامه واقع‌بینانه و قابل پیگیری', 'تقویم ۳۰ روزه با اقدام روزانه، زمان و معیار موفقیت', ['هدف ماهانه', 'زمان روزانه', 'امکانات']],
  ['ارزیابی کیفیت و اصلاح خروجی', 'نقاط ضعف را پیدا و برطرف کنید', 'معیارهای ارزیابی، ایرادهای محتمل و نسخه اصلاح‌شده', ['نمونه خروجی', 'استاندارد کیفیت', 'مخاطب']],
  ['تحلیل نمونه‌ها و الگوهای موفق', 'از نمونه‌های معتبر درس بگیرید', 'تحلیل چند الگوی موفق و استخراج اصول قابل اقتباس', ['حوزه فعالیت', 'نمونه‌های مرجع', 'هدف تحلیل']],
  ['تعیین شاخص‌های سنجش عملکرد', 'پیشرفت را با عدد و معیار بسنجید', 'شاخص‌های کلیدی، روش اندازه‌گیری و بازه گزارش‌دهی', ['هدف', 'وضعیت فعلی', 'بازه زمانی']],
  ['شناسایی ریسک‌ها و راهکارهای پیشگیری', 'برای چالش‌ها از قبل آماده باشید', 'جدول ریسک، احتمال، اثر و اقدام پیشگیرانه', ['پروژه یا فعالیت', 'محدودیت‌ها', 'ریسک‌های شناخته‌شده']],
  ['ساخت قالب استاندارد و قابل تکرار', 'کیفیت ثابت در کارهای تکرارشونده', 'قالب آماده، بخش‌های ضروری و دستورالعمل تکمیل', ['نوع خروجی', 'کاربران قالب', 'جزئیات ضروری']],
  ['تولید ایده‌های خلاقانه و قابل اجرا', 'ایده‌های تازه با امکان پیاده‌سازی', '۱۵ ایده متنوع همراه با توضیح، هزینه نسبی و اولویت', ['موضوع', 'مخاطب', 'منابع و محدودیت‌ها']],
  ['اولویت‌بندی اقدامات و تصمیم‌ها', 'مهم‌ترین کار را اول انجام دهید', 'ماتریس اثر و هزینه و ترتیب پیشنهادی اقدامات', ['فهرست گزینه‌ها', 'منابع', 'مهلت']],
  ['طراحی مسیر یادگیری یا پیشرفت', 'از سطح فعلی تا مهارت هدف', 'مسیر مرحله‌ای با پیش‌نیاز، تمرین و معیار عبور', ['سطح فعلی', 'هدف', 'زمان در دسترس']],
  ['آماده‌سازی برای شرایط دشوار', 'برای موقعیت‌های غیرمنتظره پاسخ داشته باشید', 'سناریوهای محتمل و واکنش پیشنهادی برای هرکدام', ['موقعیت', 'افراد درگیر', 'محدودیت‌ها']],
  ['طراحی پرسش‌های کلیدی و دقیق', 'اطلاعات بهتر، تصمیم بهتر', 'مجموعه پرسش‌های باز و اولویت‌بندی‌شده با هدف هر پرسش', ['موضوع', 'مخاطب پرسش', 'هدف گفتگو']],
  ['تدوین راهنمای استفاده برای دیگران', 'فرآیند را ساده و روشن منتقل کنید', 'راهنمای گام‌به‌گام با مثال و خطاهای رایج', ['موضوع راهنما', 'سطح مخاطب', 'ابزارهای مورد استفاده']],
  ['مقایسه ابزارها و روش‌های جایگزین', 'انتخاب آگاهانه بر اساس معیار', 'جدول مقایسه مزایا، محدودیت‌ها، هزینه و کاربرد', ['گزینه‌ها', 'معیارهای مهم', 'شرایط استفاده']],
  ['طراحی فرآیند تکرارپذیر', 'کارها را منظم و قابل واگذاری کنید', 'فرآیند استاندارد با ورودی، مراحل، مسئول و خروجی', ['نوع فرآیند', 'نقش‌ها', 'خروجی مورد انتظار']],
  ['بازبینی تخصصی و ارائه نظر اصلاحی', 'بازخورد دقیق و قابل اقدام دریافت کنید', 'نقد ساختاریافته شامل قوت‌ها، ضعف‌ها و اصلاحات اولویت‌دار', ['متن یا نمونه کار', 'معیار داوری', 'هدف بازبینی']],
  ['طراحی برنامه بهبود ۹۰ روزه', 'پیشرفت پایدار در سه ماه', 'برنامه سه‌ماهه با نقاط عطف و ارزیابی‌های دوره‌ای', ['وضعیت فعلی', 'هدف ۹۰ روزه', 'منابع']],
  ['تولید خروجی نهایی آماده اجرا', 'از تحلیل به نتیجه قابل استفاده برسید', 'نسخه نهایی منسجم، اجرایی و متناسب با محدودیت‌های واقعی', ['شرح درخواست', 'مخاطب', 'فرمت خروجی']],
].map(([title, subtitle, goal, variables]) => ({ title, subtitle, goal, variables }));

const ACTIVE_SEEDS: CategorySeed[] = ALL_SEEDS.slice(0, 30).map((seed) => ({
  ...seed,
  tasks: [...seed.tasks.slice(0, 25), ...SUPPLEMENTAL_TASKS],
}));

// Colorful icon badge palettes echoing the vibrant poster list design
const BADGE_PALETTES: Array<{ bg: string; color: string }> = [
  { bg: '#EDE9FE', color: '#6D28D9' }, // purple
  { bg: '#DBEAFE', color: '#1D4ED8' }, // blue
  { bg: '#FFEDD5', color: '#EA580C' }, // orange
  { bg: '#E0E7FF', color: '#4338CA' }, // indigo
  { bg: '#FCE7F3', color: '#DB2777' }, // pink
  { bg: '#E0F2FE', color: '#0284C7' }, // sky
  { bg: '#DCFCE7', color: '#15803D' }, // green
  { bg: '#F1F5F9', color: '#334155' }, // slate
  { bg: '#FEF3C7', color: '#B45309' }, // amber
  { bg: '#FFE4E6', color: '#E11D48' }, // rose
];

function buildPromptText(seed: CategorySeed, order: number, task: CategorySeed['tasks'][number]): string {
  if (task.customPrompt) {
    return task.customPrompt;
  }

  const varList = task.variables.map((v) => `[${v}]`).join(' و ');
  const depthInstruction =
    order <= 8
      ? 'خروجی را واضح، کوتاه، عملی و بدون اضافه‌گویی در قالب بولت‌پوینت یا جدول منظم ارائه بده تا همین الان بتوانم از آن استفاده کنم.'
      : order <= 17
        ? 'خروجی را به صورت تخصصی، ساختاریافته و مرحله‌به‌مرحله همراه با ۲ مثال واقعی، جدول مقایسه یا چک‌لیست اجرایی و ذکر نکات کلیدی موفقیت ارائه بده.'
        : 'خروجی را در سطح یک مشاور ارشد طراحی کن: ۱) تحلیل کوتاه زمینه و فرض‌ها، ۲) نقشه اجرایی کامل و قابل سنجش، ۳) اشتباهات رایجی که باید از آن‌ها دوری کنم، ۴) یک نمونه آماده استفاده که بتوانم فوراً به کار ببرم.';

  return [
    `به‌عنوان یک ${seed.role}، در زمینه «${task.title}» به من کمک کن.`,
    `اطلاعات ورودی من: ${varList}.`,
    `مخاطب هدف: ${seed.defaultAudience}.`,
    `خروجی مورد انتظار: ${task.goal}.`,
    depthInstruction,
  ].join('\n\n');
}

function buildExplanation(seed: CategorySeed, order: number, task: CategorySeed['tasks'][number]): string {
  if (task.customTip) {
    return task.customTip;
  }
  const placeholderHint = task.variables.map((v) => `«${v}»`).join('، ');
  if (order <= 8) {
    return `این پرامپت رایگان یکی از پرکاربردترین الگوهای دسته «${seed.name}» است. کافی است بخش‌های ${placeholderHint} را با اطلاعات واقعی خود پر کنید تا پاسخ دقیق و آماده استفاده بگیرید.`;
  }
  return `این پرامپت پیشرفته از مجموعه پریمیر «${seed.name}» برای تولید خروجی عمیق و حرفه‌ای طراحی شده است. با تکمیل دقیق متغیرهای ${placeholderHint} و درخواست بازنگری مرحله دوم، کیفیت پاسخ چند برابر می‌شود.`;
}

function buildDifficulty(order: number): PromptItem['difficulty'] {
  if (order <= 6) return 'ساده';
  if (order <= 17) return 'متوسط';
  return 'حرفه‌ای';
}

export const CATEGORIES: Category[] = ACTIVE_SEEDS.map((seed) => {
  const totalCount = seed.tasks.length;
  const freeCount = Math.min(BAZAAR_CONFIG.freePromptsPerCategory, totalCount);
  return {
    id: seed.id,
    name: seed.name,
    shortName: seed.shortName,
    description: seed.description,
    groupId: seed.groupId,
    iconName: seed.iconName,
    tileBg: seed.tileBg,
    iconColor: seed.iconColor,
    featured: Boolean(seed.featured),
    totalCount,
    freeCount,
    premierCount: Math.max(0, totalCount - freeCount),
    defaultTool: seed.defaultTool,
  };
});

export const ALL_PROMPTS: PromptItem[] = ACTIVE_SEEDS.flatMap((seed) =>
  seed.tasks.map((task, idx) => {
    const order = idx + 1;
    const palette = BADGE_PALETTES[idx % BADGE_PALETTES.length];
    return {
      id: `${seed.id}-${order}`,
      categoryId: seed.id,
      categoryName: seed.name,
      orderInCategory: order,
      title: task.title,
      description: task.subtitle,
      explanation: buildExplanation(seed, order, task),
      promptText: buildPromptText(seed, order, task),
      variables: task.variables,
      isFree: order <= BAZAAR_CONFIG.freePromptsPerCategory,
      difficulty: buildDifficulty(order),
      tool: seed.defaultTool,
      badgeBg: palette.bg,
      badgeColor: palette.color,
      iconIndex: idx,
    };
  })
);

const PROMPTS_BY_CATEGORY = new Map<string, PromptItem[]>();
for (const prompt of ALL_PROMPTS) {
  const existing = PROMPTS_BY_CATEGORY.get(prompt.categoryId) ?? [];
  existing.push(prompt);
  PROMPTS_BY_CATEGORY.set(prompt.categoryId, existing);
}

const PROMPT_BY_ID = new Map<string, PromptItem>(ALL_PROMPTS.map((p) => [p.id, p]));
const CATEGORY_BY_ID = new Map<string, Category>(CATEGORIES.map((c) => [c.id, c]));

export function getCategoryById(id: string): Category | undefined {
  return CATEGORY_BY_ID.get(id);
}

export function getPromptsByCategory(categoryId: string): PromptItem[] {
  return PROMPTS_BY_CATEGORY.get(categoryId) ?? [];
}

export function getPromptById(id: string): PromptItem | undefined {
  return PROMPT_BY_ID.get(id);
}

export function getFeaturedCategories(): Category[] {
  return CATEGORIES.filter((cat) => cat.featured);
}

export function searchCatalog(query: string): {
  categories: Category[];
  prompts: PromptItem[];
} {
  const q = query.trim().toLowerCase();
  if (!q) {
    return { categories: CATEGORIES.slice(0, 12), prompts: [] };
  }
  const categories = CATEGORIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.shortName.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
  );
  const prompts = ALL_PROMPTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q)
  ).slice(0, 60);
  return { categories, prompts };
}

export const CATALOG_STATS = {
  totalCategories: CATEGORIES.length,
  totalPrompts: ALL_PROMPTS.length,
  totalFree: ALL_PROMPTS.filter((p) => p.isFree).length,
  totalPremier: ALL_PROMPTS.filter((p) => !p.isFree).length,
};
