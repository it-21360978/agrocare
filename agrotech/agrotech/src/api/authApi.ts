import axios from 'axios';

const API_BASE_URL = 'http://192.168.1.11:5000/auth'; 


// register 
export const registerUser = async (userData: {
  username: string;
  email: string;
  password: string;
}) => {
  const response = await axios.post(`${API_BASE_URL}/register`, userData);
  return response.data;
};


// login
export const loginUser = async (credentials: { email: string; password: string }) => {
  const response = await axios.post(`${API_BASE_URL}/login`, credentials);
  return response.data;
};


//logout
export const logoutUser = async (token: string) => {
  const response = await axios.post(`${API_BASE_URL}/logout`, {}, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


//get profile
export const getUserProfile = async (token: string) => {
  const response = await axios.get(`${API_BASE_URL}/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};


//update profile
export const updateUserProfile = async (token: string, updateData: any) => {
    const response = await axios.put(`${API_BASE_URL}/profile/update`, updateData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  };
  


//delete account
  export const deleteUserAccount = async (token: string) => {
    const response = await axios.delete(`${API_BASE_URL}/delete`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  };
  

