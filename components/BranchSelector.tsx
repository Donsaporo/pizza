import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { MapPin, Clock, ChevronDown } from 'lucide-react-native';
import { branches, type Branch } from '@/data/branches';
import { calculateDistance } from '@/utils/location';

interface BranchSelectorProps {
  selectedBranch: Branch | null;
  onBranchSelect: (branch: Branch) => void;
  userLocation: { lat: number; lng: number } | null;
}

export function BranchSelector({ selectedBranch, onBranchSelect, userLocation }: BranchSelectorProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const branchesWithDistance = branches.map(branch => {
    if (userLocation) {
      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        branch.coordinates.lat,
        branch.coordinates.lng
      );
      return { ...branch, distance };
    }
    return branch;
  }).sort((a, b) => (a.distance || 0) - (b.distance || 0));

  const isOpen = (branch: Branch) => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;
    
    const [openHour, openMinute] = branch.hours.open.split(':').map(Number);
    const [closeHour, closeMinute] = branch.hours.close.split(':').map(Number);
    
    const openTime = openHour * 60 + openMinute;
    const closeTime = closeHour * 60 + closeMinute;
    
    return currentTime >= openTime && currentTime <= closeTime;
  };

  return (
    <View style={styles.container}>
      {/* Selected Branch Display */}
      <TouchableOpacity
        style={styles.selector}
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <View style={styles.selectorContent}>
          <MapPin size={20} color="#DC2626" />
          <Text style={styles.selectorText}>
            {selectedBranch ? selectedBranch.name : 'Seleccionar sucursal'}
          </Text>
        </View>
        <ChevronDown 
          size={20} 
          color="#6B7280" 
          style={[styles.chevron, isExpanded && styles.chevronRotated]} 
        />
      </TouchableOpacity>

      {/* Branch List */}
      {isExpanded && (
        <View style={styles.dropdown}>
          <ScrollView style={styles.branchList}>
            {branchesWithDistance.map((branch) => (
              <TouchableOpacity
                key={branch.id}
                style={[
                  styles.branchItem,
                  selectedBranch?.id === branch.id && styles.branchItemSelected
                ]}
                onPress={() => {
                  onBranchSelect(branch);
                  setIsExpanded(false);
                }}
              >
                <View style={styles.branchInfo}>
                  <Text style={[
                    styles.branchName,
                    selectedBranch?.id === branch.id && styles.branchNameSelected
                  ]}>
                    {branch.name}
                  </Text>
                  <View style={styles.branchDetails}>
                    <View style={styles.branchDetail}>
                      <Clock size={12} color="#6B7280" />
                      <Text style={styles.branchDetailText}>
                        {branch.hours.open} - {branch.hours.close}
                      </Text>
                    </View>
                    {branch.distance && (
                      <Text style={styles.branchDistance}>
                        {branch.distance.toFixed(1)} km
                      </Text>
                    )}
                  </View>
                </View>
                <View style={[
                  styles.statusIndicator,
                  isOpen(branch) ? styles.openIndicator : styles.closedIndicator
                ]} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 1000,
  },
  selector: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: -12,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectorContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectorText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginLeft: 8,
  },
  chevron: {
    transform: [{ rotate: '0deg' }],
  },
  chevronRotated: {
    transform: [{ rotate: '180deg' }],
  },
  dropdown: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 8,
    borderRadius: 12,
    maxHeight: 240,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  branchList: {
    padding: 8,
  },
  branchItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  branchItemSelected: {
    backgroundColor: '#FEE2E2',
  },
  branchInfo: {
    flex: 1,
  },
  branchName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  branchNameSelected: {
    color: '#DC2626',
  },
  branchDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  branchDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  branchDetailText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  branchDistance: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DC2626',
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 12,
  },
  openIndicator: {
    backgroundColor: '#16A34A',
  },
  closedIndicator: {
    backgroundColor: '#DC2626',
  },
});