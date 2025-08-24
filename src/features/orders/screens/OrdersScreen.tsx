import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './OrdersScreen.styles';
import { useAppTheme } from '@theme/provider';

export const OrdersScreen = () => {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Orders</Text>
    </View>
  );
};
