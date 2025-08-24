import { StyleSheet } from "react-native";
import { spacing, typography } from "@theme/index";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  title: {
    ...typography.h2,
    marginBottom: spacing.md,
  },
});
