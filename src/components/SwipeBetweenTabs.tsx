import React, { PropsWithChildren, useRef } from "react";
import { Dimensions } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { useSharedValue, withTiming, runOnJS } from "react-native-reanimated";
import { router, usePathname } from "expo-router";

const SCREENS = ["/(tabs)", "/(tabs)/jogos", "/(tabs)/campeonatos", "/(tabs)/banca", "/(tabs)/perfil"];
const WIDTH = Dimensions.get("window").width;

export default function SwipeBetweenTabs({ children }: PropsWithChildren) {
  const path = usePathname();
  const idx = Math.max(0, SCREENS.indexOf(path || "/"));
  const x = useSharedValue(0);
  const done = useRef(false);

  function go(to: number) {
    if (to < 0 || to >= SCREENS.length) return;
    router.replace(SCREENS[to]);
  }

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      x.value = e.translationX;
    })
    .onEnd((e) => {
      if (done.current) return;
      const threshold = WIDTH * 0.25;
      if (e.translationX < -threshold) {
        done.current = true;
        runOnJS(go)(idx + 1);
      } else if (e.translationX > threshold) {
        done.current = true;
        runOnJS(go)(idx - 1);
      }
      x.value = withTiming(0, { duration: 160 }, () => {
        done.current = false;
      });
    });

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={{ flex: 1 }}>{children}</Animated.View>
    </GestureDetector>
  );
}
