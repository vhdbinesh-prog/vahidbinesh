export type CategoryGroupId =
  | 'content'
  | 'marketing'
  | 'education'
  | 'tech'
  | 'business'
  | 'lifestyle'
  | 'creative'
  | 'academic';

export interface CategoryGroup {
  id: CategoryGroupId;
  label: string;
  color: string;
}

export interface CategorySeed {
  id: string;
  name: string;
  shortName: string;
  description: string;
  groupId: CategoryGroupId;
  iconName: string;
  tileBg: string;
  iconColor: string;
  featured?: boolean;
  role: string;
  defaultAudience: string;
  defaultTool: string;
  /** First 8 are FREE, next 17 are PREMIER (total strictly 25 per category) */
  tasks: Array<{
    title: string;
    subtitle: string;
    goal: string;
    variables: string[];
    customPrompt?: string;
    customTip?: string;
  }>;
}

export interface Category {
  id: string;
  name: string;
  shortName: string;
  description: string;
  groupId: CategoryGroupId;
  iconName: string;
  tileBg: string;
  iconColor: string;
  featured: boolean;
  totalCount: number;
  freeCount: number;
  premierCount: number;
  defaultTool: string;
}

export interface PromptItem {
  id: string;
  categoryId: string;
  categoryName: string;
  orderInCategory: number; // 1..25
  title: string;
  description: string;
  explanation: string;
  promptText: string;
  variables: string[];
  isFree: boolean; // true for order 1..8
  difficulty: 'ساده' | 'متوسط' | 'حرفه‌ای';
  tool: string;
  badgeBg: string;
  badgeColor: string;
  iconIndex: number;
}

export type AppTab = 'home' | 'favorites' | 'history' | 'settings';

export type ActiveView =
  | { kind: 'tab'; tab: AppTab }
  | { kind: 'categories'; initialGroup?: CategoryGroupId | 'all' }
  | { kind: 'category'; categoryId: string }
  | { kind: 'search'; initialQuery?: string };

export interface HistoryEntry {
  promptId: string;
  viewedAt: number;
  copied?: boolean;
}

export interface PurchaseState {
  isPremier: boolean;
  purchasedAt?: number;
  orderId?: string;
  sku: string;
  amountToman: number;
  source?: 'bazaar_sandbox' | 'restore';
}

export interface UserPreferences {
  fontSize: 'normal' | 'large';
  autoCopyTip: boolean;
}
