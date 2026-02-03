import { StyleSheet, Text, View } from "react-native";

import { Card } from "../../components/Card";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Screen } from "../../components/Screen";
import { colors, spacing, typography } from "../../styles/theme";

export default function MaintenanceManagement() {
  return (
    <Screen>
      <Text style={styles.title}>Maintenance Management</Text>
      <Text style={styles.subtitle}>Schedule, assign, and close maintenance work.</Text>

      <Card>
        <Text style={styles.cardTitle}>Create maintenance task</Text>
        <Text style={styles.cardBody}>Log preventive maintenance or assign a vendor.</Text>
        <View style={styles.action}>
          <PrimaryButton label="Create task" onPress={() => undefined} />
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Open maintenance</Text>
        <View style={styles.listRow}>
          <Text style={styles.listItem}>Elevator inspection</Text>
          <Text style={styles.tag}>Due in 3 days</Text>
        </View>
        <View style={styles.listRow}>
          <Text style={styles.listItem}>Roof leak repair</Text>
          <Text style={styles.tag}>Assigned</Text>
        </View>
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
    marginBottom: spacing.xs
  },
  cardBody: {
    ...typography.body,
    color: colors.muted,
    marginBottom: spacing.xs
  },
  action: {
    marginTop: spacing.md
  },
  listRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing.sm
  },
  listItem: {
    ...typography.body,
    color: colors.text
  },
  tag: {
    ...typography.caption,
    color: colors.muted
  }
});
