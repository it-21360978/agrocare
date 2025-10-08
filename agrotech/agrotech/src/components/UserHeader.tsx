import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useState } from "react";
import { useRouter } from "expo-router";
import { useAuthStore } from "../store/useAuthStore";

export default function UserHeader() {
  const user = useAuthStore((state) => state.user);
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);

  const handleLogout = () => {
    setModalVisible(false);
    router.replace("/login");
  };

  return (
    <View className="relative rounded-b-3xl overflow-hidden">
      {/* Background Image */}
      <Image
        source={require("../assets/header.jpg")}
        className="absolute top-0 left-0 h-80 w-full rounded-b-3xl"
        resizeMode="cover"
      />

      {/* Foreground */}
      <View className="z-10 px-6 pt-20 pb-8 bg-black/20">
        <View className="flex-row items-center justify-between">
          {/* User Info & Profile Image */}
          <View className="flex-row items-center relative">
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Image
                source={require("../assets/user.jpg")}
                className="w-16 h-16 rounded-full mr-3 border-2 border-white"
              />
            </TouchableOpacity>
            {/** user name  */}
            <View>
              <Text className="text-white text-lg">Hi, WelcomeBack</Text>
              <Text className="text-white font-bold text-xl">
                {user?.username || "Guest"}
              </Text>
            </View>
          </View>

          {/* Notification & Search */}
          <View className="flex-row items-center space-x-4 gap-4">
            <TouchableOpacity className="relative">
              <Ionicons name="notifications-outline" size={25} color="white" />
              <View className="w-2 h-2 bg-red-500 rounded-full absolute top-0 right-0" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Feather name="search" size={25} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {/* Logout Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          className="flex-1 justify-end bg-black/50"
          onPress={() => setModalVisible(false)}
        >
          <View className="bg-white p-6 rounded-t-2xl">
            <Text className="text-center text-[#034C24] font-semibold text-lg mb-4">
              Do you want to logout?
            </Text>

            {/** Logout Button */}
            <TouchableOpacity
              onPress={handleLogout}
              className="bg-[#DC2626] py-3 rounded-full items-center"
            >
              <Text className="text-white font-semibold">Logout</Text>
            </TouchableOpacity>

            {/** Cancel Button */}
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              className="mt-4 items-center"
            >
              <Text className="text-[#034C24] font-medium">Cancel</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
