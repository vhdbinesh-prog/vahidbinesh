import React from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  Crown,
  Flame,
  Search,
  CheckCircle2,
  FolderOpen,
} from 'lucide-react';
import { Category, CategoryGroupId } from '../types';
import { CATALOG_STATS, getFeaturedCategories } from '../data/promptCatalog';
import { CATEGORY_GROUPS } from '../data/groups';
import { formatToman, toPersianDigits } from '../utils/format';
import { BAZAAR_CONFIG } from '../utils/bazaar';
import { CategoryIcon } from './AppIcons';

const HERO_ROBOT_IMG = '/src/assets/images/promptyar_hero_robot_1798634879462.jpg';

interface HomeViewProps {
  isPremier: boolean;
  onOpenAllCategories: (group?: CategoryGroupId | 'all') => void;
  onOpenCategory: (category: Category) => void;
  onOpenSearch: () => void;
  onOpenPaywall: () => void;
  recentCategories: Category[];
}

export const HomeView: React.FC<HomeViewProps> = ({
  isPremier,
  onOpenAllCategories,
  onOpenCategory,
  onOpenSearch,
  onOpenPaywall,
  recentCategories,
}) => {
  const featured = getFeaturedCategories();

  return (
    <div className="space-y-6 pb-8 animate-fade-in">
      {/* Hero Banner matching the attached poster */}
      <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-l from-[#D90429] via-[#E5092A] to-[#B00020] text-white shadow-[0_14px_34px_-12px_rgba(217,4,41,0.45)] min-h-[196px] sm:min-h-[224px] lg:min-h-[248px] flex items-center">
        {/* Background generated mascot image positioned on left in RTL */}
        <img
          src={HERO_ROBOT_IMG}
          alt="ربات هوشمند پرامپت‌یار با لامپ ایده"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[18%_center] sm:object-left pointer-events-none select-none"
        />
        {/* Soft crimson readability scrim on the right text side (keeps robot bright on left) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#B9001E]/95 via-[#D90429]/75 to-transparent lg:via-[#D90429]/45"
        />

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-10 py-6 sm:py-8 flex flex-col items-start max-w-[66%] sm:max-w-[58%] lg:max-w-[54%]">
          <h1 className="text-[22px] sm:text-[28px] lg:text-[36px] font-extrabold leading-[1.32] tracking-tight text-white [text-wrap:balance]">
            قدرت ایده‌ها در یک قدمی شماست!
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/90 leading-relaxed max-w-md">
            {toPersianDigits(CATALOG_STATS.totalPrompts)} پرامپت آموزشی در{' '}
            {toPersianDigits(CATALOG_STATS.totalCategories)} دسته‌بندی ·{' '}
            {toPersianDigits(BAZAAR_CONFIG.freePromptsPerCategory)} پرامپت رایگان در هر دسته
          </p>
          <button
            type="button"
            onClick={() => onOpenAllCategories('all')}
            className="mt-4 inline-flex items-center gap-2 bg-white text-[#C1121F] hover:bg-neutral-50 active:scale-[0.98] transition px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-sm min-h-[44px] cursor-pointer whitespace-nowrap"
          >
            <span>مشاهده دسته‌ها</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Instant Search Entry */}
      <button
        type="button"
        onClick={onOpenSearch}
        className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200/80 dark:border-white/10 text-neutral-500 dark:text-neutral-400 hover:border-[#D90429]/40 transition text-right min-h-[50px] cursor-pointer shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)]"
      >
        <Search className="w-5 h-5 text-[#D90429] shrink-0" />
        <span className="text-sm truncate flex-1">
          جستجو در میان ۱۳۰۰ پرامپت و ۵۲ دسته‌بندی...
        </span>
        <span className="hidden sm:inline text-xs text-neutral-400 whitespace-nowrap">
          کلید /
        </span>
      </button>

      {/* Popular Categories Grid (Poster's 6 colorful pastel tiles) */}
      <section aria-labelledby="popular-cats-heading" className="space-y-3.5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#EA580C]" />
            <h2
              id="popular-cats-heading"
              className="text-base sm:text-lg font-extrabold text-neutral-900 dark:text-white"
            >
              دسته‌بندی‌های محبوب
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenAllCategories('all')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#D90429] hover:text-[#B00020] min-h-[40px] px-1 cursor-pointer whitespace-nowrap"
          >
            <span>همه {toPersianDigits(CATALOG_STATS.totalCategories)} دسته</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
          {featured.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onOpenCategory(cat)}
              className="group flex flex-col items-center justify-center text-center px-2 py-4 sm:py-5 rounded-[20px] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.97] min-h-[112px] sm:min-h-[124px] cursor-pointer shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)]"
              style={{ backgroundColor: cat.tileBg }}
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/75 flex items-center justify-center mb-2.5 shadow-[0_4px_12px_-6px_rgba(0,0,0,0.12)] transition-transform duration-150 group-hover:scale-105">
                <CategoryIcon
                  name={cat.iconName}
                  className="w-6 h-6"
                  style={{ color: cat.iconColor }}
                />
              </div>
              <span className="text-[12px] sm:text-[13px] font-bold text-neutral-900 leading-snug line-clamp-1">
                {cat.shortName}
              </span>
              <span className="mt-0.5 text-[10px] sm:text-[11px] text-neutral-600 tabular-nums">
                {toPersianDigits(cat.totalCount)} پرامپت
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Premier Upgrade Banner (or Active Confirmation Banner) */}
      {!isPremier ? (
        <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-l from-[#C1121F] via-[#D90429] to-[#E5092A] text-white p-5 sm:p-6 shadow-[0_14px_30px_-14px_rgba(193,18,31,0.55)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#FFD23F]/20 flex items-center justify-center shrink-0">
                <Crown className="w-8 h-8 text-[#FFD23F]" strokeWidth={2.2} fill="#FFD23F" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold leading-tight">
                  نسخه پریمیر پرامپت‌یار
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-white/90">
                  باز کردن تمام {toPersianDigits(CATALOG_STATS.totalPremier)} پرامپت ویژه در{' '}
                  {toPersianDigits(CATALOG_STATS.totalCategories)} دسته‌بندی · پرداخت دائمی کافه‌بازار
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenPaywall}
              className="inline-flex items-center justify-center gap-2 bg-[#FFD23F] hover:bg-[#FFC71F] active:scale-[0.98] text-[#1A1300] font-extrabold text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-md transition min-h-[48px] cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              <span>خرید نسخه پریمیر {formatToman(BAZAAR_CONFIG.priceToman)}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </section>
      ) : (
        <section className="rounded-[24px] bg-gradient-to-l from-[#1E3A2F] to-[#14532D] text-white p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-7 h-7 text-[#FFD23F]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold">
                نسخه پریمیر فعال است
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                دسترسی کامل و بدون محدودیت به تمام {toPersianDigits(CATALOG_STATS.totalPrompts)} پرامپت دارید.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenAllCategories('all')}
            className="px-4 py-2.5 rounded-xl bg-white text-[#14532D] text-xs font-bold min-h-[42px] cursor-pointer whitespace-nowrap shrink-0"
          >
            کاوش در دسته‌ها
          </button>
        </section>
      )}

      {/* Browse by Subject Groups (clean way to explore all 52 categories without overwhelm) */}
      <section aria-labelledby="groups-heading" className="space-y-3.5">
        <div className="flex items-center gap-2">
          <FolderOpen className="w-5 h-5 text-[#D90429]" />
          <h2
            id="groups-heading"
            className="text-base sm:text-lg font-extrabold text-neutral-900 dark:text-white"
          >
            مرور بر اساس موضوع
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {CATEGORY_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => onOpenAllCategories(group.id)}
              className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200/80 dark:border-white/10 hover:border-[#D90429]/40 transition text-right min-h-[54px] cursor-pointer"
            >
              <span className="text-xs sm:text-sm font-bold text-neutral-800 dark:text-neutral-100 truncate">
                {group.label}
              </span>
              <ChevronLeft
                className="w-4 h-4 shrink-0"
                style={{ color: group.color }}
              />
            </button>
          ))}
        </div>
      </section>

      {/* Recently Visited Categories (only shown once the user explores) */}
      {recentCategories.length > 0 && (
        <section aria-labelledby="recent-heading" className="space-y-3">
          <h2
            id="recent-heading"
            className="text-base font-extrabold text-neutral-900 dark:text-white"
          >
            ادامه از آخرین بازدیدها
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {recentCategories.slice(0, 3).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onOpenCategory(cat)}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200/80 dark:border-white/10 hover:border-[#D90429]/30 transition text-right min-h-[64px] cursor-pointer"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: cat.tileBg }}
                >
                  <CategoryIcon
                    name={cat.iconName}
                    className="w-5 h-5"
                    style={{ color: cat.iconColor }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-neutral-900 dark:text-white truncate">
                    {cat.name}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5 tabular-nums">
                    {toPersianDigits(cat.freeCount)} رایگان · {toPersianDigits(cat.totalCount)} پرامپت
                  </div>
                </div>
                <ChevronLeft className="w-4 h-4 text-neutral-400 shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
