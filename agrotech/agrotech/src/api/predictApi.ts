import axios from 'axios';

const BASE_URL = 'http://192.168.1.11:5000/predict';


//desease prediction
export const predictDisease = async (imageUri: string, token: string) => {
  const fileName = imageUri.split('/').pop() || 'image.jpg';

  const formData = new FormData();
  formData.append('file', {
    uri: imageUri,
    name: fileName,
    type: 'image/jpeg , image/png',
  } as any);
  const response = await axios.post(`${BASE_URL}/disease`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
}








//history prediction
export const fetchPredictions = async (token: string) => {
  const response = await axios.get(`${BASE_URL}/predictions`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
