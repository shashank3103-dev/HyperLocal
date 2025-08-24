import React from 'react';
import { Platform, StatusBar } from 'react-native';
import { useAppTheme } from '@theme/provider';

export const AppStatusBar = () => {
  const { colors } = useAppTheme();
  return (
    <StatusBar
      translucent
      backgroundColor="transparent"
      barStyle={Platform.OS === 'android' ? 'dark-content' : 'dark-content'}
    />
  );
};
