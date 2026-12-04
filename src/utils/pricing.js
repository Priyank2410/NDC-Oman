export const FREE_DELIVERY_THRESHOLD = 999;
export const STANDARD_DELIVERY_CHARGE = 50;

/**
 * Determine unit price in INR for a cart item based on its explicit price or package size.
 */
export const getItemUnitPrice = (item) => {
  if (typeof item?.price === 'number' && !Number.isNaN(item.price) && item.price > 0) {
    return item.price;
  }
  const packText = (item?.pack || '').toLowerCase();
  const numMatch = packText.match(/(\d+(?:\.\d+)?)/);
  const weightOrVol = numMatch ? parseFloat(numMatch[1]) : 1;

  if (packText.includes('kg')) {
    return Math.round(weightOrVol * 120);
  }
  if (packText.includes('l') && !packText.includes('ml')) {
    return Math.round(weightOrVol * 140);
  }
  if (packText.includes('ml') || packText.includes('g')) {
    return Math.max(80, Math.round((weightOrVol / 500) * 110));
  }
  return 250;
};

/**
 * Calculate total item count, subtotal, delivery charge, and final total in INR.
 */
export const calculateCartTotals = (cartItems) => {
  const totalItemsCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const subtotalAmount = cartItems.reduce(
    (sum, item) => sum + getItemUnitPrice(item) * (item.quantity || 1),
    0
  );
  const deliveryCharges =
    subtotalAmount > 0 && subtotalAmount < FREE_DELIVERY_THRESHOLD
      ? STANDARD_DELIVERY_CHARGE
      : 0;
  const totalAmount = subtotalAmount + deliveryCharges;

  return {
    totalItemsCount,
    subtotalAmount,
    deliveryCharges,
    totalAmount
  };
};
