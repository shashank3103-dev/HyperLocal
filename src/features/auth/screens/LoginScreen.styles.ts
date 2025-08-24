import { StyleSheet } from "react-native";
import { spacing, typography } from "@theme/index";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    ...typography.h1,
    marginBottom: spacing.lg,
  },
  error: {
    marginTop: spacing.sm,
  },
});
