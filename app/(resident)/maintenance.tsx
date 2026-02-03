import { StyleSheet, Text } from "react-native";

import { Card } from "../../components/Card";
import { Screen } from "../../components/Screen";
import { colors, spacing, typography } from "../../styles/theme";

export default function ResidentMaintenance() {
  return (
    <Screen>
      <Text style={styles.title}>Maintenance</Text>
      <Text style={styles.subtitle}>Track the status of your maintenance requests.</Text>

      <Card>
        <Text style={styles.cardTitle}>Leaky faucet</Text>
        <Text style={styles.cardBody}>Status: Scheduled for tomorrow</Text>
      </Card>
      <Card>
        <Text style={styles.cardTitle}>HVAC inspection</Text>
        <Text style={styles.cardBody}>Status: In review</Text>
      </Card>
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
  cardTitle: {
    ...typography.subheading,
    color: colors.text,
    marginBottom: spacing.xs
  },
  cardBody: {
    ...typography.body,
    color: colors.muted
  }
});
