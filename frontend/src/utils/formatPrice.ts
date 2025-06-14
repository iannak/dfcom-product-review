export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price);
};

export function fixPriceFromDb(price: number): number {
  // Se o valor for menor que 1000, provavelmente está errado (ex: 1.190 ao invés de 1190)
  if (price < 1000) {
    return price * 1000;
  }
  return price;
} 