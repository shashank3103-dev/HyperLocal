import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { AppThemeProvider } from '@theme/provider';
import { RootNavigator } from '@navigation/RootNavigator';
import { persistor, store } from '@store/index';
import { AppStatusBar } from '@components/AppStatusBar/AppStatusBar';

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: 'transparent',
  },
};

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <AppThemeProvider>
            <NavigationContainer theme={navTheme}>
              <AppStatusBar />
              <RootNavigator />
            </NavigationContainer>
          </AppThemeProvider>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}
