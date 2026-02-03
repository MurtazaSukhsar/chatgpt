import { StyleSheet, Text } from "react-native";

import { Card } from "../../components/Card";
import { Screen } from "../../components/Screen";
import { colors, spacing, typography } from "../../styles/theme";

export default function ResidentNotices() {
  return (
    <Screen>
      <Text style={styles.title}>Notices</Text>
      <Text style={styles.subtitle}>Community updates curated for residents.</Text>

      <Card>
        <Text style={styles.cardTitle}>Pool closed for cleaning</Text>
        <Text style={styles.cardBody}>Saturday, 9 AM - 2 PM</Text>
      </Card>
      <Card>
        <Text style={styles.cardTitle}>Package room improvements</Text>
        <Text style={styles.cardBody}>New lockers added on level 1.</Text>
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
