import * as Location from 'expo-location';
import type { UserLocation, DeliveryQuote, BranchStatus, BranchDeliveryRule } from '@/types/database';
import { supabase } from '@/lib/supabase';

// Haversine formula to calculate distance between two coordinates
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return distance;
}

function toRad(value: number): number {
  return (value * Math.PI) / 180;
}

export async function getCurrentLocation(): Promise<UserLocation> {
  try {
    // Request location permission
    const { status } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      throw new Error('Location permission not granted');
    }

    // Get current position
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
      timeInterval: 1000,
      distanceInterval: 10,
    });

    return {
      lat: location.coords.latitude,
      lng: location.coords.longitude,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('Error getting location:', error);
    
    // Fallback to Panama City coordinates
    return {
      lat: 9.0083,
      lng: -79.5264,
      timestamp: Date.now(),
    };
  }
}

export async function calculateDeliveryQuote(
  userLocation: UserLocation,
  branch: BranchStatus
): Promise<DeliveryQuote> {
  const distance = calculateDistance(
    userLocation.lat,
    userLocation.lng,
    branch.lat,
    branch.lng
  );

  // Get delivery rules for this branch
  const { data: deliveryRules } = await supabase
    .from('branch_delivery_rules')
    .select('*')
    .eq('branch_id', branch.id)
    .order('dist_min_km', { ascending: true });

  let fee = 0;
  let isDeliverable = false;
  let message: string | undefined;

  if (deliveryRules && deliveryRules.length > 0) {
    // Find applicable rule
    const applicableRule = deliveryRules.find(rule => 
      distance >= rule.dist_min_km && distance <= rule.dist_max_km
    );

    if (applicableRule) {
      fee = applicableRule.fee;
      isDeliverable = true;
    }
  } else {
    // Fallback to hardcoded rules if no rules in database
    if (distance <= 5) {
      fee = 2.50;
      isDeliverable = true;
    } else if (distance <= 10) {
      fee = 3.50;
      isDeliverable = true;
    }
  }

  // Check if beyond maximum radius
  if (distance > branch.radius_max_km) {
    isDeliverable = false;
    message = `Fuera de área de cobertura. La sucursal ${branch.name} entrega hasta ${branch.radius_max_km}km.`;
  } else if (distance > branch.radius_recommended_km) {
    message = `Fuera del radio recomendado (${branch.radius_recommended_km}km), pero dentro del área de entrega.`;
  }

  return {
    distance_km: distance,
    fee,
    is_within_recommended: distance <= branch.radius_recommended_km,
    is_deliverable: isDeliverable,
    message,
  };
}

export function formatDistance(distance: number): string {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance.toFixed(1)}km`;
}

// Find the closest available branch to user location
export async function findClosestBranch(
  userLocation: UserLocation
): Promise<BranchStatus | null> {
  try {
    const { data: branches } = await supabase
      .from('v_branch_status')
      .select('*')
      .eq('active', true)
      .eq('is_open_now', true);

    if (!branches || branches.length === 0) {
      return null;
    }

    let closestBranch: BranchStatus | null = null;
    let minDistance = Infinity;

    for (const branch of branches) {
      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        branch.lat,
        branch.lng
      );

      // Only consider branches within their delivery radius
      if (distance <= branch.radius_max_km && distance < minDistance) {
        minDistance = distance;
        closestBranch = branch;
      }
    }

    return closestBranch;
  } catch (error) {
    console.error('Error finding closest branch:', error);
    return null;
  }
}