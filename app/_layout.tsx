import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

import { AuthProvider, useAuth } from "../context/AuthProvider";
import { colors } from "../styles/theme";

function RootLayout() {
  const { session, role, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const inAuthGroup = segments[0] === "(auth)";
    const inAdminGroup = segments[0] === "(admin)";
    const inResidentGroup = segments[0] === "(resident)";

    if (!session && !inAuthGroup) {
      router.replace("/(auth)/login");
      return;
    }

    if (session && inAuthGroup) {
      if (role === "admin") {
        router.replace("/(admin)/dashboard");
      } else if (role === "resident") {
        router.replace("/(resident)/dashboard");
      }
    }

    if (session && role === "admin" && inResidentGroup) {
      router.replace("/(admin)/dashboard");
    }

    if (session && role === "resident" && inAdminGroup) {
      router.replace("/(resident)/dashboard");
    }
  }, [segments, session, role, router, isLoading]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function Root() {
  return (
    <AuthProvider>
      <RootLayout />
    </AuthProvider>
  );
}
