import React from 'react';
import { View, Text } from 'react-native';
import { useAppTheme } from '@theme/provider';
import { styles } from './RegisterScreen.styles';

export const RegisterScreen = () => {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Create account</Text>
    </View>
  );
};
