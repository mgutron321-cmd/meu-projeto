import { ExpoConfig } from "expo-config";

export default {
  name: "Casa de Análise",
  slug: "casa-analise-mobile",
  scheme: "casaanalise",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  splash: {
    image: "./assets/splash.png",
    resizeMode: "contain",
    backgroundColor: "#0B1220"
  },
  updates: {
    fallbackToCacheTimeout: 0
  },
  assetBundlePatterns: ["**/*"],
  ios: {
    supportsTablet: true
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#0B1220"
    }
  },
  // apenas mobile (nada de web)
  platforms: ["android", "ios"],
  extra: {
    eas: {
      projectId: "REPLACE-ME"
    }
  }
} satisfies ExpoConfig;
