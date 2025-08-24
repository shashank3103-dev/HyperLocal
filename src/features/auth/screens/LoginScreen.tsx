import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { AppTextInput } from '@components/TextInput/AppTextInput';
import { Button } from '@components/Button/Button';
import { useAuth } from '../hooks/useAuth';
import { useAppTheme } from '@theme/provider';
import { styles } from './LoginScreen.styles';

export const LoginScreen = () => {
  const { colors, spacing } = useAppTheme();
  const { login, loading, error } = useAuth();
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password');

  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: spacing.xl }]}>
      <Text style={[styles.title, { color: colors.text }]}>Sign in</Text>

      <AppTextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      <AppTextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}

      <Button
        title={loading ? 'Please wait…' : 'Login'}
        onPress={() => login({ email, password })}
        disabled={loading}
      />
    </View>
  );
};
