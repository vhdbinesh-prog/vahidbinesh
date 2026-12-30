import React, { useMemo, useState } from 'react';
import { ChevronLeft, Search, X } from 'lucide-react';
import { Category, CategoryGroupId } from '../types';
import { CATEGORIES } from '../data/promptCatalog';
import { CATEGORY_GROUPS } from '../data/groups';
import { toPersianDigits } from '../utils/format';
import { CategoryIcon } from './AppIcons';

interface CategoriesViewProps {
  initialGroup?: CategoryGroupId | 'all';
  isPremier: boolean;
  onSelectCategory: (category: Category) => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  initialGroup = 'all',
  isPremier,
  onSelectCategory,
}) => {
  const [activeGroup, setActiveGroup] = useState<CategoryGroupId | 'all'>(initialGroup);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIES.filter((cat) => {
      if (activeGroup !== 'all' && cat.groupId !== activeGroup) return false;
      if (!q) return true;
      return (
        cat.name.toLowerCase().includes(q) ||
        cat.shortName.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q)
      );
    });
  }, [activeGroup, query]);

  return (
    <div className="space-y-4 pb-8 animate-fade-in">
      {/* Inline filter search */}
      <div className="relative">
        <Search className="w-4.5 h-4.5 text-neutral-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="فیلتر سریع بین ۵۲ دسته‌بندی..."
          className="w-full pr-10 pl-10 py-3 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200 dark:border-white/10 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D90429]/25 focus:border-[#D90429] min-h-[48px]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="پاک کردن جستجو"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-xl text-neutral-400 hover:text-neutral-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Horizontal Group Filter Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
        <button
          type="button"
          onClick={() => setActiveGroup('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
            activeGroup === 'all'
              ? 'bg-[#D90429] text-white shadow-sm'
              : 'bg-white dark:bg-[#221D1F] text-neutral-600 dark:text-neutral-300 border border-neutral-200/80 dark:border-white/10 hover:border-[#D90429]/40'
          }`}
        >
          همه ({toPersianDigits(CATEGORIES.length)})
        </button>
        {CATEGORY_GROUPS.map((group) => {
          const isActive = activeGroup === group.id;
          return (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveGroup(group.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                isActive
                  ? 'bg-[#D90429] text-white shadow-sm'
                  : 'bg-white dark:bg-[#221D1F] text-neutral-600 dark:text-neutral-300 border border-neutral-200/80 dark:border-white/10 hover:border-[#D90429]/40'
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      {/* Summary line (unboxed metadata) */}
      <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 px-1 tabular-nums">
        <span>
          نمایش {toPersianDigits(filtered.length)} دسته‌بندی
        </span>
        <span>
          {isPremier
            ? 'تمام پرامپت‌ها فعال است'
            : '۸ پرامپت رایگان در هر دسته'}
        </span>
      </div>

      {/* Category Cards Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-14 px-6 bg-white dark:bg-[#221D1F] rounded-3xl border border-neutral-200/70 dark:border-white/10">
          <p className="text-sm font-bold text-neutral-700 dark:text-neutral-200">
            دسته‌ای با این عبارت پیدا نشد.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveGroup('all');
            }}
            className="mt-3 text-xs font-bold text-[#D90429] hover:underline cursor-pointer min-h-[40px] px-3"
          >
            نمایش همه دسته‌ها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
          {filtered.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200/75 dark:border-white/10 hover:border-[#D90429]/40 transition text-right min-h-[76px] cursor-pointer shadow-[0_2px_10px_-6px_rgba(0,0,0,0.06)]"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105"
                style={{ backgroundColor: cat.tileBg }}
              >
                <CategoryIcon
                  name={cat.iconName}
                  className="w-6 h-6"
                  style={{ color: cat.iconColor }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-extrabold text-neutral-900 dark:text-white truncate">
                  {cat.name}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                  {cat.description}
                </p>
                <div className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                  {toPersianDigits(cat.totalCount)} پرامپت
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="text-[#15803D] dark:text-emerald-400 font-semibold">
                    {isPremier
                      ? 'همه باز'
                      : `${toPersianDigits(cat.freeCount)} رایگان`}
                  </span>
                </div>
              </div>
              <ChevronLeft className="w-4.5 h-4.5 text-neutral-400 group-hover:text-[#D90429] transition shrink-0" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
