import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import UserHeader from "../components/UserHeader";
import { Ionicons } from "@expo/vector-icons";
import { fetchPredictions } from "../api/predictApi";
import { useAuthStore } from "../store/useAuthStore";

export default function PredictionResultScreen() {
  const { token } = useAuthStore();
  const router = useRouter();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const {
    imageUri,
    label,
    confidence,
    disease,
    description,
    symptoms,
    medicine,
    guidance,
    prevention,
    organic,
  } = useLocalSearchParams();

  //history
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await fetchPredictions(token!);
        setHistory(data.slice(-5).reverse());
      } catch (err) {
        console.error("Failed to fetch history", err);
      } finally {
        setLoading(false);
      }
    };
    loadHistory();
  }, []);

  return (
    <View className="flex-1 bg-white">
      {/* User Header */}
      <UserHeader />

      <View className="flex-row items-center px-6 mt-6">
        <TouchableOpacity onPress={() => router.back()} className="z-10">
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text className="text-green-800 text-xl font-medium ml-6">
          Prediction Result
        </Text>
      </View>

      <ScrollView className="px-6 mt-6">
        {/* Predicted Image */}
        <View className="items-center mb-4">
          <Image
            source={{ uri: imageUri as string }}
            className="w-full h-72 rounded-3xl"
            resizeMode="cover"
          />
        </View>

        {/* Confidence & Label */}
        <Text className="text-center text-gray-500 mb-1 italic font-medium">
          Confidence: {parseFloat(confidence as string).toFixed(2)}%
        </Text>
        <Text className="text-center text-black text-xl font-semibold italic mb-4">
          {label}
        </Text>

        {/* Recommendation Box */}
        <View className="bg-yellow-100 rounded-2xl px-5 py-4 mb-6">
          <Text className="text-center text-sm font-semibold mb-2">
            Recommendation
          </Text>
          <Text className="text-sm leading-6">
            <Text className="font-semibold">Disease:</Text> {disease}
            {"\n"}
            <Text className="font-semibold">Description:</Text> {description}
            {"\n"}
            <Text className="font-semibold">Symptoms:</Text> {symptoms}
            {"\n"}
            <Text className="font-semibold">Medicine:</Text> {medicine}
            {"\n"}
            <Text className="font-semibold">Guidance:</Text> {guidance}
            {"\n"}
            <Text className="font-semibold">Prevention:</Text> {prevention}
            {"\n"}
            <Text className="font-semibold">Organic Option:</Text> {organic}
          </Text>
        </View>

        {/* History Section */}
        <View className="flex-row justify-between items-center mb-3 mt-6">
          <Text className="text-green-700 font-semibold text-lg">
            History Details
          </Text>
        </View>

        {loading ? (
          <ActivityIndicator className="mt-4" color="#4CAF50" />
        ) : history.length === 0 ? (
          <Text className="text-center text-gray-400 mt-4">
            No history yet.
          </Text>
        ) : (
          history.map((item, index) => (
            <View
              key={item._id || index}
              className="flex-row items-center border border-green-600 px-4 py-3 rounded-full mb-3"
            >
              <Text className="text-base font-medium">
                {item.label} ({parseFloat(item.confidence).toFixed(1)}%)
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}
