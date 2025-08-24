import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ROUTES } from '@constants/index';
import { HomeScreen } from '../../features/home/screens/HomeScreen';
import { OrdersScreen } from '../../features/orders/screens/OrdersScreen';
import { ProfileScreen } from '../../features/profile/screens/ProfileScreen';

export type MainTabParamList = {
  [ROUTES.HOME]: undefined;
  [ROUTES.ORDERS]: undefined;
  [ROUTES.PROFILE]: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabs = () => (
  <Tab.Navigator screenOptions={{ headerShown: false }}>
    <Tab.Screen name={ROUTES.HOME} component={HomeScreen} />
    <Tab.Screen name={ROUTES.ORDERS} component={OrdersScreen} />
    <Tab.Screen name={ROUTES.PROFILE} component={ProfileScreen} />
  </Tab.Navigator>
);
