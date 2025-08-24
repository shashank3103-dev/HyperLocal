import React from 'react';
import { Text, TouchableOpacity, ViewStyle } from 'react-native';
import { useAppTheme } from '@theme/provider';
import { styles } from './styles';

type Props = { title: string; onPress: () => void; style?: ViewStyle; disabled?: boolean };

export const Button: React.FC<Props> = ({ title, onPress, style, disabled }) => {
  const { colors } = useAppTheme();
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[
        styles.button,
        { backgroundColor: colors.primary, opacity: disabled ? 0.6 : 1 },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={[styles.text, { color: colors.primaryTextOn }]}>{title}</Text>
    </TouchableOpacity>
  );
};
