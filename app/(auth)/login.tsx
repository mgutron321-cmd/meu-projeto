import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { signInWithEmailLink } from "@/services/auth";

export default function Login() {
  const [email, setEmail] = useState("");

  async function handleLogin() {
    try {
      await signInWithEmailLink(email);
      Alert.alert("Verifique seu e-mail", "Enviamos um link mágico de acesso.");
    } catch (e: any) {
      Alert.alert("Erro", e.message);
    }
  }

  return (
    <View className="flex-1 bg-white dark:bg-black items-center justify-center px-5 gap-3">
      <Text className="text-2xl font-semibold text-black dark:text-white">Entrar</Text>
      <TextInput
        className="w-full border border-neutral-300 dark:border-neutral-700 rounded-xl px-4 py-3 text-black dark:text-white"
        placeholder="seu@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={setEmail}
        value={email}
      />
      <Pressable onPress={handleLogin} className="bg-brand-500 rounded-xl px-5 py-3">
        <Text className="text-white font-semibold">Enviar link</Text>
      </Pressable>
    </View>
  );
}
