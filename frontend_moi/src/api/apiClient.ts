import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Singleton Pattern Implementation
class ApiClient {
  private constructor() {
    this.setupInterceptors();
  }

  private static instance: ApiClient | null = null;

  public static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient();
    }
    return ApiClient.instance;
  }

  // Base URL from .env
  private baseUrl = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

  // Axios instance with interceptors
  private axiosInstance = axios.create({
    baseURL: this.baseUrl,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Interceptors setup
  private setupInterceptors() {
    this.axiosInstance.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        console.error('Request Interceptor Error:', error);
        return Promise.reject(error);
      }
    );

    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Response Error:', error);
        return Promise.reject(error);
      }
    );
  }

// SignIn using JSON payload matching backend schema
  public async signIn(email: string, password: string): Promise<any> {
    const response = await this.axiosInstance.post('/auth/signin', {
      email: email,
      password: password,
      device_token: "" 
    });
    return response.data;
  }

  // Add other API methods here
}

// Export singleton instance
const apiClient = ApiClient.getInstance();
export default apiClient;