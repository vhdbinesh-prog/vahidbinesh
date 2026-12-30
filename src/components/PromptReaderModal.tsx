import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Lightbulb,
  RotateCcw,
  Share2,
  Star,
  X,
} from 'lucide-react';
import { PromptItem, UserPreferences } from '../types';
import { applyVariablesToPrompt, toPersianDigits } from '../utils/format';
import { PromptRowIcon } from './AppIcons';

interface PromptReaderModalProps {
  prompt: PromptItem | null;
  isFavorite: boolean;
  preferences: UserPreferences;
  onClose: () => void;
  onToggleFavorite: (promptId: string) => void;
  onCopied: (promptId: string) => void;
  onShowToast: (message: string) => void;
}

export const PromptReaderModal: React.FC<PromptReaderModalProps> = ({
  prompt,
  isFavorite,
  preferences,
  onClose,
  onToggleFavorite,
  onCopied,
  onShowToast,
}) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copiedNow, setCopiedNow] = useState(false);

  useEffect(() => {
    setValues({});
    setCopiedNow(false);
  }, [prompt?.id]);

  useEffect(() => {
    if (!prompt) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [prompt, onClose]);

  const finalPrompt = useMemo(() => {
    if (!prompt) return '';
    return applyVariablesToPrompt(prompt.promptText, values);
  }, [prompt, values]);

  if (!prompt) return null;

  const hasAnyValue = Object.values(values).some((v) => v.trim().length > 0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(finalPrompt);
    } catch {
      const area = document.createElement('textarea');
      area.value = finalPrompt;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedNow(true);
    onCopied(prompt.id);
    onShowToast('پرامپت با موفقیت کپی شد!');
    window.setTimeout(() => setCopiedNow(false), 2000);
  };

  const handleShare = async () => {
    const shareText = `${prompt.title}\n\n${finalPrompt}\n\n— پرامپت‌یار`;
    if (navigator.share) {
      try {
        await navigator.share({ title: prompt.title, text: shareText });
        return;
      } catch {
        // User cancelled or share unsupported
      }
    }
    await handleCopy();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-[2px] p-0 sm:p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prompt-reader-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-white dark:bg-[#1E191B] rounded-t-[28px] sm:rounded-[28px] shadow-2xl overflow-hidden animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sheet Drag Handle (mobile) */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-neutral-300 dark:bg-white/20" />
        </div>

        {/* Header */}
        <div className="px-5 py-3.5 sm:py-4 border-b border-neutral-100 dark:border-white/10 flex items-start gap-3">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: prompt.badgeBg }}
          >
            <PromptRowIcon
              index={prompt.iconIndex}
              className="w-5.5 h-5.5"
              style={{ color: prompt.badgeColor }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2
              id="prompt-reader-title"
              className="text-base sm:text-lg font-extrabold text-neutral-900 dark:text-white leading-snug"
            >
              {prompt.title}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
              <span>{prompt.categoryName}</span>
              <span aria-hidden="true">·</span>
              <span>پرامپت {toPersianDigits(prompt.orderInCategory)}</span>
              <span aria-hidden="true">·</span>
              <span>{prompt.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className={prompt.isFree ? 'text-[#15803D] dark:text-emerald-400 font-semibold' : 'text-[#B45309] dark:text-amber-400 font-semibold'}>
                {prompt.isFree ? 'رایگان' : 'پریمیر'}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-neutral-500 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Description & Educational Explanation */}
          <div className="space-y-2.5">
            <p className="text-sm text-neutral-700 dark:text-neutral-200 leading-relaxed">
              {prompt.description}
            </p>
            {preferences.autoCopyTip && (
              <div className="rounded-2xl bg-[#FFF8EB] dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/20 p-3.5 flex items-start gap-2.5">
                <Lightbulb className="w-4.5 h-4.5 text-[#D97706] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-[13px] text-[#78350F] dark:text-amber-200 leading-relaxed">
                  {prompt.explanation}
                </p>
              </div>
            )}
          </div>

          {/* Interactive Variable Customizer */}
          {prompt.variables.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs sm:text-sm font-extrabold text-neutral-900 dark:text-white">
                  شخصی‌سازی سریع پرامپت (اختیاری)
                </h3>
                {hasAnyValue && (
                  <button
                    type="button"
                    onClick={() => setValues({})}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-[#D90429] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>پاک کردن</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {prompt.variables.map((variable) => (
                  <label key={variable} className="block space-y-1">
                    <span className="text-[11px] font-bold text-neutral-600 dark:text-neutral-300">
                      {variable}
                    </span>
                    <input
                      type="text"
                      value={values[variable] ?? ''}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          [variable]: e.target.value,
                        }))
                      }
                      placeholder={`مثلاً: مقدار «${variable}» را بنویسید`}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-xs sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D90429]/25 focus:border-[#D90429] min-h-[42px]"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Final Copy-Ready Prompt Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-extrabold text-neutral-900 dark:text-white">
                متن آماده پرامپت
              </h3>
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
                {prompt.tool}
              </span>
            </div>
            <div
              className={`rounded-2xl bg-[#F8F8FA] dark:bg-[#141112] border border-neutral-200/80 dark:border-white/10 p-4 text-neutral-900 dark:text-neutral-100 whitespace-pre-wrap select-text ${
                preferences.fontSize === 'large'
                  ? 'text-[15.5px] leading-[1.95]'
                  : 'text-[13.5px] sm:text-sm leading-[1.85]'
              }`}
            >
              {finalPrompt}
            </div>
          </div>
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className="px-5 py-3.5 pb-safe border-t border-neutral-100 dark:border-white/10 bg-white dark:bg-[#1E191B] flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold transition min-h-[48px] cursor-pointer active:scale-[0.98] ${
              copiedNow
                ? 'bg-[#15803D] text-white'
                : 'bg-[#D90429] hover:bg-[#B00020] text-white shadow-[0_8px_20px_-8px_rgba(217,4,41,0.55)]'
            }`}
          >
            {copiedNow ? (
              <>
                <Check className="w-4.5 h-4.5" />
                <span>کپی شد!</span>
              </>
            ) : (
              <>
                <Copy className="w-4.5 h-4.5" />
                <span>کپی پرامپت</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(prompt.id)}
            aria-label={isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition cursor-pointer shrink-0 ${
              isFavorite
                ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-500/40 text-[#D99B00]'
                : 'bg-white dark:bg-white/5 border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-300 hover:border-[#D90429]/40'
            }`}
          >
            <Star
              className="w-5 h-5"
              fill={isFavorite ? '#F5B700' : 'none'}
            />
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="اشتراک‌گذاری پرامپت"
            className="w-12 h-12 rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-white/5 text-neutral-600 dark:text-neutral-300 hover:border-[#D90429]/40 flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
