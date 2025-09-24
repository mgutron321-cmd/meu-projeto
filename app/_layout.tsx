import React, { useState } from "react";
import { Stack } from "expo-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaView, StatusBar } from "react-native";

export default function RootLayout() {
  const [client] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={client}>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#0B1220" }}>
        <StatusBar barStyle="light-content" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#0B1220" },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="personalizacao" />
          <Stack.Screen name="match/[id]" />
          <Stack.Screen name="times" />
          <Stack.Screen name="favoritos" />
          <Stack.Screen name="configuracoes" />
        </Stack>
      </SafeAreaView>
    </QueryClientProvider>
  );
}
