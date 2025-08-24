import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './ProfileScreen.styles';
import { useAppTheme } from '@theme/provider';

export const ProfileScreen = () => {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Profile</Text>
    </View>
  );
};
