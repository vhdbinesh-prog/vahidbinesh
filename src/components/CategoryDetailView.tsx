import React, { useMemo, useState } from 'react';
import { ChevronLeft, Crown, Lock, Star } from 'lucide-react';
import { Category, PromptItem } from '../types';
import { getPromptsByCategory } from '../data/promptCatalog';
import { formatToman, toPersianDigits } from '../utils/format';
import { BAZAAR_CONFIG } from '../utils/bazaar';
import { PromptRowIcon } from './AppIcons';

type FilterMode = 'all' | 'free' | 'premier';

interface CategoryDetailViewProps {
  category: Category;
  isPremier: boolean;
  favoriteIds: Set<string>;
  onSelectPrompt: (prompt: PromptItem) => void;
  onOpenPaywall: () => void;
}

export const CategoryDetailView: React.FC<CategoryDetailViewProps> = ({
  category,
  isPremier,
  favoriteIds,
  onSelectPrompt,
  onOpenPaywall,
}) => {
  const [filter, setFilter] = useState<FilterMode>('all');
  const prompts = useMemo(() => getPromptsByCategory(category.id), [category.id]);

  const filtered = useMemo(() => {
    if (filter === 'free') return prompts.filter((p) => p.isFree);
    if (filter === 'premier') return prompts.filter((p) => !p.isFree);
    return prompts;
  }, [prompts, filter]);

  return (
    <div className="space-y-4 pb-8 animate-fade-in">
      {/* Segmented Filter Control (functional buttons) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-2xl bg-neutral-200/70 dark:bg-white/10"
          role="tablist"
          aria-label="فیلتر پرامپت‌ها"
        >
          {(
            [
              { id: 'all', label: `همه (${toPersianDigits(category.totalCount)})` },
              { id: 'free', label: `رایگان (${toPersianDigits(category.freeCount)})` },
              { id: 'premier', label: `پریمیر (${toPersianDigits(category.premierCount)})` },
            ] as const
          ).map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition min-h-[40px] cursor-pointer whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-white dark:bg-[#2A2326] text-[#D90429] shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-neutral-500 dark:text-neutral-400">
          {category.defaultTool}
        </span>
      </div>

      {/* Prompt List Cards matching the poster's clean colorful list */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        {filtered.map((prompt) => {
          const unlocked = prompt.isFree || isPremier;
          const isFav = favoriteIds.has(prompt.id);

          return (
            <button
              key={prompt.id}
              type="button"
              onClick={() => onSelectPrompt(prompt)}
              className={`group flex items-center gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-white dark:bg-[#221D1F] border transition text-right min-h-[74px] cursor-pointer shadow-[0_2px_10px_-6px_rgba(0,0,0,0.06)] ${
                unlocked
                  ? 'border-neutral-200/75 dark:border-white/10 hover:border-[#D90429]/40'
                  : 'border-amber-200/80 dark:border-amber-500/20 hover:border-[#F5B700]'
              }`}
            >
              {/* Colorful square icon badge on right (matching poster) */}
              <div
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105"
                style={{
                  backgroundColor: unlocked ? prompt.badgeBg : '#FFFBEB',
                }}
              >
                <PromptRowIcon
                  index={prompt.iconIndex}
                  className="w-5.5 h-5.5"
                  style={{
                    color: unlocked ? prompt.badgeColor : '#B45309',
                  }}
                />
              </div>

              {/* Title + concise subtitle + quiet unboxed metadata */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-[13.5px] sm:text-sm font-extrabold text-neutral-900 dark:text-white truncate">
                    {prompt.title}
                  </h3>
                  {isFav && (
                    <Star
                      className="w-3.5 h-3.5 text-[#F5B700] shrink-0"
                      fill="#F5B700"
                    />
                  )}
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                  {prompt.description}
                </p>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                  <span className="font-medium">
                    پرامپت {toPersianDigits(prompt.orderInCategory)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{prompt.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  {prompt.isFree ? (
                    <span className="text-[#15803D] dark:text-emerald-400 font-semibold">
                      رایگان
                    </span>
                  ) : isPremier ? (
                    <span className="text-[#B45309] dark:text-amber-400 font-semibold">
                      پریمیر فعال
                    </span>
                  ) : (
                    <span className="text-[#B45309] dark:text-amber-400 font-semibold inline-flex items-center gap-1">
                      <Crown className="w-3 h-3" />
                      نیازمند پریمیر
                    </span>
                  )}
                </div>
              </div>

              {/* Left indicator: chevron when unlocked, lock when locked */}
              <div className="shrink-0 pl-0.5">
                {unlocked ? (
                  <ChevronLeft className="w-5 h-5 text-neutral-400 group-hover:text-[#D90429] transition" />
                ) : (
                  <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-500/15 flex items-center justify-center text-[#B45309] dark:text-amber-400">
                    <Lock className="w-4 h-4" />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Inline gentle upgrade nudge when locked prompts are visible */}
      {!isPremier && (
        <div className="mt-4 rounded-2xl bg-gradient-to-l from-[#2A171B] to-[#3E1A20] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
          <div className="flex items-center gap-3">
            <Crown className="w-7 h-7 text-[#FFD23F] shrink-0" fill="#FFD23F" />
            <div>
              <p className="text-sm font-extrabold">
                {toPersianDigits(category.premierCount)} پرامپت ویژه دیگر در این دسته منتظر شماست
              </p>
              <p className="text-xs text-white/75 mt-0.5">
                با یک بار خرید، تمام {toPersianDigits(BAZAAR_CONFIG.totalPrompts)} پرامپت در همه ۵۲ دسته باز می‌شود.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenPaywall}
            className="px-4 py-2.5 rounded-xl bg-[#FFD23F] hover:bg-[#FFC71F] text-[#1A1300] text-xs sm:text-sm font-extrabold min-h-[44px] cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
          >
            باز کردن با {formatToman(BAZAAR_CONFIG.priceToman)}
          </button>
        </div>
      )}
    </div>
  );
};
