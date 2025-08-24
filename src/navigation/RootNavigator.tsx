import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from '@constants/index';
import { AuthStack } from './stacks/AuthStack';
import { MainTabs } from './stacks/MainTabs';
import { useAppSelector } from '@store/index';

export type RootStackParamList = { [ROUTES.AUTH]: undefined; [ROUTES.MAIN]: undefined };
const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  const token = useAppSelector((s) => s.auth.token);
  const isAuthed = Boolean(token);
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthed ? (
        <Stack.Screen name={ROUTES.MAIN} component={MainTabs} />
      ) : (
        <Stack.Screen name={ROUTES.AUTH} component={AuthStack} />
      )}
    </Stack.Navigator>
  );
};
