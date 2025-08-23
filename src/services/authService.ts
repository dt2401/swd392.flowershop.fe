// Mock Authentication Service

interface LoginCredentials {
  email: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  token?: string;
  user?: {
    id: string;
    email: string;
    name: string;
    subscription: {
      id: string;
      plan: string;
      status: string;
    };
  };
  error?: string;
}

/**
 * Mock authentication service
 * In a real app, this would make actual API calls
 */
export const authService = {
  /**
   * Simulates a login API request
   * @param credentials User login credentials
   * @returns Promise with login result
   */
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    try {
      // Demo credentials - in real app this would be validated by backend
      if (credentials.email && credentials.password.length > 3) {
        // Successful login
        const user = {
          id: 'user-123',
          email: credentials.email,
          name: credentials.email.split('@')[0], // Extract name from email
          subscription: {
            id: '',
            plan: '',
            status: ''
          }
        };
        
        // Save to localStorage for persistence (demo only)
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('userCredentials', JSON.stringify(credentials));
        
        return {
          success: true,
          token: 'mock-jwt-token-' + Math.random().toString(36).substring(2),
          user
        };
      } else {
        // Failed login
        return {
          success: false,
          error: 'Invalid email or password. Password must be at least 4 characters.'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'An error occurred during login.'
      };
    }
  },
  
  /**
   * Check if user is currently logged in
   */
  isLoggedIn: (): boolean => {
    return localStorage.getItem('currentUser') !== null;
  },
  
  /**
   * Get current user info
   */
  getCurrentUser: () => {
    const userString = localStorage.getItem('currentUser');
    return userString ? JSON.parse(userString) : null;
  },
  
  /**
   * Log out the current user
   */
  logout: () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userCredentials');
  }
};