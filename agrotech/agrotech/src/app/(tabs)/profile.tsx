import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert,
  Image,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useAuthStore } from "../../store/useAuthStore";
import {
  getUserProfile,
  updateUserProfile,
  deleteUserAccount,
} from "../../api/authApi";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, token, setUser, logout } = useAuthStore();

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");

  //get user data
  useEffect(() => {
    if (token) {
      getUserProfile(token)
        .then((data) => {
          setFullName(data.username);
          setEmail(data.email);
          setMobile(data.mobile);
          setAddress(data.address);
          setProfileImage(data.profile_image);
        })
        .catch((err) => Alert.alert("Error", err.message));
    }
  }, [token]);

  // handler image picker
  const handleImagePick = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== "granted") {
      Alert.alert("Permission required", "Please allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });

    if (!result.canceled && result.assets.length > 0) {
      setProfileImage(result.assets[0].uri);
    }
  };

  //update user
  const handleUpdate = async () => {
    try {
      const updateData = {
        username: fullName,
        mobile,
        address,
        profile_image: profileImage || "",
      };
      const res = await updateUserProfile(token!, updateData);
      Alert.alert("Success", res.message);
      setUser({ ...user, ...updateData }, token!);
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to update profile");
    }
  };

  //delete user
  const handleDelete = async () => {
    try {
      const confirm = await new Promise((resolve) =>
        Alert.alert(
          "Delete Account",
          "Are you sure you want to delete your account?",
          [
            { text: "Cancel", onPress: () => resolve(false), style: "cancel" },
            {
              text: "Delete",
              onPress: () => resolve(true),
              style: "destructive",
            },
          ]
        )
      );

      if (!confirm) return;

      const res = await deleteUserAccount(token!);
      Alert.alert("Success", res.message);
      logout();
      router.push("/login");
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to delete account");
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
      <View className="pt-16 h-80 pb-8 px-6 relative overflow-hidden items-center">
        <View className="absolute w-40 h-40 bg-[#A5D6A7] opacity-30 rounded-full left-[-40] top-4" />
        <View className="absolute w-32 h-32 bg-[#A5D6A7] opacity-30 rounded-full right-[-20] top-10" />
        <View className="absolute w-28 h-28 bg-[#A5D6A7] opacity-30 rounded-full left-1/2 -ml-14 bottom-[-40]" />
        {/* title with back icon */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute left-4 top-16 z-10"
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>

        <Text className="text-white text-center text-2xl font-serif tracking-widest z-10">
          Agrotech
        </Text>
        <Text className="text-white text-4xl font-medium mt-6 z-10">
          Profile
        </Text>

        {/** profile image */}
        <View className="relative mt-4 z-10">
          <Image
            source={
              profileImage
                ? { uri: profileImage }
                : require("../../assets/user.jpg")
            }
            className="w-28 h-28 rounded-full"
          />

          {/**gallery button */}
          <TouchableOpacity
            onPress={handleImagePick}
            className="absolute bottom-1 right-1 bg-white p-1 rounded-full"
          >
            <Ionicons name="create-outline" size={16} color="green" />
          </TouchableOpacity>
        </View>
      </View>
      {/** Form */}
      <ScrollView className="flex-1 px-6 pt-8 bg-white rounded-t-[40px] space-y-6">
        <View>
          <Text className="text-gray-700 font-medium mb-1 mt-8">Full Name</Text>
          <TextInput
            className="border border-green-500 rounded-md px-4 py-3"
            value={fullName}
            onChangeText={setFullName}
          />
        </View>

        <View>
          <Text className="text-gray-700 font-medium mb-1 mt-6">Email</Text>
          <TextInput
            className="border border-green-500 rounded-md px-4 py-3"
            value={email}
            keyboardType="email-address"
            autoCapitalize="none"
            editable={false}
          />
        </View>

        <View>
          <Text className="text-gray-700 font-medium mb-1 mt-6">
            Mobile Number
          </Text>
          <TextInput
            className="border border-green-500 rounded-md px-4 py-3"
            value={mobile}
            keyboardType="phone-pad"
            onChangeText={setMobile}
          />
        </View>

        <View>
          <Text className="text-gray-700 font-medium mb-1 mt-6">Address</Text>
          <TextInput
            className="border border-green-500 rounded-md px-4 py-3"
            value={address}
            onChangeText={setAddress}
          />
        </View>
        {/** edit and update buttons */}
        <View className="flex-row justify-between mt-12 mx-6 space-x-4">
          <TouchableOpacity
            onPress={handleUpdate}
            className="bg-green-700 rounded-full px-10 py-3 shadow-lg shadow-green-500/50"
          >
            <Text className="text-white font-semibold text-base">Update</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleDelete}
            className="bg-red-600 rounded-full px-10 py-3 shadow-lg shadow-red-400/50"
          >
            <Text className="text-white font-semibold text-base">Delete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
