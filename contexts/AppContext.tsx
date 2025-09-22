import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import type { 
  Profile, 
  BranchStatus, 
  Address, 
  CartItem, 
  DeliveryQuote, 
  UserLocation 
} from '@/types/database';

interface AppState {
  session: Session | null;
  profile: Profile | null;
  branchActive: BranchStatus | null;
  userLocation: UserLocation | null;
  addresses: Address[];
  selectedAddress: Address | null;
  cart: CartItem[];
  deliveryQuote: DeliveryQuote | null;
  loading: boolean;
  initialized: boolean;
}

type AppAction =
  | { type: 'SET_SESSION'; payload: Session | null }
  | { type: 'SET_PROFILE'; payload: Profile | null }
  | { type: 'SET_BRANCH_ACTIVE'; payload: BranchStatus | null }
  | { type: 'SET_USER_LOCATION'; payload: UserLocation | null }
  | { type: 'SET_ADDRESSES'; payload: Address[] }
  | { type: 'SET_SELECTED_ADDRESS'; payload: Address | null }
  | { type: 'SET_CART'; payload: CartItem[] }
  | { type: 'ADD_TO_CART'; payload: CartItem }
  | { type: 'UPDATE_CART_ITEM'; payload: { index: number; item: CartItem } }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_DELIVERY_QUOTE'; payload: DeliveryQuote | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_INITIALIZED'; payload: boolean };

const initialState: AppState = {
  session: null,
  profile: null,
  branchActive: null,
  userLocation: null,
  addresses: [],
  selectedAddress: null,
  cart: [],
  deliveryQuote: null,
  loading: true,
  initialized: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_SESSION':
      return { ...state, session: action.payload };
    case 'SET_PROFILE':
      return { ...state, profile: action.payload };
    case 'SET_BRANCH_ACTIVE':
      return { ...state, branchActive: action.payload };
    case 'SET_USER_LOCATION':
      return { ...state, userLocation: action.payload };
    case 'SET_ADDRESSES':
      return { ...state, addresses: action.payload };
    case 'SET_SELECTED_ADDRESS':
      return { ...state, selectedAddress: action.payload };
    case 'SET_CART':
      return { ...state, cart: action.payload };
    case 'ADD_TO_CART':
      return { ...state, cart: [...state.cart, action.payload] };
    case 'UPDATE_CART_ITEM':
      const updatedCart = [...state.cart];
      updatedCart[action.payload.index] = action.payload.item;
      return { ...state, cart: updatedCart };
    case 'REMOVE_FROM_CART':
      return { 
        ...state, 
        cart: state.cart.filter((_, index) => index !== action.payload) 
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'SET_DELIVERY_QUOTE':
      return { ...state, deliveryQuote: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_INITIALIZED':
      return { ...state, initialized: action.payload };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize app state from storage and auth
  useEffect(() => {
    initializeApp();
  }, []);

  // Listen to auth changes
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      dispatch({ type: 'SET_SESSION', payload: session });
      
      if (session?.user) {
        await loadProfile(session.user.id);
        await loadUserAddresses(session.user.id);
      } else {
        dispatch({ type: 'SET_PROFILE', payload: null });
        dispatch({ type: 'SET_ADDRESSES', payload: [] });
        dispatch({ type: 'SET_SELECTED_ADDRESS', payload: null });
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load persisted state from storage
  const initializeApp = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Load persisted data
      const [branchData, cartData, addressData, locationData] = await Promise.all([
        AsyncStorage.getItem('branchActive'),
        AsyncStorage.getItem('cart'),
        AsyncStorage.getItem('selectedAddress'),
        AsyncStorage.getItem('userLocation'),
      ]);

      if (branchData) {
        dispatch({ type: 'SET_BRANCH_ACTIVE', payload: JSON.parse(branchData) });
      }

      if (cartData) {
        dispatch({ type: 'SET_CART', payload: JSON.parse(cartData) });
      }

      if (addressData) {
        dispatch({ type: 'SET_SELECTED_ADDRESS', payload: JSON.parse(addressData) });
      }

      if (locationData) {
        const location = JSON.parse(locationData);
        // Check if location is not too old (1 hour)
        if (Date.now() - location.timestamp < 3600000) {
          dispatch({ type: 'SET_USER_LOCATION', payload: location });
        }
      }

      dispatch({ type: 'SET_INITIALIZED', payload: true });
    } catch (error) {
      console.error('Error initializing app:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const loadProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error loading profile:', error);
        return;
      }

      dispatch({ type: 'SET_PROFILE', payload: data });
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const loadUserAddresses = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('addresses')
        .select('*')
        .eq('user_id', userId)
        .order('is_default', { ascending: false })
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error loading addresses:', error);
        return;
      }

      dispatch({ type: 'SET_ADDRESSES', payload: data || [] });
      
      // Set default address if none selected
      const defaultAddress = data?.find(addr => addr.is_default);
      if (defaultAddress && !state.selectedAddress) {
        dispatch({ type: 'SET_SELECTED_ADDRESS', payload: defaultAddress });
      }
    } catch (error) {
      console.error('Error loading addresses:', error);
    }
  };

  // Persist data to storage when state changes
  useEffect(() => {
    if (state.initialized) {
      AsyncStorage.setItem('branchActive', JSON.stringify(state.branchActive));
    }
  }, [state.branchActive, state.initialized]);

  useEffect(() => {
    if (state.initialized) {
      AsyncStorage.setItem('cart', JSON.stringify(state.cart));
    }
  }, [state.cart, state.initialized]);

  useEffect(() => {
    if (state.initialized) {
      AsyncStorage.setItem('selectedAddress', JSON.stringify(state.selectedAddress));
    }
  }, [state.selectedAddress, state.initialized]);

  useEffect(() => {
    if (state.initialized && state.userLocation) {
      AsyncStorage.setItem('userLocation', JSON.stringify(state.userLocation));
    }
  }, [state.userLocation, state.initialized]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}