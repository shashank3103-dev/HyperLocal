import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './HomeScreen.styles';
import { useAppTheme } from '@theme/provider';

export const HomeScreen = () => {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Home</Text>
      <Text style={{ color: colors.muted }}>Build your hyperlocal modules here.</Text>
    </View>
  );
};
