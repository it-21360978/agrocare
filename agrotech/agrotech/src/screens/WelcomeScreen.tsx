import { View, Text, Image, TouchableOpacity, StatusBar } from "react-native";
import React from "react";
import { router } from "expo-router";

export default function WelcomeScreen() {
  return (
    <View className="flex-1 bg-white rounded-3xl overflow-hidden">
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {/* Top Green Background */}
      <View className="h-[60%] bg-green-500 relative items-center justify-end rounded-bl-[80px]">
        {/* Half Oval Behind Farmer */}
        <View
          style={{
            position: "absolute",
            width: 300,
            height: 500,
            backgroundColor: "#2e7d32",
            borderTopLeftRadius: 0,
            borderTopRightRadius: 600,
            top: 50,
            left: 0,
            transform: [{ scaleY: 1.2 }],
            opacity: 1,
          }}
        />

        {/* Farmer Image */}
        <Image
          source={require("../assets/farmer.png")}
          className=" h-full  -mb-6"
          resizeMode="contain"
        />
      </View>

      {/* Bottom White Section */}
      <View className="flex-1 px-6 pt-8 pb-10 bg-white rounded-t-[30px]">
        <Text className="text-center text-gray-600 text-3xl  leading-snug mt-4">
          Connect with the future of farming. Smart, sustainable, and made for
          you.
        </Text>

        <TouchableOpacity
          className="bg-green-700 rounded-full py-3 mb-4 mt-16 shadow-lg shadow-green-500/50"
          onPress={() => router.push("/signup")}
        >
          <Text className="text-white text-center font-semibold text-lg">
            Sign Up
          </Text>
        </TouchableOpacity>

        <View className="flex-row justify-center mt-2">
          <Text className="text-gray-500">Already have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text className="text-green-700 font-semibold">Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
