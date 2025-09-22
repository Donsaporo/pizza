import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import { MapPin, Clock, Phone, ChevronRight } from 'lucide-react-native';
import { BranchSelector } from '@/components/BranchSelector';
import { PromoCard } from '@/components/PromoCard';
import { PoweredByFooter } from '@/components/PoweredByFooter';
import { branches, type Branch } from '@/data/branches';
import { getCurrentLocation, calculateDistance } from '@/utils/location';

export default function HomeScreen() {
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationPermission, setLocationPermission] = useState<boolean>(false);

  useEffect(() => {
    requestLocationAndSuggestBranch();
  }, []);

  const requestLocationAndSuggestBranch = async () => {
    try {
      const location = await getCurrentLocation();
      setUserLocation(location);
      setLocationPermission(true);
      
      // Find closest branch
      let closestBranch = null;
      let minDistance = Infinity;
      
      branches.forEach(branch => {
        const distance = calculateDistance(
          location.lat,
          location.lng,
          branch.coordinates.lat,
          branch.coordinates.lng
        );
        
        if (distance < minDistance) {
          minDistance = distance;
          closestBranch = { ...branch, distance };
        }
      });
      
      if (closestBranch) {
        if (minDistance > 10) {
          Alert.alert(
            'Fuera de cobertura',
            'No hay sucursales disponibles en tu área. La sucursal más cercana está a más de 10km.',
            [{ text: 'OK' }]
          );
        } else if (minDistance > 7.5) {
          Alert.alert(
            'Distancia extendida',
            `La sucursal más cercana (${closestBranch.name}) está a ${minDistance.toFixed(1)}km. Esto está fuera del radio recomendado de 7.5km. ¿Deseas continuar?`,
            [
              { text: 'Cancelar', style: 'cancel' },
              { text: 'Continuar', onPress: () => setSelectedBranch(closestBranch) }
            ]
          );
        } else {
          setSelectedBranch(closestBranch);
        }
      }
    } catch (error) {
      console.error('Error getting location:', error);
      // Set default branch if location fails
      setSelectedBranch(branches[0]);
    }
  };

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
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Pizzarella</Text>
          <Text style={styles.subtitle}>Somos más que pizza 🍕</Text>
        </View>

        {/* Branch Selector */}
        <BranchSelector
          selectedBranch={selectedBranch}
          onBranchSelect={setSelectedBranch}
          userLocation={userLocation}
        />

        {/* Selected Branch Info */}
        {selectedBranch && (
          <View style={styles.branchCard}>
            <View style={styles.branchHeader}>
              <Text style={styles.branchName}>{selectedBranch.name}</Text>
              <View style={[
                styles.statusBadge,
                isOpen(selectedBranch) ? styles.openBadge : styles.closedBadge
              ]}>
                <Text style={[
                  styles.statusText,
                  isOpen(selectedBranch) ? styles.openText : styles.closedText
                ]}>
                  {isOpen(selectedBranch) ? 'Abierto' : 'Cerrado'}
                </Text>
              </View>
            </View>
            
            <View style={styles.branchDetails}>
              <View style={styles.branchDetail}>
                <MapPin size={16} color="#6B7280" />
                <Text style={styles.branchDetailText}>
                  {selectedBranch.distance ? `${selectedBranch.distance.toFixed(1)} km de distancia` : 'Ubicación disponible'}
                </Text>
              </View>
              
              <View style={styles.branchDetail}>
                <Clock size={16} color="#6B7280" />
                <Text style={styles.branchDetailText}>
                  {selectedBranch.hours.open} - {selectedBranch.hours.close} (todos los días)
                </Text>
              </View>
              
              <View style={styles.branchDetail}>
                <Phone size={16} color="#6B7280" />
                <Text style={styles.branchDetailText}>{selectedBranch.phone}</Text>
              </View>
            </View>

            {selectedBranch.distance && selectedBranch.distance <= 10 && (
              <View style={styles.deliveryInfo}>
                <Text style={styles.deliveryTitle}>Costo de delivery:</Text>
                <Text style={styles.deliveryPrice}>
                  ${selectedBranch.distance <= 5 ? '2.50' : '3.50'}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Promotions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Promociones Especiales</Text>
          <PromoCard
            title="Pizza Familiar + Gaseosa"
            description="Pizza familiar de tu elección + gaseosa 1.5L"
            discount="20% OFF"
            image="https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg"
            validUntil="31 de Enero"
          />
          <PromoCard
            title="Combo Pasta"
            description="Cualquier pasta + ensalada + pan de ajo"
            discount="$15.99"
            image="https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg"
            validUntil="28 de Enero"
          />
        </View>

        {/* Quick Access */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categorías Populares</Text>
          <View style={styles.categoryGrid}>
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🍕</Text>
              <Text style={styles.categoryName}>Pizzas</Text>
              <ChevronRight size={16} color="#6B7280" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🍝</Text>
              <Text style={styles.categoryName}>Pastas</Text>
              <ChevronRight size={16} color="#6B7280" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🥗</Text>
              <Text style={styles.categoryName}>Ensaladas</Text>
              <ChevronRight size={16} color="#6B7280" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🥪</Text>
              <Text style={styles.categoryName}>Emparedados</Text>
              <ChevronRight size={16} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        <PoweredByFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'System', // Would use Playfair Display in production
  },
  subtitle: {
    fontSize: 16,
    color: '#FEE2E2',
    marginTop: 4,
  },
  branchCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  branchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  branchName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  openBadge: {
    backgroundColor: '#DCFCE7',
  },
  closedBadge: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  openText: {
    color: '#16A34A',
  },
  closedText: {
    color: '#DC2626',
  },
  branchDetails: {
    gap: 8,
  },
  branchDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  branchDetailText: {
    fontSize: 14,
    color: '#6B7280',
  },
  deliveryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  deliveryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  deliveryPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  categoryGrid: {
    gap: 12,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  categoryName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
});