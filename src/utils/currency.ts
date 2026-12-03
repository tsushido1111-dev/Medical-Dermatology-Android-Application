// Расчётная цена в тенге по курсу 1 USD = 458.566 KZT (03.12.2026).
// Для демонстрационного приложения; перед реальными оплатами курс следует получать с сервера.
export const USD_TO_KZT = 458.566;
export function formatKZT(usd: number): string {
  const value = Math.round(usd * USD_TO_KZT);
  return `${value.toLocaleString('ru-RU')} ₸`;
}
