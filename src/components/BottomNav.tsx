import React from 'react';
import { Clock, Home, Settings, Star } from 'lucide-react';
import { AppTab } from '../types';

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  favoritesCount: number;
}

const ITEMS: Array<{
  id: AppTab;
  label: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number; fill?: string }>;
}> = [
  { id: 'home', label: 'خانه', Icon: Home },
  { id: 'favorites', label: 'علاقه‌مندی‌ها', Icon: Star },
  { id: 'history', label: 'تاریخچه', Icon: Clock },
  { id: 'settings', label: 'تنظیمات', Icon: Settings },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  favoritesCount,
}) => {
  return (
    <nav
      aria-label="ناوبری اصلی"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 dark:bg-[#191618]/95 backdrop-blur-md border-t border-neutral-200/80 dark:border-white/10 pb-safe"
    >
      <div className="grid grid-cols-4 h-15 max-w-2xl mx-auto">
        {ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'text-[#D90429] font-semibold'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 font-medium'
              }`}
            >
              <span className="relative flex items-center justify-center">
                <Icon
                  className="w-[22px] h-[22px]"
                  strokeWidth={isActive ? 2.3 : 1.8}
                  fill={isActive && (id === 'home' || id === 'favorites') ? 'currentColor' : 'none'}
                />
                {id === 'favorites' && favoritesCount > 0 && (
                  <span className="sr-only">{favoritesCount} مورد ذخیره شده</span>
                )}
              </span>
              <span className="text-[11px] leading-tight">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
