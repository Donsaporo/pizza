export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          phone: string;
          full_name: string | null;
          email: string | null;
          role: 'customer' | 'admin';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          phone: string;
          full_name?: string | null;
          email?: string | null;
          role?: 'customer' | 'admin';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          phone?: string;
          full_name?: string | null;
          email?: string | null;
          role?: 'customer' | 'admin';
          created_at?: string;
          updated_at?: string;
        };
      };
      addresses: {
        Row: {
          id: string;
          user_id: string;
          label: string;
          street: string;
          details: string | null;
          lat: number;
          lng: number;
          is_default: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          label: string;
          street: string;
          details?: string | null;
          lat: number;
          lng: number;
          is_default?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          label?: string;
          street?: string;
          details?: string | null;
          lat?: number;
          lng?: number;
          is_default?: boolean;
          created_at?: string;
        };
      };
      branches: {
        Row: {
          id: string;
          code: string;
          name: string;
          phone: string;
          lat: number;
          lng: number;
          radius_recommended_km: number;
          radius_max_km: number;
          active: boolean;
        };
        Insert: {
          id?: string;
          code: string;
          name: string;
          phone: string;
          lat: number;
          lng: number;
          radius_recommended_km?: number;
          radius_max_km?: number;
          active?: boolean;
        };
        Update: {
          id?: string;
          code?: string;
          name?: string;
          phone?: string;
          lat?: number;
          lng?: number;
          radius_recommended_km?: number;
          radius_max_km?: number;
          active?: boolean;
        };
      };
      branch_hours: {
        Row: {
          id: string;
          branch_id: string;
          weekday: number;
          opens: string;
          closes: string;
        };
        Insert: {
          id?: string;
          branch_id: string;
          weekday: number;
          opens: string;
          closes: string;
        };
        Update: {
          id?: string;
          branch_id?: string;
          weekday?: number;
          opens?: string;
          closes?: string;
        };
      };
      branch_delivery_rules: {
        Row: {
          id: string;
          branch_id: string;
          dist_min_km: number;
          dist_max_km: number;
          fee: number;
        };
        Insert: {
          id?: string;
          branch_id: string;
          dist_min_km: number;
          dist_max_km: number;
          fee: number;
        };
        Update: {
          id?: string;
          branch_id?: string;
          dist_min_km?: number;
          dist_max_km?: number;
          fee?: number;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          sort_order: number;
          active: boolean;
        };
        Insert: {
          id?: string;
          name: string;
          sort_order?: number;
          active?: boolean;
        };
        Update: {
          id?: string;
          name?: string;
          sort_order?: number;
          active?: boolean;
        };
      };
      products: {
        Row: {
          id: string;
          category_id: string;
          name: string;
          description: string;
          gluten_free_available: boolean;
          active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          name: string;
          description: string;
          gluten_free_available?: boolean;
          active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          category_id?: string;
          name?: string;
          description?: string;
          gluten_free_available?: boolean;
          active?: boolean;
          created_at?: string;
        };
      };
      product_sizes: {
        Row: {
          id: string;
          code: 'ONE' | 'REG' | 'FAM';
          label: string;
        };
        Insert: {
          id?: string;
          code: 'ONE' | 'REG' | 'FAM';
          label: string;
        };
        Update: {
          id?: string;
          code?: 'ONE' | 'REG' | 'FAM';
          label?: string;
        };
      };
      branch_product_prices: {
        Row: {
          branch_id: string;
          product_id: string;
          size_id: string;
          price: number;
          available: boolean;
        };
        Insert: {
          branch_id: string;
          product_id: string;
          size_id: string;
          price: number;
          available?: boolean;
        };
        Update: {
          branch_id?: string;
          product_id?: string;
          size_id?: string;
          price?: number;
          available?: boolean;
        };
      };
      product_addons: {
        Row: {
          id: string;
          branch_id: string;
          product_id: string;
          name: string;
          price_delta: number;
          active: boolean;
        };
        Insert: {
          id?: string;
          branch_id: string;
          product_id: string;
          name: string;
          price_delta: number;
          active?: boolean;
        };
        Update: {
          id?: string;
          branch_id?: string;
          product_id?: string;
          name?: string;
          price_delta?: number;
          active?: boolean;
        };
      };
      option_groups: {
        Row: {
          id: string;
          product_id: string;
          name: string;
          min_select: number;
          max_select: number;
          sort_order: number;
          active: boolean;
        };
        Insert: {
          id?: string;
          product_id: string;
          name: string;
          min_select?: number;
          max_select?: number;
          sort_order?: number;
          active?: boolean;
        };
        Update: {
          id?: string;
          product_id?: string;
          name?: string;
          min_select?: number;
          max_select?: number;
          sort_order?: number;
          active?: boolean;
        };
      };
      option_values: {
        Row: {
          id: string;
          group_id: string;
          name: string;
          price_delta: number;
          sort_order: number;
          active: boolean;
        };
        Insert: {
          id?: string;
          group_id: string;
          name: string;
          price_delta?: number;
          sort_order?: number;
          active?: boolean;
        };
        Update: {
          id?: string;
          group_id?: string;
          name?: string;
          price_delta?: number;
          sort_order?: number;
          active?: boolean;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          branch_id: string;
          address_id: string;
          status: 'confirmed' | 'preparing' | 'ready' | 'on_way' | 'delivered' | 'cancelled';
          payment_method: 'yappy' | 'card' | 'cash';
          items_subtotal: number;
          delivery_fee: number;
          token_discount: number;
          total: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          branch_id: string;
          address_id: string;
          status?: 'confirmed' | 'preparing' | 'ready' | 'on_way' | 'delivered' | 'cancelled';
          payment_method: 'yappy' | 'card' | 'cash';
          items_subtotal: number;
          delivery_fee: number;
          token_discount?: number;
          total: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          branch_id?: string;
          address_id?: string;
          status?: 'confirmed' | 'preparing' | 'ready' | 'on_way' | 'delivered' | 'cancelled';
          payment_method?: 'yappy' | 'card' | 'cash';
          items_subtotal?: number;
          delivery_fee?: number;
          token_discount?: number;
          total?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          size_id: string;
          quantity: number;
          unit_price: number;
          note: string | null;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id: string;
          size_id: string;
          quantity: number;
          unit_price: number;
          note?: string | null;
        };
        Update: {
          id?: string;
          order_id?: string;
          product_id?: string;
          size_id?: string;
          quantity?: number;
          unit_price?: number;
          note?: string | null;
        };
      };
      order_item_options: {
        Row: {
          id: string;
          order_item_id: string;
          option_value_id: string;
          quantity: number;
        };
        Insert: {
          id?: string;
          order_item_id: string;
          option_value_id: string;
          quantity: number;
        };
        Update: {
          id?: string;
          order_item_id?: string;
          option_value_id?: string;
          quantity?: number;
        };
      };
      payments: {
        Row: {
          id: string;
          order_id: string;
          provider: 'yappy' | 'card' | 'cash';
          status: string;
          external_ref: string | null;
          amount: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          provider: 'yappy' | 'card' | 'cash';
          status: string;
          external_ref?: string | null;
          amount: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          provider?: 'yappy' | 'card' | 'cash';
          status?: string;
          external_ref?: string | null;
          amount?: number;
          created_at?: string;
        };
      };
    };
    Views: {
      v_branch_status: {
        Row: {
          id: string;
          code: string;
          name: string;
          phone: string;
          lat: number;
          lng: number;
          radius_recommended_km: number;
          radius_max_km: number;
          active: boolean;
          is_open_now: boolean;
        };
      };
    };
  };
}

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Address = Database['public']['Tables']['addresses']['Row'];
export type Branch = Database['public']['Tables']['branches']['Row'];
export type BranchStatus = Database['public']['Views']['v_branch_status']['Row'];
export type Category = Database['public']['Tables']['categories']['Row'];
export type Product = Database['public']['Tables']['products']['Row'];
export type ProductSize = Database['public']['Tables']['product_sizes']['Row'];
export type BranchProductPrice = Database['public']['Tables']['branch_product_prices']['Row'];
export type ProductAddon = Database['public']['Tables']['product_addons']['Row'];
export type OptionGroup = Database['public']['Tables']['option_groups']['Row'];
export type OptionValue = Database['public']['Tables']['option_values']['Row'];
export type Order = Database['public']['Tables']['orders']['Row'];
export type OrderItem = Database['public']['Tables']['order_items']['Row'];
export type OrderItemOption = Database['public']['Tables']['order_item_options']['Row'];
export type Payment = Database['public']['Tables']['payments']['Row'];
export type BranchDeliveryRule = Database['public']['Tables']['branch_delivery_rules']['Row'];

// Cart types
export interface CartItem {
  product_id: string;
  size_id: string;
  quantity: number;
  unit_price: number;
  note?: string;
  options: Array<{
    option_value_id: string;
    quantity: number;
    price_delta: number;
    name: string;
  }>;
  addons: Array<{
    name: string;
    price_delta: number;
  }>;
}

export interface DeliveryQuote {
  distance_km: number;
  fee: number;
  is_within_recommended: boolean;
  is_deliverable: boolean;
  message?: string;
}

export interface UserLocation {
  lat: number;
  lng: number;
  timestamp: number;
}