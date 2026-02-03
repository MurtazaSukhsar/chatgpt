import { StyleSheet, Text, View } from "react-native";

import { Card } from "../../components/Card";
import { Screen } from "../../components/Screen";
import { useAuth } from "../../context/AuthProvider";
import { colors, spacing, typography } from "../../styles/theme";

export default function ResidentDashboard() {
  const { signOut } = useAuth();

  return (
    <Screen>
      <Text style={styles.title}>Resident Dashboard</Text>
      <Text style={styles.subtitle}>Stay in the loop with your building.</Text>

      <View style={styles.grid}>
        <Card>
          <Text style={styles.cardTitle}>Next notice</Text>
          <Text style={styles.cardBody}>Lobby renovation begins Sept 5.</Text>
        </Card>
        <Card>
          <Text style={styles.cardTitle}>Your maintenance</Text>
          <Text style={styles.cardBody}>2 open requests</Text>
        </Card>
        <Card>
          <Text style={styles.cardTitle}>Service requests</Text>
          <Text style={styles.cardBody}>1 pending approval</Text>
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
  cardBody: {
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
