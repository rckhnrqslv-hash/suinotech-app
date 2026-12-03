export function sanitizeInput(text: string, maxLength: number = 120): string {
  if (!text) return '';
  return text
    .replace(/[<>;"'\\]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function sanitizePositiveNumber(value: string): number {
  const cleaned = value.replace(',', '.').replace(/[^0-9.]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) || parsed < 0 ? 0 : parsed;
}
