import { PurchaseState } from '../types';

export const BAZAAR_CONFIG = {
  packageName: 'ir.promptyar.app',
  productSku: 'prompt_yar_premier_lifetime',
  productTitle: 'نسخه پریمیر دائمی پرامپت‌یار',
  priceToman: 420000,
  priceRial: 4200000,
  freePromptsPerCategory: 8,
  totalCategories: 52,
  promptsPerCategory: 25,
  totalPrompts: 1300,
  totalFreePrompts: 416,
  totalPremierPrompts: 884,
  developerEmail: 'support@promptyar.ir',
  bazaarChannelName: 'کافه‌بازار',
} as const;

/**
 * Poolakey / Cafe Bazaar Android Bridge Hook.
 * When wrapped in a Capacitor/WebView Android shell for Cafe Bazaar,
 * `window.CafeBazaarBilling.purchase(sku)` handles the real Poolakey payment intent.
 * In web preview / standalone PWA mode, a clean sandbox confirmation flow is provided.
 */
interface CafeBazaarBridge {
  purchase?: (sku: string) => Promise<{ success: boolean; orderId?: string }>;
  restore?: (sku: string) => Promise<{ purchased: boolean; orderId?: string }>;
}

declare global {
  interface Window {
    CafeBazaarBilling?: CafeBazaarBridge;
  }
}

export async function startBazaarPurchase(): Promise<{
  ok: boolean;
  purchase?: PurchaseState;
  isNativeBridge: boolean;
}> {
  if (typeof window !== 'undefined' && window.CafeBazaarBilling?.purchase) {
    try {
      const result = await window.CafeBazaarBilling.purchase(BAZAAR_CONFIG.productSku);
      if (result.success) {
        return {
          ok: true,
          isNativeBridge: true,
          purchase: {
            isPremier: true,
            purchasedAt: Date.now(),
            orderId: result.orderId || `CB-${Date.now().toString(36).toUpperCase()}`,
            sku: BAZAAR_CONFIG.productSku,
            amountToman: BAZAAR_CONFIG.priceToman,
            source: 'bazaar_sandbox',
          },
        };
      }
      return { ok: false, isNativeBridge: true };
    } catch {
      return { ok: false, isNativeBridge: true };
    }
  }

  // Simulated short delay to mirror the Cafe Bazaar billing sheet confirmation
  await new Promise((resolve) => setTimeout(resolve, 650));

  return {
    ok: true,
    isNativeBridge: false,
    purchase: {
      isPremier: true,
      purchasedAt: Date.now(),
      orderId: `CB-PREVIEW-${Math.floor(100000 + Math.random() * 899999)}`,
      sku: BAZAAR_CONFIG.productSku,
      amountToman: BAZAAR_CONFIG.priceToman,
      source: 'bazaar_sandbox',
    },
  };
}
