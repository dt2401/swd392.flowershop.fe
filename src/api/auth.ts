import apiClient from './client';

interface User {
  id: string;
  name: string;
  email: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData extends LoginCredentials {
  name: string;
}

export const authApi = {
  // Login user
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      
      // Store the token in local storage
      localStorage.setItem('token', response.data.token);
      
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      // For demo purposes, return mock data for successful login
      if (credentials.email === 'demo@example.com' && credentials.password === 'password') {
        const mockResponse = {
          token: 'mock-jwt-token',
          user: {
            id: '1',
            name: 'Demo User',
            email: 'demo@example.com'
          }
        };
        localStorage.setItem('token', mockResponse.token);
        return mockResponse;
      }
      throw new Error('Invalid credentials');
    }
  },
  
  // Register new user
  register: async (data: RegisterData): Promise<LoginResponse> => {
    try {
      const response = await apiClient.post('/auth/register', data);
      
      // Store the token in local storage
      localStorage.setItem('token', response.data.token);
      
      return response.data;
    } catch (error) {
      console.error('Registration error:', error);
      throw new Error('Registration failed');
    }
  },
  
  // Logout user
  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
    }
  },
  
  // Get current user profile
  getCurrentUser: async (): Promise<User | null> => {
    try {
      const response = await apiClient.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  },
  
  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  }
};