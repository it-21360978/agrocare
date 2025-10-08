import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { signupValidationSchema } from "../../validations/signupValidation";
import { registerUser } from "../../api/authApi";
import { useAuthStore } from "../../store/useAuthStore";

export default function SignUpScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
  }>({});

  // sign up function
  const handleSignUp = async () => {
    try {
      await signupValidationSchema.validate(
        { fullName, email, password },
        { abortEarly: false }
      );
      setErrors({});

      const res = await registerUser({ username: fullName, email, password });
      useAuthStore.getState().setUser(res.user, res.access_token);

      Alert.alert("Success", "Registration completed!");
      router.replace("/login");
    } catch (err: any) {
      const newErrors: typeof errors = {};
      if (err.response?.data?.message) {
        Alert.alert("Error", err.response.data.message);
      } else if (err.inner) {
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
        {/* Rings */}
        <View className="absolute w-40 h-40 bg-[#A5D6A7] opacity-30 rounded-full left-[-40] top-4" />
        <View className="absolute w-32 h-32 bg-[#A5D6A7] opacity-30 rounded-full right-[-20] top-10" />
        <View className="absolute w-28 h-28 bg-[#A5D6A7] opacity-30 rounded-full left-1/2 -ml-14 bottom-[-40]" />

        {/* Title with back icon */}
        <Text className="text-white text-center text-2xl font-serif tracking-widest z-10">
        Agrovision
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute left-4 top-16 z-10"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-5xl font-medium ml-6 mt-20 z-10 text-right">
          Sign Up
        </Text>
      </View>

      {/* Form */}
      <View className="flex-1 px-6 pt-4 bg-white rounded-t-[40px]">
        {/* Full Name */}
        <Text className="text-gray-700 font-medium mb-1 mt-10">Full Name</Text>
        <TextInput
          placeholder="jhone doe"
          placeholderTextColor="#A0AEC0"
          className="border border-green-500 rounded-md px-4 py-3 mb-1"
          autoCapitalize="words"
          value={fullName}
          onChangeText={setFullName}
        />
        {errors.fullName && (
          <Text className="text-red-500 text-sm mb-2">{errors.fullName}</Text>
        )}

        {/* Email */}
        <Text className="text-gray-700 font-medium mb-1 mt-4">Email</Text>
        <TextInput
          placeholder="example@example.com"
          placeholderTextColor="#A0AEC0"
          className="border border-green-500 rounded-md px-4 py-3 mb-1"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        {errors.email && (
          <Text className="text-red-500 text-sm mb-2">{errors.email}</Text>
        )}

        {/* Password */}
        <Text className="text-gray-700 font-medium mb-1 mt-4">Password</Text>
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

        {/* Terms and Policy */}
        <Text className="text-xs text-center text-gray-600 my-4 mt-3">
          By continuing, you agree to{" "}
          <Text className="text-green-600 underline">Terms of Use</Text> and{" "}
          <Text className="text-green-600 underline">Privacy Policy</Text>.
        </Text>

        {/* Sign Up Button */}
        <TouchableOpacity
          onPress={handleSignUp}
          className="bg-green-700 rounded-full py-4 mt-2 shadow-lg shadow-green-500/50"
        >
          <Text className="text-white text-center text-lg font-semibold">
            Sign Up
          </Text>
        </TouchableOpacity>

        {/* Divider */}
        <Text className="text-center text-gray-400 my-4 mt-8">
          or sign up with
        </Text>

        {/* Social Icons */}
        <View className="flex-row justify-center space-x-6 mt-4 gap-4">
          <Image
            source={require("../../assets/google.png")}
            className="w-12 h-12"
          />
          <Image
            source={require("../../assets/facebook.png")}
            className="w-12 h-12"
          />
          <Image
            source={require("../../assets/instagram.png")}
            className="w-12 h-12"
          />
        </View>

        {/* Login Redirect */}
        <View className="flex-row justify-center mt-8">
          <Text className="text-gray-500">Already have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text className="text-green-700 font-semibold">Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
