import { StyleSheet, Text, View } from "react-native";

import { Card } from "../../components/Card";
import { Screen } from "../../components/Screen";
import { useAuth } from "../../context/AuthProvider";
import { colors, spacing, typography } from "../../styles/theme";

export default function AdminDashboard() {
  const { signOut } = useAuth();

  return (
    <Screen>
      <Text style={styles.title}>Admin Dashboard</Text>
      <Text style={styles.subtitle}>Quick overview of your community.</Text>

      <View style={styles.grid}>
        <Card>
          <Text style={styles.cardTitle}>Residents</Text>
          <Text style={styles.cardValue}>128 active</Text>
        </Card>
        <Card>
          <Text style={styles.cardTitle}>Open maintenance</Text>
          <Text style={styles.cardValue}>12 requests</Text>
        </Card>
        <Card>
          <Text style={styles.cardTitle}>Pending approvals</Text>
          <Text style={styles.cardValue}>4 service requests</Text>
        </Card>
      </View>

      <View style={styles.signOutWrapper}>
        <Text onPress={signOut} style={styles.signOut}>
          Sign out
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.heading,
    color: colors.text,
    marginBottom: spacing.xs
  },
  subtitle: {
    ...typography.body,
    color: colors.muted,
    marginBottom: spacing.lg
  },
  grid: {
    gap: spacing.md
  },
  cardTitle: {
    ...typography.subheading,
    color: colors.text
  },
  cardValue: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.xs
  },
  signOutWrapper: {
    marginTop: spacing.lg
  },
  signOut: {
    color: colors.danger,
    ...typography.body
  }
});
