import { StyleSheet, Text, View } from "react-native";

import { Card } from "../../components/Card";
import { PrimaryButton } from "../../components/PrimaryButton";
import { Screen } from "../../components/Screen";
import { colors, spacing, typography } from "../../styles/theme";

export default function NoticeManagement() {
  return (
    <Screen>
      <Text style={styles.title}>Notice Management</Text>
      <Text style={styles.subtitle}>Draft, publish, and manage resident notices.</Text>

      <Card>
        <Text style={styles.cardTitle}>Create new notice</Text>
        <Text style={styles.cardBody}>Keep residents informed about upcoming events or policy updates.</Text>
        <View style={styles.action}>
          <PrimaryButton label="New notice" onPress={() => undefined} />
        </View>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Recent notices</Text>
        <Text style={styles.cardBody}>Pool closure scheduled for July 12.</Text>
        <Text style={styles.cardBody}>Quarterly fire drill on August 3.</Text>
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
  }
});
