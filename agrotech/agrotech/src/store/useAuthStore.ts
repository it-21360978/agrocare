import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

// state interface
interface AuthState {
  user: any;
  token: string | null;
  setUser: (user: any, token: string) => Promise<void>;
  logout: () => Promise<void>;
  loadAuthData: () => Promise<void>;
}

// create the store
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,

  // set user and token
  setUser: async (user, token) => {
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
    set({ user, token });
  },


  // logout 
  logout: async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    set({ user: null, token: null });
  },


  // load user 
  loadAuthData: async () => {
    const token = await AsyncStorage.getItem('token');
    const userString = await AsyncStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;
    if (token && user) {
      set({ token, user });
    }
  },
}));
