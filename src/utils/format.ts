const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: number | string): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatToman(amount: number): string {
  const formatted = amount.toLocaleString('en-US');
  return `${toPersianDigits(formatted)} تومان`;
}

export function formatRelativeTimeFa(timestamp: number): string {
  const diffSec = Math.max(1, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return 'لحظاتی پیش';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${toPersianDigits(diffMin)} دقیقه پیش`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${toPersianDigits(diffHour)} ساعت پیش`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 7) return `${toPersianDigits(diffDay)} روز پیش`;
  return new Date(timestamp).toLocaleDateString('fa-IR');
}

export function applyVariablesToPrompt(
  promptText: string,
  values: Record<string, string>
): string {
  return promptText.replace(/\[([^\]]+)\]/g, (fullMatch, rawKey: string) => {
    const val = values[rawKey]?.trim();
    return val ? val : fullMatch;
  });
}
