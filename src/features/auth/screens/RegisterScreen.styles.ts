import { StyleSheet } from "react-native";
import { spacing, typography } from "@theme/index";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.xl,
  },
  title: {
    ...typography.h1,
  },
});
