import { supabase } from '@/lib/supabase';
import type { 
  Profile, 
  Address, 
  BranchStatus, 
  Category, 
  Product, 
  BranchProductPrice,
  ProductAddon,
  OptionGroup,
  OptionValue,
  Order,
  OrderItem,
  CartItem,
} from '@/types/database';

// Profile operations
export async function createOrUpdateProfile(profile: Partial<Profile> & { id: string }) {
  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      id: profile.id,
      phone: profile.phone!,
      full_name: profile.full_name || null,
      email: profile.email || null,
      role: profile.role || 'customer',
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Address operations
export async function createAddress(address: Omit<Address, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('addresses')
    .insert(address)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateAddress(id: string, updates: Partial<Address>) {
  const { data, error } = await supabase
    .from('addresses')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteAddress(id: string) {
  const { error } = await supabase
    .from('addresses')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

export async function setDefaultAddress(userId: string, addressId: string) {
  // First, remove default from all user addresses
  await supabase
    .from('addresses')
    .update({ is_default: false })
    .eq('user_id', userId);

  // Then set the new default
  const { data, error } = await supabase
    .from('addresses')
    .update({ is_default: true })
    .eq('id', addressId)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Branch operations
export async function getBranches(): Promise<BranchStatus[]> {
  const { data, error } = await supabase
    .from('v_branch_status')
    .select('*')
    .eq('active', true)
    .order('name');

  if (error) throw error;
  return data || [];
}

export async function getBranchById(id: string): Promise<BranchStatus | null> {
  const { data, error } = await supabase
    .from('v_branch_status')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching branch:', error);
    return null;
  }
  
  return data;
}

// Product operations
export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('active', true)
    .order('sort_order');

  if (error) throw error;
  return data || [];
}

export async function getProducts(categoryId?: string): Promise<Product[]> {
  let query = supabase
    .from('products')
    .select('*')
    .eq('active', true);

  if (categoryId) {
    query = query.eq('category_id', categoryId);
  }

  const { data, error } = await query.order('name');

  if (error) throw error;
  return data || [];
}

export async function getProductById(id: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .eq('active', true)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data;
}

export async function getBranchProductPrices(branchId: string, productId?: string): Promise<BranchProductPrice[]> {
  let query = supabase
    .from('branch_product_prices')
    .select('*, product_sizes(*)')
    .eq('branch_id', branchId)
    .eq('available', true);

  if (productId) {
    query = query.eq('product_id', productId);
  }

  const { data, error } = await query;

  if (error) throw error;
  return data || [];
}

export async function getProductAddons(branchId: string, productId: string): Promise<ProductAddon[]> {
  const { data, error } = await supabase
    .from('product_addons')
    .select('*')
    .eq('branch_id', branchId)
    .eq('product_id', productId)
    .eq('active', true);

  if (error) throw error;
  return data || [];
}

export async function getProductOptions(productId: string): Promise<(OptionGroup & { values: OptionValue[] })[]> {
  const { data: groups, error: groupsError } = await supabase
    .from('option_groups')
    .select('*')
    .eq('product_id', productId)
    .eq('active', true)
    .order('sort_order');

  if (groupsError) throw groupsError;

  if (!groups || groups.length === 0) {
    return [];
  }

  const groupIds = groups.map(g => g.id);
  
  const { data: values, error: valuesError } = await supabase
    .from('option_values')
    .select('*')
    .in('group_id', groupIds)
    .eq('active', true)
    .order('sort_order');

  if (valuesError) throw valuesError;

  return groups.map(group => ({
    ...group,
    values: values?.filter(v => v.group_id === group.id) || [],
  }));
}

// Order operations
export async function createOrder(orderData: {
  branch_id: string;
  address_id: string;
  payment_method: 'yappy' | 'card' | 'cash';
  items_subtotal: number;
  delivery_fee: number;
  token_discount?: number;
  total: number;
  items: CartItem[];
}): Promise<Order> {
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      branch_id: orderData.branch_id,
      address_id: orderData.address_id,
      payment_method: orderData.payment_method,
      items_subtotal: orderData.items_subtotal,
      delivery_fee: orderData.delivery_fee,
      token_discount: orderData.token_discount || 0,
      total: orderData.total,
      status: 'confirmed',
    })
    .select()
    .single();

  if (orderError) throw orderError;

  // Create order items
  const orderItems = orderData.items.map(item => ({
    order_id: order.id,
    product_id: item.product_id,
    size_id: item.size_id,
    quantity: item.quantity,
    unit_price: item.unit_price,
    note: item.note || null,
  }));

  const { data: createdItems, error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems)
    .select();

  if (itemsError) throw itemsError;

  // Create order item options
  const itemOptions: Array<{
    order_item_id: string;
    option_value_id: string;
    quantity: number;
  }> = [];

  orderData.items.forEach((cartItem, cartIndex) => {
    const orderItem = createdItems?.[cartIndex];
    if (orderItem) {
      cartItem.options.forEach(option => {
        itemOptions.push({
          order_item_id: orderItem.id,
          option_value_id: option.option_value_id,
          quantity: option.quantity,
        });
      });
    }
  });

  if (itemOptions.length > 0) {
    const { error: optionsError } = await supabase
      .from('order_item_options')
      .insert(itemOptions);

    if (optionsError) throw optionsError;
  }

  return order;
}

export async function getUserOrders(userId?: string): Promise<Order[]> {
  let query = supabase
    .from('orders')
    .select('*, branches(name), addresses(street, label)');

  if (userId) {
    query = query.eq('user_id', userId);
  }

  const { data, error } = await query
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from('orders')
    .select(`
      *,
      branches(name, phone),
      addresses(street, label),
      order_items(
        *,
        products(name),
        product_sizes(label),
        order_item_options(
          *,
          option_values(name, price_delta)
        )
      )
    `)
    .eq('id', orderId)
    .single();

  if (error) {
    console.error('Error fetching order:', error);
    return null;
  }

  return data;
}

export async function updateOrderStatus(
  orderId: string, 
  status: Order['status']
): Promise<Order> {
  const { data, error } = await supabase
    .from('orders')
    .update({ 
      status,
      updated_at: new Date().toISOString() 
    })
    .eq('id', orderId)
    .select()
    .single();

  if (error) throw error;
  return data;
}