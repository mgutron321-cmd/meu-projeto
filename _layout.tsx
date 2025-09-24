import React, { useState } from "react";
import { StatusBar } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function RootLayout() {
  const [client] = useState(() => new QueryClient());

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={client}>
        <StatusBar barStyle="light-content" />
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: "#ffffff",
            tabBarInactiveTintColor: "#9aa4b2",
            tabBarStyle: {
              backgroundColor: "#0B1220",
              borderTopColor: "#121A2B",
              height: 64,
              paddingTop: 6,
              paddingBottom: 10,
            },
            tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "Resumo",
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="home-outline" color={color} size={size} />
              ),
            }}
          />
          <Tabs.Screen
            name="jogos"
            options={{
              title: "Jogos",
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="trophy-outline" color={color} size={size} />
              ),
            }}
          />
          <Tabs.Screen
            name="favoritos"
            options={{
              title: "Favoritos",
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="star-outline" color={color} size={size} />
              ),
            }}
          />
          <Tabs.Screen
            name="configuracoes"
            options={{
              title: "Config.",
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="settings-outline" color={color} size={size} />
              ),
            }}
          />
        </Tabs>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
