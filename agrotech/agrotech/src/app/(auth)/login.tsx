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
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { loginValidationSchema } from "../../validations/loginValidation";
import { loginUser } from "../../api/authApi";
import { useAuthStore } from "../../store/useAuthStore";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const { setUser } = useAuthStore();

  // Login function
  const handleLogin = async () => {
    try {
      await loginValidationSchema.validate(
        { email, password },
        { abortEarly: false }
      );
      setErrors({});
      const response = await loginUser({ email, password });
      setUser(response.user, response.access_token);
      Alert.alert("Login Successful");
      router.push("/home");
    } catch (err: any) {
      if (err.response) {
        Alert.alert("Error", err.response.data.message);
      } else {
        const newErrors: typeof errors = {};
        err.inner?.forEach((e: any) => {
          if (e.path) newErrors[e.path] = e.message;
        });
        setErrors(newErrors);
      }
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
      <View className=" pt-16 h-72 pb-10 px-6 relative overflow-hidden">
        {/* Rings */}
        <View className="absolute w-40 h-40 bg-[#A5D6A7] opacity-30 rounded-full left-[-40] top-4" />
        <View className="absolute w-32 h-32 bg-[#A5D6A7] opacity-30 rounded-full right-[-20] top-10" />
        <View className="absolute w-28 h-28 bg-[#A5D6A7] opacity-30 rounded-full left-1/2 -ml-14 bottom-[-40]" />

        {/* Title */}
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
          Login
        </Text>
      </View>

      {/* Form */}
      <View className="flex-1 px-6 pt-6 bg-white rounded-t-[40px]">
        {/* Email Field */}
        <Text className="text-gray-700 font-medium mb-1 mt-10">Email</Text>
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

        {/* Password Field */}
        <Text className="text-gray-700 font-medium mb-1 mt-8">Password</Text>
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
              name={showPassword ? "eye" : "eye-off"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>
        {errors.password && (
          <Text className="text-red-500 text-sm mb-2">{errors.password}</Text>
        )}

        {/* Forgot Password */}
        <TouchableOpacity
          className="self-end mb-6 mt-5"
          onPress={() => router.push("/reset-password")}
        >
          <Text className="text-green-700 text-sm font-medium">
            Forget Password
          </Text>
        </TouchableOpacity>

        {/* Log In Button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="bg-green-700 rounded-full py-4 mt-6 shadow-lg shadow-green-500/50"
        >
          <Text className="text-white text-center text-lg font-semibold">
            Log In
          </Text>
        </TouchableOpacity>

        {/* Divider */}
        <Text className="text-center text-gray-400 my-4 mt-8">
          or sign up with
        </Text>

        {/* Social Icons */}
        <View className="flex-row justify-center space-x-6 mt-6 gap-4">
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

        {/* Sign Up Link */}
        <View className="flex-row justify-center mt-8">
          <Text className="text-gray-500">Don’t have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/signup")}>
            <Text className="text-green-700 font-semibold">Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
