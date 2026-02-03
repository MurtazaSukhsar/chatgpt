import { StyleSheet, Text, View } from "react-native";

import { Card } from "../../components/Card";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Screen } from "../../components/Screen";
import { colors, spacing, typography } from "../../styles/theme";

export default function ServiceRequestManagement() {
  return (
    <Screen>
      <Text style={styles.title}>Service Requests</Text>
      <Text style={styles.subtitle}>Review and approve resident service requests.</Text>

      <Card>
        <Text style={styles.cardTitle}>Pending approvals</Text>
        <View style={styles.listRow}>
          <View>
            <Text style={styles.listItem}>Package room access</Text>
            <Text style={styles.caption}>Requested by Suite 201</Text>
          </View>
          <PrimaryButton label="Approve" onPress={() => undefined} />
        </View>
        <View style={styles.listRow}>
          <View>
            <Text style={styles.listItem}>Parking permit</Text>
            <Text style={styles.caption}>Requested by Suite 330</Text>
          </View>
          <PrimaryButton label="Approve" onPress={() => undefined} />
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
    marginBottom: spacing.sm
  },
  listRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm
  },
  listItem: {
    ...typography.body,
    color: colors.text
  },
  caption: {
    ...typography.caption,
    color: colors.muted
  }
});
