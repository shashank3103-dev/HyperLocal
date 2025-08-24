import { StyleSheet } from "react-native";
import { typography, spacing } from "@theme/index";

export const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 14,
    alignItems: "center",
  },
  text: {
    ...typography.body,
    fontWeight: "600",
  },
});
