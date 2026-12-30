import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Diamond,
  Heart,
  Loader2,
  ShoppingCart,
  X,
  Zap,
} from 'lucide-react';
import { CATALOG_STATS } from '../data/promptCatalog';
import { BAZAAR_CONFIG, startBazaarPurchase } from '../utils/bazaar';
import { formatToman, toPersianDigits } from '../utils/format';
import { PurchaseState } from '../types';

const CROWN_IMG = '/src/assets/images/promptyar_premier_crown_1798634878466.jpg';

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
  onPurchased: (purchase: PurchaseState, isNativeBridge: boolean) => void;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({
  open,
  onClose,
  onPurchased,
}) => {
  const [processing, setProcessing] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorText(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !processing) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, processing, onClose]);

  if (!open) return null;

  const handleBuy = async () => {
    setProcessing(true);
    setErrorText(null);
    const result = await startBazaarPurchase();
    setProcessing(false);
    if (result.ok && result.purchase) {
      onPurchased(result.purchase, result.isNativeBridge);
      return;
    }
    setErrorText('پرداخت تکمیل نشد. لطفاً دوباره تلاش کنید.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="paywall-title"
      onClick={() => !processing && onClose()}
    >
      <div
        className="relative w-full sm:max-w-[460px] max-h-[94vh] overflow-y-auto no-scrollbar rounded-t-[30px] sm:rounded-[30px] bg-gradient-to-b from-[#231416] via-[#2B1518] to-[#1A1012] text-white shadow-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          disabled={processing}
          aria-label="بستن صفحه خرید"
          className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/55 text-white/90 flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Crown Artwork Header */}
        <div className="relative h-44 sm:h-48 w-full overflow-hidden">
          <img
            src={CROWN_IMG}
            alt="تاج طلایی نسخه پریمیر پرامپت‌یار"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#261417] via-transparent to-[#231416]/20"
          />
        </div>

        {/* Main Content */}
        <div className="px-6 pb-6 -mt-6 relative z-10 text-center space-y-5">
          <div>
            <h2
              id="paywall-title"
              className="text-2xl font-black text-[#FFD23F] tracking-tight"
            >
              نسخه پریمیر پرامپت‌یار
            </h2>
            <p className="mt-2 text-sm text-white/85 leading-relaxed">
              دسترسی دائمی به تمام{' '}
              <span className="font-bold text-white tabular-nums">
                {toPersianDigits(CATALOG_STATS.totalPrompts)}
              </span>{' '}
              پرامپت و{' '}
              <span className="font-bold text-white tabular-nums">
                {toPersianDigits(CATALOG_STATS.totalCategories)}
              </span>{' '}
              دسته‌بندی حرفه‌ای
            </p>
          </div>

          {/* Feature Checklist */}
          <ul className="space-y-2.5 text-right max-w-xs mx-auto">
            {[
              `باز کردن کامل همه ${toPersianDigits(CATALOG_STATS.totalCategories)} دسته‌بندی تخصصی`,
              `دسترسی به ${toPersianDigits(CATALOG_STATS.totalPremier)} پرامپت ویژه قفل‌شده`,
              'خرید یک‌باره و دائمی بدون تمدید ماهانه',
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-sm text-white/90"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F5B700] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Primary Golden CTA */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleBuy}
              disabled={processing}
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-l from-[#F5B700] via-[#FFD23F] to-[#F5B700] hover:brightness-105 active:scale-[0.98] disabled:opacity-75 text-[#1B1200] font-black text-base py-3.5 px-6 shadow-[0_12px_28px_-10px_rgba(245,183,0,0.55)] transition min-h-[54px] cursor-pointer tabular-nums"
            >
              {processing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>در حال اتصال به درگاه کافه‌بازار...</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  <span>خرید نسخه پریمیر · {formatToman(BAZAAR_CONFIG.priceToman)}</span>
                </>
              )}
            </button>

            {errorText && (
              <p className="text-xs text-rose-300 font-medium">{errorText}</p>
            )}

            <p className="text-[11px] text-white/60 leading-relaxed">
              پرداخت درون‌برنامه‌ای امن از طریق {BAZAAR_CONFIG.bazaarChannelName} (کد محصول:{' '}
              <span className="font-mono text-white/75" dir="ltr">
                {BAZAAR_CONFIG.productSku}
              </span>
              ). در نسخه پیش‌نمایش وب، این دکمه حالت آزمایشی خرید را فعال می‌کند.
            </p>
          </div>

          {/* Why Prompt Yar (3 tiles matching poster) */}
          <div className="pt-1 space-y-2.5">
            <p className="text-sm font-bold text-white/85">چرا پرامپت‌یار؟</p>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'سرعت بالا', Icon: Zap, color: '#FFD23F' },
                { label: 'تنوع بی‌نظیر', Icon: Diamond, color: '#60A5FA' },
                { label: 'کاربری ساده', Icon: Heart, color: '#FB7185' },
              ].map(({ label, Icon, color }) => (
                <div
                  key={label}
                  className="rounded-2xl bg-white/[0.06] border border-white/10 py-3.5 px-2 flex flex-col items-center gap-1.5"
                >
                  <Icon className="w-5.5 h-5.5" style={{ color }} />
                  <span className="text-[11px] sm:text-xs font-bold text-white/90">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Mascot Banner */}
          <div className="rounded-2xl bg-gradient-to-l from-[#FFE4E6] to-[#FFF1F2] text-[#1A1A1F] p-3.5 flex items-center gap-3 text-right">
            <img
              src="/logo.png"
              alt="لوگوی پرامپت‌یار"
              className="w-12 h-12 rounded-2xl shrink-0 shadow-sm object-cover"
            />
            <div>
              <p className="text-sm font-black leading-snug text-[#8D0019]">
                یک بار هزینه کنید...
              </p>
              <p className="text-xs font-bold text-neutral-700 mt-0.5">
                تا همیشه با ۱۳۰۰ پرامپت حرفه‌ای بدرخشید!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
