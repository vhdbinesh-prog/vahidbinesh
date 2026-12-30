import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Crown,
  Search,
  WifiOff,
  CheckCircle2,
} from 'lucide-react';
import {
  ActiveView,
  AppTab,
  Category,
  CategoryGroupId,
  HistoryEntry,
  PromptItem,
  PurchaseState,
  UserPreferences,
} from './types';
import { CATALOG_STATS, getCategoryById } from './data/promptCatalog';
import { BAZAAR_CONFIG } from './utils/bazaar';
import { toPersianDigits } from './utils/format';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useOnlineStatus } from './hooks/usePWAInstall';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { CategoriesView } from './components/CategoriesView';
import { CategoryDetailView } from './components/CategoryDetailView';
import { SearchView } from './components/SearchView';
import {
  FavoritesView,
  HistoryView,
  SettingsView,
} from './components/FavoritesHistorySettings';
import { PromptReaderModal } from './components/PromptReaderModal';
import { PaywallModal } from './components/PaywallModal';
import { CategoryIcon } from './components/AppIcons';

const DEFAULT_PURCHASE: PurchaseState = {
  isPremier: false,
  sku: BAZAAR_CONFIG.productSku,
  amountToman: BAZAAR_CONFIG.priceToman,
};

const DEFAULT_PREFS: UserPreferences = {
  fontSize: 'normal',
  autoCopyTip: true,
};

