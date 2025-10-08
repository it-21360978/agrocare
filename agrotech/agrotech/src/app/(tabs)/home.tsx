import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import {camera} from "expo-camera";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import UserHeader from "../../components/UserHeader";
import { useAuthStore } from "../../store/useAuthStore";
import { predictDisease } from "../../api/predictApi";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { token } = useAuthStore();

  // camera and gallery permissions
  const requestPermissions = async () => {
    const { status: cameraStatus } =
      await ImagePicker.requestCameraPermissionsAsync();
    const { status: galleryStatus } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (cameraStatus !== "granted" || galleryStatus !== "granted") {
      Alert.alert(
        "Permission Required",
        "Camera and gallery permissions are required."
      );
      return false;
    }
    return true;
  };

  // handler camera
  const handleOpenCamera = async () => {
    const allowed = await requestPermissions();
    if (!allowed) return;

    const result = await ImagePicker.launchCameraAsync({
      quality: 1,
      allowsEditing: true,
      aspect: [1, 1]
      
    });

    if (!result.canceled && result.assets.length > 0) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // handler gallery
  const handleOpenGallery = async () => {
    const allowed = await requestPermissions();
    if (!allowed) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
      aspect: [1, 1]
    });

    if (!result.canceled && result.assets.length > 0) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // handler check disease
  const handleCheckDisease = async () => {
    if (!selectedImage) {
      Alert.alert(
        "No image selected",
        "Please choose or capture an image first."
      );
      return;
    }

    setLoading(true);
    try {
      const prediction = await predictDisease(selectedImage, token!);
      router.push({
        pathname: "/result",
        params: {
          imageUri: selectedImage,
          label: prediction.label,
          confidence: prediction.confidence.toString(),
          disease: prediction.details?.Disease,
          description: prediction.details?.["Disease Description"],
          symptoms: prediction.details?.Symptoms,
          medicine: prediction.details?.["Recommended Medicine"],
          guidance: prediction.details?.["Treatment Guidance"],
          prevention: prediction.details?.["Prevention Tips"],
          organic: prediction.details?.IsOrganicOptionAvailable,
        },
      });
    } catch (err: any) {
      Alert.alert("Prediction Failed", err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <UserHeader />

      {/* Image Area */}
      <View className="px-6 mt-8 items-center">
        <TouchableOpacity
          onPress={handleOpenCamera}
          className=" w-full h-72 bg-green-100 rounded-3xl justify-center items-center overflow-hidden mt-10"
        >
          {selectedImage ? (
            <Image
              source={{ uri: selectedImage }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <Feather name="camera" size={64} color="black" />
          )}
        </TouchableOpacity>

        {/* Open Gallery Button */}
        <TouchableOpacity
          onPress={handleOpenGallery}
          className="mt-16 bg-green-300 rounded-full px-16 py-3"
        >
          <Text className="text-black text-base font-semibold">
            Open Gallery
          </Text>
        </TouchableOpacity>

        {/* Check Disease Button */}
        <TouchableOpacity
          onPress={handleCheckDisease}
          className="mt-12 bg-green-700 rounded-full px-20 py-4"
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold text-xl">
              Check Disease
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
