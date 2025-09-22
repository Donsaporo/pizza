import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function PoweredByFooter() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>Powered by Obzide Tech</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
});