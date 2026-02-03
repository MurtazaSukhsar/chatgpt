import { Pressable, StyleSheet, Text } from "react-native";

import { colors, radius, spacing, typography } from "../styles/theme";

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
}

export function PrimaryButton({ label, onPress }: PrimaryButtonProps) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    alignItems: "center"
  },
  label: {
    color: colors.surface,
    ...typography.body,
    fontWeight: "600"
  }
});
