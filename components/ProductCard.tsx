import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Plus, Minus } from 'lucide-react-native';
import { type Product } from '@/data/menu';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const handleAddToCart = () => {
    Alert.alert('Añadir al carrito', `${product.name} añadido al carrito`, [
      { text: 'OK' }
    ]);
  };

  const handleProductDetail = () => {
    Alert.alert('Detalle del producto', 'Pantalla de detalle en desarrollo', [
      { text: 'OK' }
    ]);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleProductDetail}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>
        
        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            {product.sizes.length > 1 ? (
              <Text style={styles.priceFrom}>Desde ${product.sizes[0].price}</Text>
            ) : (
              <Text style={styles.price}>${product.sizes[0].price}</Text>
            )}
          </View>
          
          <TouchableOpacity 
            style={styles.addButton}
            onPress={handleAddToCart}
          >
            <Plus size={16} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        
        {!product.available && (
          <View style={styles.unavailableOverlay}>
            <Text style={styles.unavailableText}>No disponible</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
    position: 'relative',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flex: 1,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  priceFrom: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
  },
  unavailableOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  unavailableText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});