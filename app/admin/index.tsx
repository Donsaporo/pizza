import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { ShoppingBag, Package, Megaphone, Store, Users, ChartBar as BarChart3, Clock, DollarSign } from 'lucide-react-native';
import { PoweredByFooter } from '@/components/PoweredByFooter';
import { BranchSelector } from '@/components/BranchSelector';
import { router } from 'expo-router';

export default function AdminDashboard() {
  const [selectedBranch, setSelectedBranch] = React.useState(null);

  const stats = [
    { title: 'Pedidos hoy', value: '24', icon: ShoppingBag, color: '#3B82F6' },
    { title: 'Ventas hoy', value: '$1,248', icon: DollarSign, color: '#10B981' },
    { title: 'Pendientes', value: '5', icon: Clock, color: '#F59E0B' },
    { title: 'Productos', value: '89', icon: Package, color: '#8B5CF6' },
  ];

  const menuItems = [
    {
      title: 'Gestión de Pedidos',
      subtitle: 'Ver y gestionar pedidos en tiempo real',
      icon: ShoppingBag,
      route: '/admin/orders',
      color: '#3B82F6',
    },
    {
      title: 'Productos',
      subtitle: 'Administrar menú y disponibilidad',
      icon: Package,
      route: '/admin/products',
      color: '#10B981',
    },
    {
      title: 'Promociones',
      subtitle: 'Crear y gestionar ofertas especiales',
      icon: Megaphone,
      route: '/admin/promos',
      color: '#F59E0B',
    },
    {
      title: 'Sucursales',
      subtitle: 'Configurar horarios y zonas de delivery',
      icon: Store,
      route: '/admin/branches',
      color: '#EF4444',
    },
    {
      title: 'Usuarios',
      subtitle: 'Gestionar usuarios y permisos',
      icon: Users,
      route: '/admin/users',
      color: '#8B5CF6',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Panel de Administración</Text>
        <View style={styles.headerSubtitle}>
          <BarChart3 size={16} color="#FFFFFF" />
          <Text style={styles.subtitle}>Dashboard</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Branch Selector */}
        <View style={styles.section}>
          <BranchSelector
            selectedBranch={selectedBranch}
            onBranchSelect={setSelectedBranch}
            userLocation={null}
          />
        </View>

        {/* Stats Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resumen de hoy</Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
                  <stat.icon size={24} color={stat.color} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statTitle}>{stat.title}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gestión</Text>
          <View style={styles.menuGrid}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.menuCard}
                onPress={() => router.push(item.route as any)}
              >
                <View style={[styles.menuIcon, { backgroundColor: `${item.color}20` }]}>
                  <item.icon size={24} color={item.color} />
                </View>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </TouchableOpacity>
            ))}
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
  header: {
    backgroundColor: '#1F2937',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#D1D5DB',
    marginLeft: 6,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    flex: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  menuGrid: {
    gap: 16,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    alignSelf: 'flex-start',
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
});