import type { CartItem, Product, ProductSize, BranchProductPrice, ProductAddon, OptionValue } from '@/types/database';

export function calculateCartItemPrice(item: CartItem): number {
  let price = item.unit_price;
  
  // Add option prices
  item.options.forEach(option => {
    price += option.price_delta * option.quantity;
  });

  // Add addon prices
  item.addons.forEach(addon => {
    price += addon.price_delta;
  });

  return price * item.quantity;
}

export function calculateCartSubtotal(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + calculateCartItemPrice(item), 0);
}

export function calculateCartTotal(subtotal: number, deliveryFee: number, tokenDiscount: number = 0): number {
  return Math.max(0, subtotal + deliveryFee - tokenDiscount);
}

export function generateCartItemKey(item: Omit<CartItem, 'quantity'>): string {
  const optionsKey = item.options
    .sort((a, b) => a.option_value_id.localeCompare(b.option_value_id))
    .map(opt => `${opt.option_value_id}:${opt.quantity}`)
    .join(',');
  
  const addonsKey = item.addons
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(addon => addon.name)
    .join(',');

  return `${item.product_id}:${item.size_id}:${optionsKey}:${addonsKey}:${item.note || ''}`;
}

export function findSimilarCartItem(cart: CartItem[], newItem: Omit<CartItem, 'quantity'>): number {
  const newItemKey = generateCartItemKey(newItem);
  
  return cart.findIndex(item => {
    const existingItemKey = generateCartItemKey({
      product_id: item.product_id,
      size_id: item.size_id,
      unit_price: item.unit_price,
      note: item.note,
      options: item.options,
      addons: item.addons,
    });
    
    return existingItemKey === newItemKey;
  });
}

export function validateCartItem(item: CartItem): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!item.product_id) {
    errors.push('Producto requerido');
  }

  if (!item.size_id) {
    errors.push('Tamaño requerido');
  }

  if (item.quantity <= 0) {
    errors.push('Cantidad debe ser mayor a 0');
  }

  if (item.unit_price <= 0) {
    errors.push('Precio unitario inválido');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function getCartItemsCount(cart: CartItem[]): number {
  return cart.reduce((total, item) => total + item.quantity, 0);
}