export default function App() {
  const [view, setView] = useState<ActiveView>({ kind: 'tab', tab: 'home' });
  const [viewStack, setViewStack] = useState<ActiveView[]>([]);
  const [activePrompt, setActivePrompt] = useState<PromptItem | null>(null);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>(
    'promptyar_favorites_v1',
    []
  );
  const [history, setHistory] = useLocalStorage<HistoryEntry[]>(
    'promptyar_history_v1',
    []
  );
  const [recentCategoryIds, setRecentCategoryIds] = useLocalStorage<string[]>(
    'promptyar_recent_cats_v1',
    []
  );
  const [purchase, setPurchase, resetPurchase] = useLocalStorage<PurchaseState>(
    'promptyar_purchase_v1',
    DEFAULT_PURCHASE
  );
  const [isDark, setIsDark] = useLocalStorage<boolean>('promptyar_dark_v1', false);
  const [preferences, setPreferences] = useLocalStorage<UserPreferences>(
    'promptyar_prefs_v1',
    DEFAULT_PREFS
  );

  const isOnline = useOnlineStatus();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Quick `/` shortcut to search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        e.key === '/' &&
        target?.tagName !== 'INPUT' &&
        target?.tagName !== 'TEXTAREA' &&
        !activePrompt &&
        !paywallOpen
      ) {
        e.preventDefault();
        setViewStack((prev) => [...prev, view]);
        setView({ kind: 'search' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [view, activePrompt, paywallOpen]);

  const favoriteIdSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const recentCategories = useMemo(
    () =>
      recentCategoryIds
        .map((id) => getCategoryById(id))
        .filter((c): c is Category => Boolean(c)),
    [recentCategoryIds]
  );

  const currentTab: AppTab = view.kind === 'tab' ? view.tab : 'home';

  const navigateTo = useCallback(
    (next: ActiveView) => {
      setViewStack((prev) => [...prev.slice(-12), view]);
      setView(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [view]
  );

  const goBack = useCallback(() => {
    setViewStack((prev) => {
      if (prev.length === 0) {
        setView({ kind: 'tab', tab: 'home' });
        return [];
      }
      const nextStack = [...prev];
      const previous = nextStack.pop()!;
      setView(previous);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return nextStack;
    });
  }, []);

  const selectTab = useCallback((tab: AppTab) => {
    setViewStack([]);
    setView({ kind: 'tab', tab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openCategory = useCallback(
    (cat: Category) => {
      setRecentCategoryIds((prev) =>
        [cat.id, ...prev.filter((id) => id !== cat.id)].slice(0, 6)
      );
      navigateTo({ kind: 'category', categoryId: cat.id });
    },
    [navigateTo, setRecentCategoryIds]
  );

  const openAllCategories = useCallback(
    (group: CategoryGroupId | 'all' = 'all') => {
      navigateTo({ kind: 'categories', initialGroup: group });
    },
    [navigateTo]
  );

  const recordHistory = useCallback(
    (promptId: string, copied = false) => {
      setHistory((prev) => {
        const existing = prev.find((h) => h.promptId === promptId);
        const entry: HistoryEntry = {
          promptId,
          viewedAt: Date.now(),
          copied: copied || Boolean(existing?.copied),
        };
        return [entry, ...prev.filter((h) => h.promptId !== promptId)].slice(0, 80);
      });
    },
    [setHistory]
  );

  const handleSelectPrompt = useCallback(
    (prompt: PromptItem) => {
      if (!prompt.isFree && !purchase.isPremier) {
        setPaywallOpen(true);
        return;
      }
      recordHistory(prompt.id, false);
      setActivePrompt(prompt);
    },
    [purchase.isPremier, recordHistory]
  );

  const handleToggleFavorite = useCallback(
    (promptId: string) => {
      setFavoriteIds((prev) => {
        const exists = prev.includes(promptId);
        showToast(
          exists
            ? 'از علاقه‌مندی‌ها حذف شد.'
            : 'در علاقه‌مندی‌ها ذخیره شد.'
        );
        return exists ? prev.filter((id) => id !== promptId) : [promptId, ...prev];
      });
    },
    [setFavoriteIds, showToast]
  );

  const handlePurchased = useCallback(
    (newPurchase: PurchaseState, isNativeBridge: boolean) => {
      setPurchase(newPurchase);
      setPaywallOpen(false);
      showToast(
        isNativeBridge
          ? 'نسخه پریمیر با موفقیت فعال شد!'
          : 'نسخه پریمیر (حالت پیش‌نمایش) فعال شد؛ تمام ۱۳۰۰ پرامپت باز است!'
      );
    },
    [setPurchase, showToast]
  );

  const activeCategory =
    view.kind === 'category' ? getCategoryById(view.categoryId) : undefined;

  const isSubView = view.kind !== 'tab';

  // Header Title resolution
  let mobileTitle = 'پرامپت‌یار';
  let mobileSubtitle: string | null = null;
  if (view.kind === 'categories') {
    mobileTitle = 'همه دسته‌بندی‌ها';
    mobileSubtitle = `${toPersianDigits(CATALOG_STATS.totalCategories)} دسته · ${toPersianDigits(CATALOG_STATS.totalPrompts)} پرامپت`;
  } else if (view.kind === 'category' && activeCategory) {
    mobileTitle = activeCategory.name;
    mobileSubtitle = purchase.isPremier
      ? `تمام ${toPersianDigits(activeCategory.totalCount)} پرامپت این دسته باز است`
      : `${toPersianDigits(activeCategory.freeCount)} پرامپت رایگان · سایر موارد با نسخه پریمیر`;
  } else if (view.kind === 'search') {
    mobileTitle = 'جستجو در پرامپت‌ها';
  } else if (view.kind === 'tab') {
    if (view.tab === 'favorites') mobileTitle = 'علاقه‌مندی‌ها';
    if (view.tab === 'history') mobileTitle = 'تاریخچه';
    if (view.tab === 'settings') mobileTitle = 'تنظیمات';
  }

  return (
    <div className="min-h-screen bg-[#F6F6F8] dark:bg-[#141112] text-[#1A1A1F] dark:text-neutral-100 flex flex-col">
      {/* Top App Bar (Vibrant Crimson Red matching the poster) */}
      <header className="sticky top-0 z-30 bg-[#D90429] text-white shadow-[0_6px_20px_-10px_rgba(176,0,32,0.65)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 lg:h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Right Zone (Brand or Sub-view Back + Title) */}
          <div className="flex items-center gap-2.5 min-w-0">
            {isSubView ? (
              <button
                type="button"
                onClick={goBack}
                aria-label="بازگشت"
                className="w-10 h-10 -mr-2 rounded-xl flex items-center justify-center hover:bg-white/15 active:scale-95 transition cursor-pointer shrink-0"
              >
                <ArrowRight className="w-5.5 h-5.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => selectTab('home')}
                className="flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <img
                  src="/logo.png"
                  alt="لوگوی پرامپت‌یار"
                  className="w-9 h-9 rounded-xl shadow-sm object-cover ring-1 ring-white/25"
                />
                <span className="text-lg font-black tracking-tight text-white">
                  پرامپت‌یار
                </span>
              </button>
            )}

            {isSubView && (
              <div className="flex items-center gap-2.5 min-w-0">
                {activeCategory && (
                  <div
                    className="w-8 h-8 rounded-xl hidden sm:flex items-center justify-center shrink-0"
                    style={{ backgroundColor: activeCategory.tileBg }}
                  >
                    <CategoryIcon
                      name={activeCategory.iconName}
                      className="w-4.5 h-4.5"
                      style={{ color: activeCategory.iconColor }}
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold leading-tight truncate">
                    {mobileTitle}
                  </div>
                  {mobileSubtitle && (
                    <div className="text-[11px] text-white/85 truncate tabular-nums">
                      {mobileSubtitle}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Desktop Center Nav (clean single-line links) */}
          <nav
            aria-label="منوی دسکتاپ"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-white/90"
          >
            {(
              [
                { id: 'home', label: 'خانه', active: view.kind === 'tab' && view.tab === 'home', onClick: () => selectTab('home') },
                { id: 'categories', label: 'دسته‌بندی‌ها', active: view.kind === 'categories' || view.kind === 'category', onClick: () => openAllCategories('all') },
                { id: 'favorites', label: 'علاقه‌مندی‌ها', active: view.kind === 'tab' && view.tab === 'favorites', onClick: () => selectTab('favorites') },
                { id: 'history', label: 'تاریخچه', active: view.kind === 'tab' && view.tab === 'history', onClick: () => selectTab('history') },
                { id: 'settings', label: 'تنظیمات', active: view.kind === 'tab' && view.tab === 'settings', onClick: () => selectTab('settings') },
              ] as const
            ).map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={nav.onClick}
                className={`py-1 transition whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  nav.active
                    ? 'text-white border-[#FFD23F]'
                    : 'text-white/85 border-transparent hover:text-white'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>

          {/* Left Zone (1 primary contextual action) */}
          <div className="flex items-center gap-2 shrink-0">
            {view.kind !== 'search' && (
              <button
                type="button"
                onClick={() => navigateTo({ kind: 'search' })}
                aria-label="جستجو"
                className="w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/15 active:scale-95 transition cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
            {!purchase.isPremier ? (
              <button
                type="button"
                onClick={() => setPaywallOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFD23F] hover:bg-[#FFC71F] text-[#1A1300] text-xs font-black min-h-[38px] cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
              >
                <Crown className="w-3.5 h-3.5" fill="#1A1300" />
                <span>نسخه پریمیر</span>
              </button>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#FFD23F] whitespace-nowrap shrink-0">
                <Crown className="w-4 h-4" fill="#FFD23F" />
                <span>پریمیر فعال</span>
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-24 lg:pb-10">
        {view.kind === 'tab' && view.tab === 'home' && (
          <HomeView
            isPremier={purchase.isPremier}
            onOpenAllCategories={openAllCategories}
            onOpenCategory={openCategory}
            onOpenSearch={() => navigateTo({ kind: 'search' })}
            onOpenPaywall={() => setPaywallOpen(true)}
            recentCategories={recentCategories}
          />
        )}

        {view.kind === 'categories' && (
          <CategoriesView
            initialGroup={view.initialGroup}
            isPremier={purchase.isPremier}
            onSelectCategory={openCategory}
          />
        )}

        {view.kind === 'category' && activeCategory && (
          <CategoryDetailView
            category={activeCategory}
            isPremier={purchase.isPremier}
            favoriteIds={favoriteIdSet}
            onSelectPrompt={handleSelectPrompt}
            onOpenPaywall={() => setPaywallOpen(true)}
          />
        )}

        {view.kind === 'search' && (
          <SearchView
            initialQuery={view.initialQuery}
            isPremier={purchase.isPremier}
            onSelectCategory={openCategory}
            onSelectPrompt={handleSelectPrompt}
          />
        )}

        {view.kind === 'tab' && view.tab === 'favorites' && (
          <FavoritesView
            favoriteIds={favoriteIds}
            isPremier={purchase.isPremier}
            onSelectPrompt={handleSelectPrompt}
            onRemoveFavorite={handleToggleFavorite}
            onExplore={() => openAllCategories('all')}
          />
        )}

        {view.kind === 'tab' && view.tab === 'history' && (
          <HistoryView
            entries={history}
            isPremier={purchase.isPremier}
            onSelectPrompt={handleSelectPrompt}
            onClearHistory={() => {
              setHistory([]);
              showToast('تاریخچه پاک شد.');
            }}
            onExplore={() => openAllCategories('all')}
          />
        )}

        {view.kind === 'tab' && view.tab === 'settings' && (
          <SettingsView
            purchase={purchase}
            isDark={isDark}
            preferences={preferences}
            onToggleTheme={() => setIsDark((d) => !d)}
            onChangePreferences={setPreferences}
            onOpenPaywall={() => setPaywallOpen(true)}
            onResetPurchase={resetPurchase}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <BottomNav
        activeTab={currentTab}
        onSelectTab={selectTab}
        favoritesCount={favoriteIds.length}
      />

      {/* Offline Mode Indicator */}
      {!isOnline && (
        <div className="fixed bottom-20 lg:bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-xl bg-amber-600 text-white px-3.5 py-2 text-xs font-bold shadow-lg">
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>حالت آفلاین — پرامپت‌ها در دسترس هستند</span>
        </div>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[60] inline-flex items-center gap-2 rounded-2xl bg-[#1A1A1F] dark:bg-white text-white dark:text-[#1A1A1F] px-4 py-2.5 text-xs sm:text-sm font-bold shadow-xl whitespace-nowrap max-w-[92vw] animate-sheet-up"
        >
          <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
          <span className="truncate">{toast}</span>
        </div>
      )}

      {/* Interactive Prompt Reader Sheet */}
      <PromptReaderModal
        prompt={activePrompt}
        isFavorite={activePrompt ? favoriteIdSet.has(activePrompt.id) : false}
        preferences={preferences}
        onClose={() => setActivePrompt(null)}
        onToggleFavorite={handleToggleFavorite}
        onCopied={(id) => recordHistory(id, true)}
        onShowToast={showToast}
      />

      {/* Cafe Bazaar Premier Paywall Sheet */}
      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        onPurchased={handlePurchased}
      />
    </div>
  );
}
