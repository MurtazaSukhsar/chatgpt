import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";

import { PrimaryButton } from "../../components/PrimaryButton";
import { Screen } from "../../components/Screen";
import { supabase } from "../../lib/supabase";
import { colors, spacing, typography } from "../../styles/theme";

export default function ForcePasswordChangeScreen() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleUpdate = async () => {
    if (password.length < 8) {
      Alert.alert("Password too short", "Use at least 8 characters.");
      return;
    }

    if (password !== confirm) {
      Alert.alert("Passwords do not match", "Please confirm your new password.");
      return;
    }

    try {
      setIsSaving(true);
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        throw error;
      }
      Alert.alert("Password updated", "Your password has been changed.");
    } catch (error) {
      Alert.alert("Update failed", error instanceof Error ? error.message : "Try again later.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Screen>
      <Text style={styles.title}>Force password change</Text>
      <Text style={styles.subtitle}>
        Require users to update their password before accessing the app.
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>New password</Text>
        <TextInput
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.label}>Confirm new password</Text>
        <TextInput
          style={styles.input}
          secureTextEntry
          value={confirm}
          onChangeText={setConfirm}
        />

        <PrimaryButton label={isSaving ? "Updating..." : "Update password"} onPress={handleUpdate} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.heading,
    color: colors.text,
    marginBottom: spacing.sm
  },
  subtitle: {
    ...typography.body,
    color: colors.muted,
    marginBottom: spacing.lg
  },
  form: {
    gap: spacing.md
  },
  label: {
    ...typography.caption,
    color: colors.muted,
    textTransform: "uppercase",
    letterSpacing: 1
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.sm,
    backgroundColor: colors.surface
  }
});
