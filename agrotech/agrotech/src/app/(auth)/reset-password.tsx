import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { resetPasswordSchema } from "../../validations/resetPasswordValidation";

export default function ResetPasswordScreen() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});

  // Reset password function
  const handleReset = async () => {
    try {
      await resetPasswordSchema.validate(
        { password, confirmPassword },
        { abortEarly: false }
      );
      setErrors({});
      Alert.alert("Success", "Password reset successfully!");
      router.push("/login");
    } catch (err: any) {
      const newErrors: typeof errors = {};
      if (err.inner) {
        err.inner.forEach((e: any) => {
          if (e.path) newErrors[e.path] = e.message;
        });
      }
      setErrors(newErrors);
    }
  };

  return (
    <View className="flex-1 bg-green-500">
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {/* Header */}
      <View className="pt-16 h-72 pb-10 px-6 relative overflow-hidden">
        <View className="absolute w-40 h-40 bg-[#A5D6A7] opacity-30 rounded-full left-[-40] top-4" />
        <View className="absolute w-32 h-32 bg-[#A5D6A7] opacity-30 rounded-full right-[-20] top-10" />
        <View className="absolute w-28 h-28 bg-[#A5D6A7] opacity-30 rounded-full left-1/2 -ml-14 bottom-[-40]" />
        {/* title with back icon */}
        <Text className="text-white text-center text-2xl font-serif tracking-widest z-10">
        Agrovision
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute left-4 top-16 z-10"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-5xl font-medium ml-6 mt-20 z-10">
          Reset{"\n"}Password
        </Text>
      </View>

      {/* Form */}
      <View className="flex-1 px-6 pt-6 bg-white rounded-t-[40px]">
        {/* Password */}
        <Text className="text-gray-700 font-medium mb-1 mt-6">Password</Text>
        <View className="border border-green-500 rounded-md px-4 py-3 mb-1 flex-row items-center justify-between">
          <TextInput
            placeholder="************"
            placeholderTextColor="#A0AEC0"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            className="flex-1 text-black"
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>
        {errors.password && (
          <Text className="text-red-500 text-sm mb-2">{errors.password}</Text>
        )}

        {/* Confirm Password */}
        <Text className="text-gray-700 font-medium mb-1 mt-8">
          Confirm Password
        </Text>
        <View className="border border-green-500 rounded-md px-4 py-3 mb-1 flex-row items-center justify-between">
          <TextInput
            placeholder="************"
            placeholderTextColor="#A0AEC0"
            secureTextEntry={!showConfirm}
            autoCapitalize="none"
            className="flex-1 text-black"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
            <Ionicons
              name={showConfirm ? "eye-off" : "eye"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>
        {errors.confirmPassword && (
          <Text className="text-red-500 text-sm mb-4">
            {errors.confirmPassword}
          </Text>
        )}

        {/* Reset Button */}
        <TouchableOpacity
          onPress={handleReset}
          className="bg-green-700 rounded-full py-4 mt-16 shadow-lg shadow-green-500/50"
        >
          <Text className="text-white text-center text-lg font-semibold">
            Reset
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
