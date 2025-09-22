import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Clock, MapPin, Phone, Package } from 'lucide-react-native';
import { PoweredByFooter } from '@/components/PoweredByFooter';
import { OrderCard } from '@/components/OrderCard';

// Mock data for demonstration
const mockOrders = [
  {
    id: '001',
    status: 'preparing',
    branch: 'Costa del Este',
    items: [
      { name: 'Pizza Margherita Familiar', quantity: 1, price: 18.50 },
      { name: 'Coca Cola 1.5L', quantity: 1, price: 3.00 },
    ],
    total: 24.00,
    deliveryFee: 2.50,
    orderDate: '2025-01-27 19:30',
    estimatedTime: '35-45 min',
    address: 'Costa del Este, Avenida Principal',
    phone: '6517-7272',
  },
  {
    id: '002',
    status: 'delivered',
    branch: 'Clayton',
    items: [
      { name: 'Pasta Alfredo Regular', quantity: 2, price: 24.00 },
      { name: 'Ensalada Caesar', quantity: 1, price: 8.50 },
    ],
    total: 35.00,
    deliveryFee: 3.50,
    orderDate: '2025-01-26 20:15',
    estimatedTime: 'Entregado',
    address: 'Clayton, Residencial Los Alamos',
    phone: '6901-2300',
  },
];

const statusConfig = {
  confirmed: { label: 'Confirmado', color: '#3B82F6', bgColor: '#DBEAFE' },
  preparing: { label: 'Preparando', color: '#F59E0B', bgColor: '#FEF3C7' },
  ready: { label: 'Listo', color: '#10B981', bgColor: '#D1FAE5' },
  onWay: { label: 'En camino', color: '#8B5CF6', bgColor: '#EDE9FE' },
  delivered: { label: 'Entregado', color: '#16A34A', bgColor: '#DCFCE7' },
  cancelled: { label: 'Cancelado', color: '#DC2626', bgColor: '#FEE2E2' },
};

export default function OrdersScreen() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredOrders = selectedFilter === 'all' 
    ? mockOrders 
    : mockOrders.filter(order => order.status === selectedFilter);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mis Pedidos</Text>
      </View>

      {/* Filters */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.filtersScroll}
        contentContainerStyle={styles.filtersContainer}
      >
        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === 'all' && styles.filterButtonActive
          ]}
          onPress={() => setSelectedFilter('all')}
        >
          <Text style={[
            styles.filterButtonText,
            selectedFilter === 'all' && styles.filterButtonTextActive
          ]}>
            Todos
          </Text>
        </TouchableOpacity>
        
        {Object.entries(statusConfig).map(([key, config]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.filterButton,
              selectedFilter === key && styles.filterButtonActive
            ]}
            onPress={() => setSelectedFilter(key)}
          >
            <Text style={[
              styles.filterButtonText,
              selectedFilter === key && styles.filterButtonTextActive
            ]}>
              {config.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Orders List */}
      <ScrollView style={styles.ordersScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.ordersContainer}>
          {filteredOrders.length === 0 ? (
            <View style={styles.emptyState}>
              <Package size={64} color="#9CA3AF" />
              <Text style={styles.emptyTitle}>No hay pedidos</Text>
              <Text style={styles.emptySubtitle}>
                {selectedFilter === 'all' 
                  ? 'Aún no has realizado ningún pedido'
                  : `No hay pedidos con estado "${statusConfig[selectedFilter]?.label}"`
                }
              </Text>
            </View>
          ) : (
            filteredOrders.map((order) => (
              <OrderCard key={order.id} order={order} statusConfig={statusConfig} />
            ))
          )}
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
  header: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  filtersScroll: {
    backgroundColor: '#FFFFFF',
    maxHeight: 60,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterButtonActive: {
    backgroundColor: '#DC2626',
    borderColor: '#DC2626',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
  },
  ordersScroll: {
    flex: 1,
  },
  ordersContainer: {
    padding: 20,
    gap: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 40,
  },
});