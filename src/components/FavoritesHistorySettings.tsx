import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  Clock,
  Crown,
  Download,
  Lock,
  Moon,
  RotateCcw,
  Star,
  Sun,
  Trash2,
  Type,
  Lightbulb,
  Store,
} from 'lucide-react';
import {
  HistoryEntry,
  PromptItem,
  PurchaseState,
  UserPreferences,
} from '../types';
import { CATALOG_STATS, getPromptById } from '../data/promptCatalog';
import { formatRelativeTimeFa, formatToman, toPersianDigits } from '../utils/format';
import { BAZAAR_CONFIG } from '../utils/bazaar';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { PromptRowIcon } from './AppIcons';

/* ---------------- FAVORITES VIEW ---------------- */
export const FavoritesView: React.FC<{
  favoriteIds: string[];
  isPremier: boolean;
  onSelectPrompt: (p: PromptItem) => void;
  onRemoveFavorite: (id: string) => void;
  onExplore: () => void;
}> = ({ favoriteIds, isPremier, onSelectPrompt, onRemoveFavorite, onExplore }) => {
  const items = favoriteIds
    .map((id) => getPromptById(id))
    .filter((p): p is PromptItem => Boolean(p));

  if (items.length === 0) {
    return (
      <div className="py-16 px-6 text-center bg-white dark:bg-[#221D1F] rounded-3xl border border-neutral-200/75 dark:border-white/10 animate-fade-in">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFF1F2] dark:bg-[#D90429]/15 flex items-center justify-center text-[#D90429] mb-4">
          <Star className="w-7 h-7" />
        </div>
        <h2 className="text-base font-extrabold text-neutral-900 dark:text-white">
          هنوز پرامپتی ذخیره نکرده‌اید
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-xs mx-auto leading-relaxed">
          پرامپت‌های پرکاربرد خود را ستاره‌دار کنید تا همیشه سریع به آن‌ها دسترسی داشته باشید.
        </p>
        <button
          type="button"
          onClick={onExplore}
          className="mt-5 px-5 py-2.5 rounded-2xl bg-[#D90429] hover:bg-[#B00020] text-white text-xs sm:text-sm font-bold min-h-[44px] cursor-pointer"
        >
          مشاهده دسته‌بندی‌ها
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-8 animate-fade-in">
      <div className="text-xs text-neutral-500 dark:text-neutral-400 px-1 tabular-nums">
        {toPersianDigits(items.length)} پرامپت ذخیره‌شده
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        {items.map((prompt) => {
          const unlocked = prompt.isFree || isPremier;
          return (
            <div
              key={prompt.id}
              className="flex items-center gap-2 p-2.5 sm:p-3 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200/75 dark:border-white/10"
            >
              <button
                type="button"
                onClick={() => onSelectPrompt(prompt)}
                className="flex-1 flex items-center gap-3 text-right min-w-0 cursor-pointer py-1 pr-1"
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
                    {prompt.categoryName} · {prompt.isFree ? 'رایگان' : 'پریمیر'}
                  </div>
                </div>
                {unlocked ? (
                  <ChevronLeft className="w-4 h-4 text-neutral-400 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-[#D99B00] shrink-0" />
                )}
              </button>
              <button
                type="button"
                onClick={() => onRemoveFavorite(prompt.id)}
                aria-label="حذف از علاقه‌مندی‌ها"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[#F5B700] hover:bg-amber-50 dark:hover:bg-amber-500/10 cursor-pointer shrink-0"
              >
                <Star className="w-4.5 h-4.5" fill="#F5B700" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- HISTORY VIEW ---------------- */
export const HistoryView: React.FC<{
  entries: HistoryEntry[];
  isPremier: boolean;
  onSelectPrompt: (p: PromptItem) => void;
  onClearHistory: () => void;
  onExplore: () => void;
}> = ({ entries, isPremier, onSelectPrompt, onClearHistory, onExplore }) => {
  const rows = entries
    .map((entry) => ({ entry, prompt: getPromptById(entry.promptId) }))
    .filter((r): r is { entry: HistoryEntry; prompt: PromptItem } => Boolean(r.prompt));

  if (rows.length === 0) {
    return (
      <div className="py-16 px-6 text-center bg-white dark:bg-[#221D1F] rounded-3xl border border-neutral-200/75 dark:border-white/10 animate-fade-in">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-neutral-100 dark:bg-white/10 flex items-center justify-center text-neutral-500 dark:text-neutral-300 mb-4">
          <Clock className="w-7 h-7" />
        </div>
        <h2 className="text-base font-extrabold text-neutral-900 dark:text-white">
          تاریخچه شما خالی است
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 max-w-xs mx-auto leading-relaxed">
          پرامپت‌هایی که مشاهده یا کپی می‌کنید به‌صورت خودکار اینجا ثبت می‌شوند.
        </p>
        <button
          type="button"
          onClick={onExplore}
          className="mt-5 px-5 py-2.5 rounded-2xl bg-[#D90429] hover:bg-[#B00020] text-white text-xs sm:text-sm font-bold min-h-[44px] cursor-pointer"
        >
          شروع کاوش
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3 pb-8 animate-fade-in">
      <div className="flex items-center justify-between px-1">
        <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
          {toPersianDigits(rows.length)} بازدید اخیر
        </span>
        <button
          type="button"
          onClick={onClearHistory}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D90429] hover:underline min-h-[36px] px-2 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>پاک کردن تاریخچه</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        {rows.map(({ entry, prompt }) => {
          const unlocked = prompt.isFree || isPremier;
          return (
            <button
              key={prompt.id}
              type="button"
              onClick={() => onSelectPrompt(prompt)}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-white dark:bg-[#221D1F] border border-neutral-200/75 dark:border-white/10 hover:border-[#D90429]/40 transition text-right min-h-[70px] cursor-pointer"
            >
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: prompt.badgeBg }}
              >
                <PromptRowIcon
                  index={prompt.iconIndex}
                  className="w-5 h-5"
                  style={{ color: prompt.badgeColor }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-neutral-900 dark:text-white truncate">
                  {prompt.title}
                </div>
                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate mt-0.5 tabular-nums">
                  {prompt.categoryName} · {formatRelativeTimeFa(entry.viewedAt)}
                  {entry.copied ? ' · کپی شده' : ''}
                </div>
              </div>
              {unlocked ? (
                <ChevronLeft className="w-4 h-4 text-neutral-400 shrink-0" />
              ) : (
                <Lock className="w-4 h-4 text-[#D99B00] shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------- SETTINGS VIEW ---------------- */
export const SettingsView: React.FC<{
  purchase: PurchaseState;
  isDark: boolean;
  preferences: UserPreferences;
  onToggleTheme: () => void;
  onChangePreferences: (next: UserPreferences) => void;
  onOpenPaywall: () => void;
  onResetPurchase: () => void;
  onShowToast: (msg: string) => void;
}> = ({
  purchase,
  isDark,
  preferences,
  onToggleTheme,
  onChangePreferences,
  onOpenPaywall,
  onResetPurchase,
  onShowToast,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  return (
    <div className="space-y-4 pb-8 max-w-2xl mx-auto animate-fade-in">
      {/* Subscription Card */}
      <section className="rounded-3xl bg-white dark:bg-[#221D1F] border border-neutral-200/75 dark:border-white/10 p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF8EB] dark:bg-amber-500/15 flex items-center justify-center text-[#D99B00] shrink-0">
              {purchase.isPremier ? (
                <CheckCircle2 className="w-6.5 h-6.5 text-[#15803D] dark:text-emerald-400" />
              ) : (
                <Crown className="w-6.5 h-6.5" fill="#F5B700" />
              )}
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-neutral-900 dark:text-white">
                {purchase.isPremier ? 'اشتراک پریمیر فعال' : 'نسخه رایگان پرامپت‌یار'}
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 tabular-nums">
                {purchase.isPremier
                  ? `دسترسی دائمی به تمام ${toPersianDigits(CATALOG_STATS.totalPrompts)} پرامپت`
                  : `${toPersianDigits(CATALOG_STATS.totalFree)} پرامپت رایگان فعال · ارتقا با ${formatToman(BAZAAR_CONFIG.priceToman)}`}
              </p>
            </div>
          </div>
        </div>

        {!purchase.isPremier ? (
          <button
            type="button"
            onClick={onOpenPaywall}
            className="w-full py-3 px-4 rounded-2xl bg-[#D90429] hover:bg-[#B00020] text-white font-bold text-sm min-h-[48px] cursor-pointer transition tabular-nums"
          >
            ارتقا به نسخه پریمیر ({formatToman(BAZAAR_CONFIG.priceToman)})
          </button>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-neutral-100 dark:border-white/10 text-xs text-neutral-500 dark:text-neutral-400">
            <span dir="ltr" className="font-mono">
              {purchase.orderId}
            </span>
            <button
              type="button"
              onClick={() => {
                onResetPurchase();
                onShowToast('حالت آزمایشی به نسخه رایگان بازگردانده شد.');
              }}
              className="inline-flex items-center gap-1 font-bold text-[#D90429] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>بازگشت به حالت رایگان (تست)</span>
            </button>
          </div>
        )}
      </section>

      {/* Display Preferences */}
      <section className="rounded-3xl bg-white dark:bg-[#221D1F] border border-neutral-200/75 dark:border-white/10 divide-y divide-neutral-100 dark:divide-white/10">
        <button
          type="button"
          onClick={onToggleTheme}
          className="w-full flex items-center justify-between gap-3 px-5 py-4 min-h-[60px] cursor-pointer text-right"
        >
          <div className="flex items-center gap-3">
            {isDark ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-neutral-600" />
            )}
            <div>
              <div className="text-sm font-bold text-neutral-900 dark:text-white">
                حالت نمایش برنامه
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                {isDark ? 'تم تاریک فعال است' : 'تم روشن فعال است'}
              </div>
            </div>
          </div>
          <span className="text-xs font-bold text-[#D90429]">
            تغییر به {isDark ? 'روشن' : 'تاریک'}
          </span>
        </button>

        <div className="flex items-center justify-between gap-3 px-5 py-4 min-h-[60px]">
          <div className="flex items-center gap-3">
            <Type className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
            <div>
              <div className="text-sm font-bold text-neutral-900 dark:text-white">
                اندازه متن پرامپت
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                خوانایی راحت‌تر در صفحه‌های کوچک
              </div>
            </div>
          </div>
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-neutral-100 dark:bg-white/10">
            {(
              [
                { id: 'normal', label: 'عادی' },
                { id: 'large', label: 'بزرگ' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onChangePreferences({ ...preferences, fontSize: opt.id })
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer min-h-[34px] ${
                  preferences.fontSize === opt.id
                    ? 'bg-white dark:bg-[#2E272A] text-[#D90429] shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            onChangePreferences({
              ...preferences,
              autoCopyTip: !preferences.autoCopyTip,
            })
          }
          className="w-full flex items-center justify-between gap-3 px-5 py-4 min-h-[60px] cursor-pointer text-right"
        >
          <div className="flex items-center gap-3">
            <Lightbulb className="w-5 h-5 text-[#D97706]" />
            <div>
              <div className="text-sm font-bold text-neutral-900 dark:text-white">
                نمایش راهنمای آموزشی هر پرامپت
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                نکات کاربردی برای گرفتن نتیجه بهتر
              </div>
            </div>
          </div>
          <span
            className={`text-xs font-bold ${
              preferences.autoCopyTip ? 'text-[#15803D] dark:text-emerald-400' : 'text-neutral-400'
            }`}
          >
            {preferences.autoCopyTip ? 'فعال' : 'غیرفعال'}
          </span>
        </button>
      </section>

      {/* PWA Install Card */}
      {!isInstalled && (isInstallable || isIOS) && (
        <section className="rounded-3xl bg-[#FFF1F2] dark:bg-[#D90429]/15 border border-[#D90429]/20 p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Download className="w-6 h-6 text-[#D90429] shrink-0" />
            <div>
              <div className="text-sm font-extrabold text-neutral-900 dark:text-white">
                نصب پرامپت‌یار روی گوشی
              </div>
              <div className="text-xs text-neutral-600 dark:text-neutral-300 mt-0.5">
                اجرای سریع و دسترسی آفلاین به تمام پرامپت‌ها
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => (isInstallable ? void install() : setShowIOSGuide(true))}
            className="px-4 py-2.5 rounded-xl bg-[#D90429] text-white text-xs font-bold min-h-[42px] cursor-pointer whitespace-nowrap shrink-0"
          >
            نصب برنامه
          </button>
        </section>
      )}

      {/* Cafe Bazaar Integration Info */}
      <section className="rounded-3xl bg-white dark:bg-[#221D1F] border border-neutral-200/75 dark:border-white/10 p-5 space-y-2.5">
        <div className="flex items-center gap-2.5">
          <Store className="w-5 h-5 text-[#15803D] dark:text-emerald-400" />
          <h3 className="text-sm font-extrabold text-neutral-900 dark:text-white">
            آماده انتشار در کافه‌بازار
          </h3>
        </div>
        <div className="text-xs text-neutral-600 dark:text-neutral-300 space-y-1.5 leading-relaxed">
          <p>
            نام بسته: <span dir="ltr" className="font-mono text-neutral-800 dark:text-neutral-100">{BAZAAR_CONFIG.packageName}</span>
          </p>
          <p>
            شناسه پرداخت درون‌برنامه‌ای (Poolakey SKU):{' '}
            <span dir="ltr" className="font-mono text-neutral-800 dark:text-neutral-100">{BAZAAR_CONFIG.productSku}</span>
          </p>
          <p className="tabular-nums">
            مبلغ نسخه پریمیر: <strong className="text-neutral-900 dark:text-white">{formatToman(BAZAAR_CONFIG.priceToman)}</strong>
          </p>
        </div>
      </section>

      {/* About Footer */}
      <div className="flex flex-col items-center text-center py-4 space-y-2">
        <img
          src="/logo.png"
          alt="پرامپت‌یار"
          className="w-14 h-14 rounded-[18px] shadow-md object-cover"
        />
        <div className="text-sm font-black text-neutral-900 dark:text-white">
          پرامپت‌یار <span className="text-neutral-400 font-semibold">· prmpt yar</span>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
          {toPersianDigits(CATALOG_STATS.totalPrompts)} پرامپت آموزشی در {toPersianDigits(CATALOG_STATS.totalCategories)} دسته‌بندی تخصصی
        </p>
      </div>

      {/* iOS Install Guide Modal */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#221D1F] p-6 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-extrabold text-neutral-900 dark:text-white">
              راهنمای نصب در آیفون
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
              ۱. دکمه Share در پایین مرورگر Safari را لمس کنید.
              <br />
              ۲. گزینه Add to Home Screen را انتخاب نمایید.
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 rounded-2xl bg-[#D90429] text-white text-sm font-bold min-h-[44px] cursor-pointer"
            >
              متوجه شدم
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
