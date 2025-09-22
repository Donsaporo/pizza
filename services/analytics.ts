import AsyncStorage from '@react-native-async-storage/async-storage';

type EventType = 
  | 'branch_selected'
  | 'product_viewed'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'checkout_started'
  | 'checkout_completed'
  | 'order_placed'
  | 'app_opened'
  | 'location_granted'
  | 'location_denied';

interface AnalyticsEvent {
  event: EventType;
  timestamp: number;
  data?: Record<string, any>;
}

class Analytics {
  private events: AnalyticsEvent[] = [];
  private readonly STORAGE_KEY = '@pizzarella_analytics';
  private readonly MAX_EVENTS = 1000;

  constructor() {
    this.loadEvents();
  }

  async track(event: EventType, data?: Record<string, any>) {
    const analyticsEvent: AnalyticsEvent = {
      event,
      timestamp: Date.now(),
      data,
    };

    this.events.push(analyticsEvent);

    // Keep only the last MAX_EVENTS
    if (this.events.length > this.MAX_EVENTS) {
      this.events = this.events.slice(-this.MAX_EVENTS);
    }

    await this.saveEvents();

    // Log in development
    if (__DEV__) {
      console.log('📊 Analytics:', event, data || '');
    }
  }

  async getEvents(eventType?: EventType, limit?: number): Promise<AnalyticsEvent[]> {
    let filteredEvents = [...this.events];

    if (eventType) {
      filteredEvents = filteredEvents.filter(e => e.event === eventType);
    }

    if (limit) {
      filteredEvents = filteredEvents.slice(-limit);
    }

    return filteredEvents.sort((a, b) => b.timestamp - a.timestamp);
  }

  async clearEvents() {
    this.events = [];
    await AsyncStorage.removeItem(this.STORAGE_KEY);
  }

  private async loadEvents() {
    try {
      const stored = await AsyncStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        this.events = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error loading analytics events:', error);
    }
  }

  private async saveEvents() {
    try {
      await AsyncStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.events));
    } catch (error) {
      console.error('Error saving analytics events:', error);
    }
  }

  // Convenience methods
  async trackBranchSelection(branchId: string, branchName: string, distance?: number) {
    await this.track('branch_selected', { branchId, branchName, distance });
  }

  async trackProductView(productId: string, productName: string, categoryId: string) {
    await this.track('product_viewed', { productId, productName, categoryId });
  }

  async trackAddToCart(productId: string, quantity: number, price: number) {
    await this.track('add_to_cart', { productId, quantity, price, total: quantity * price });
  }

  async trackCheckoutStarted(itemCount: number, subtotal: number) {
    await this.track('checkout_started', { itemCount, subtotal });
  }

  async trackOrderPlaced(orderId: string, total: number, paymentMethod: string) {
    await this.track('order_placed', { orderId, total, paymentMethod });
  }
}

export const analytics = new Analytics();