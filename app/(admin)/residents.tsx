import { StyleSheet, Text, View } from "react-native";

import { Card } from "../../components/Card";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Screen } from "../../components/Screen";
import { colors, spacing, typography } from "../../styles/theme";

export default function ResidentManagement() {
  return (
    <Screen>
      <Text style={styles.title}>Resident Management</Text>
      <Text style={styles.subtitle}>Create, invite, and manage resident profiles.</Text>

      <Card>
        <Text style={styles.cardTitle}>Create new resident</Text>
        <Text style={styles.cardBody}>Send an invite link or register a resident manually.</Text>
        <View style={styles.action}>
          <PrimaryButton label="Create user" onPress={() => undefined} />
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Recent residents</Text>
        <View style={styles.listRow}>
          <Text style={styles.listItem}>Jordan Hale</Text>
          <Text style={styles.tag}>Apt 410</Text>
        </View>
        <View style={styles.listRow}>
          <Text style={styles.listItem}>Maria Lopez</Text>
          <Text style={styles.tag}>Apt 120</Text>
        </View>
        <View style={styles.listRow}>
          <Text style={styles.listItem}>Samir Khan</Text>
          <Text style={styles.tag}>Apt 221</Text>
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
    color: colors.muted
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
