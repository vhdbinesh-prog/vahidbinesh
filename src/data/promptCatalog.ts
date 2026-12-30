import { CATEGORIES_PART_A } from './categoriesPartA';
import { CATEGORIES_PART_B } from './categoriesPartB';
import { Category, CategorySeed, PromptItem } from '../types';
import { BAZAAR_CONFIG } from '../utils/bazaar';

const ALL_SEEDS: CategorySeed[] = [...CATEGORIES_PART_A, ...CATEGORIES_PART_B];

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

export const CATEGORIES: Category[] = ALL_SEEDS.map((seed) => {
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

export const ALL_PROMPTS: PromptItem[] = ALL_SEEDS.flatMap((seed) =>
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
