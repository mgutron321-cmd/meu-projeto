import React from "react";
import { TouchableOpacity } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: "#0B1220" },
        headerTitleStyle: { color: "#fff" },
        headerTintColor: "#22FF9B",
        headerRight: () => (
          <TouchableOpacity onPress={() => router.replace("/")} style={{ marginRight: 12 }}>
            <Ionicons name="home-outline" size={22} color="#22FF9B" />
          </TouchableOpacity>
        ),
        tabBarStyle: {
          backgroundColor: "#0B1220",
          borderTopColor: "#1a253b",
          height: 62,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#98a2b3",
      }}
    >
      <Tabs.Screen
        name="jogos"
        options={{
          title: "Jogos",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trophy-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="campeonatos"
        options={{
          title: "Campeon...",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="star-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="banca"
        options={{
          title: "Banca",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="wallet-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
      {/* NÃO coloque personalizacao aqui. Ela fica fora das abas (acesso pela Home). */}
    </Tabs>
  );
}
