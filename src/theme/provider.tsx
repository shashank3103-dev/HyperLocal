import React, { createContext, useContext } from 'react';
import { colors } from './colors';
import { spacing } from './spacing';
import { typography } from './typography';

export const theme = { colors, spacing, typography };

type Theme = typeof theme;
const ThemeContext = createContext<Theme>(theme);

export const AppThemeProvider: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useAppTheme = () => useContext(ThemeContext);
