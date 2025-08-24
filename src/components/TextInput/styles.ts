import { StyleSheet } from "react-native";
import { spacing } from "@theme/index";

export const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    marginBottom: spacing.md,
  },
  input: {
    paddingVertical: spacing.sm,
  },
});
