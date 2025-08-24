import React from 'react';
import { TextInput, TextInputProps, View } from 'react-native';
import { useAppTheme } from '@theme/provider';
import { styles } from './styles';

export const AppTextInput: React.FC<TextInputProps> = (props) => {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.wrapper, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      <TextInput
        placeholderTextColor={colors.muted}
        style={[styles.input, { color: colors.text }]}
        {...props}
      />
    </View>
  );
};
