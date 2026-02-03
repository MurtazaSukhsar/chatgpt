import { StyleSheet, Text, TextInput, View } from "react-native";

import { Card } from "../../components/Card";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Screen } from "../../components/Screen";
import { colors, spacing, typography } from "../../styles/theme";

export default function ResidentServiceRequests() {
  return (
    <Screen>
      <Text style={styles.title}>Service Requests</Text>
      <Text style={styles.subtitle}>Submit new service requests and track approvals.</Text>

      <Card>
        <Text style={styles.cardTitle}>Submit a request</Text>
        <Text style={styles.cardBody}>Tell us what you need and we will follow up.</Text>
        <TextInput style={styles.input} placeholder="Request details" />
        <View style={styles.action}>
          <PrimaryButton label="Submit" onPress={() => undefined} />
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Your requests</Text>
        <Text style={styles.cardBody}>Gym access card replacement - Pending</Text>
        <Text style={styles.cardBody}>Additional parking pass - Approved</Text>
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
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.sm,
    backgroundColor: colors.surface
  },
  action: {
    marginTop: spacing.md
  }
});
