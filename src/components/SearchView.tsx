import React, { useMemo, useState } from 'react';
import { ChevronLeft, Crown, Lock, Search, X } from 'lucide-react';
import { Category, PromptItem } from '../types';
import { searchCatalog } from '../data/promptCatalog';
import { toPersianDigits } from '../utils/format';
import { CategoryIcon, PromptRowIcon } from './AppIcons';

const QUICK_KEYWORDS = [
  'اینستاگرام',
  'کپشن',
  'سئو',
  'رزومه',
  'اکسل',
  'پایتون',
  'برنامه سفر',
  'انگلیسی',
  'پایان‌نامه',
  'آشپزی',
];

interface SearchViewProps {
  initialQuery?: string;
  isPremier: boolean;
  onSelectCategory: (cat: Category) => void;
  onSelectPrompt: (prompt: PromptItem) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({
  initialQuery = '',
  isPremier,
  onSelectCategory,
  onSelectPrompt,
}) => {
  const [query, setQuery] = useState(initialQuery);

  const results = useMemo(() => searchCatalog(query), [query]);

  return (
    <div className="space-y-5 pb-8 animate-fade-in">
      <div className="relative">
        <Search className="w-5 h-5 text-[#D90429] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="جستجو در عنوان، موضوع یا نام دسته..."
          className="w-full pr-12 pl-12 py-3.5 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200 dark:border-white/10 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D90429]/25 focus:border-[#D90429] min-h-[52px] shadow-[0_2px_10px_-6px_rgba(0,0,0,0.08)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="پاک کردن جستجو"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center text-neutral-400 hover:text-neutral-700 cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        )}
      </div>

      {/* Quick Keyword Suggestions */}
      {!query.trim() && (
        <div className="space-y-2.5">
          <h2 className="text-xs font-bold text-neutral-500 dark:text-neutral-400">
            پیشنهادهای پرجستجو
          </h2>
          <div className="flex flex-wrap gap-2">
            {QUICK_KEYWORDS.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => setQuery(kw)}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#221D1F] border border-neutral-200/80 dark:border-white/10 hover:border-[#D90429]/40 text-xs font-semibold text-neutral-700 dark:text-neutral-200 transition min-h-[40px] cursor-pointer"
              >
                {kw}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Matching Categories */}
      {results.categories.length > 0 && (
        <section className="space-y-2.5">
          <h2 className="text-sm font-extrabold text-neutral-900 dark:text-white">
            {query.trim()
              ? `دسته‌بندی‌های مرتبط (${toPersianDigits(results.categories.length)})`
              : 'دسته‌بندی‌های پیشنهادی'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {results.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200/75 dark:border-white/10 hover:border-[#D90429]/40 transition text-right min-h-[64px] cursor-pointer"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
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
                  <div className="text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                    {toPersianDigits(cat.totalCount)} پرامپت
                  </div>
                </div>
                <ChevronLeft className="w-4 h-4 text-neutral-400 shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Matching Prompts */}
      {query.trim() && (
        <section className="space-y-2.5">
          <h2 className="text-sm font-extrabold text-neutral-900 dark:text-white">
            پرامپت‌های پیدا شده ({toPersianDigits(results.prompts.length)})
          </h2>
          {results.prompts.length === 0 ? (
            <div className="text-center py-12 px-6 bg-white dark:bg-[#221D1F] rounded-3xl border border-neutral-200/75 dark:border-white/10">
              <p className="text-sm font-bold text-neutral-700 dark:text-neutral-200">
                پرامپتی با «{query}» پیدا نشد.
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                کلمه کوتاه‌تر یا عمومی‌تری مثل «محتوا»، «ایمیل» یا «اکسل» را امتحان کنید.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
              {results.prompts.map((prompt) => {
                const unlocked = prompt.isFree || isPremier;
                return (
                  <button
                    key={prompt.id}
                    type="button"
                    onClick={() => onSelectPrompt(prompt)}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200/75 dark:border-white/10 hover:border-[#D90429]/40 transition text-right min-h-[72px] cursor-pointer"
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: unlocked ? prompt.badgeBg : '#FFFBEB' }}
                    >
                      <PromptRowIcon
                        index={prompt.iconIndex}
                        className="w-5 h-5"
                        style={{ color: unlocked ? prompt.badgeColor : '#B45309' }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-neutral-900 dark:text-white truncate">
                        {prompt.title}
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                        {prompt.categoryName} · {prompt.isFree ? 'رایگان' : isPremier ? 'پریمیر فعال' : 'پریمیر'}
                      </div>
                    </div>
                    {unlocked ? (
                      <ChevronLeft className="w-4.5 h-4.5 text-neutral-400 shrink-0" />
                    ) : (
                      <Crown className="w-4 h-4 text-[#D99B00] shrink-0" />
                    )}
                    {!unlocked && <Lock className="w-3.5 h-3.5 text-[#D99B00] shrink-0 hidden" />}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
