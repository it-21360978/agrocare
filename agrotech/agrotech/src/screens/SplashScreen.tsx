import { View, Text, Image, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();
  useEffect(() => {
    const timeout = setTimeout(() => {
      router.replace("/welcome");
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);
  return (
    <LinearGradient
      colors={["#166534", "#22c55e"]}
      style={{ flex: 1 }}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
    >
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <View className="flex-1 items-center justify-center">
        <Image
          source={require("../assets/logo.png")}
          className="w-40 h-40 mb-8"
          resizeMode="contain"
        />
        <Text className="text-white text-3xl font-serif tracking-widest mt-20">
          Agrovision
        </Text>
      </View>
    </LinearGradient>
  );
}
