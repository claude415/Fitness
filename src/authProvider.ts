import { AuthProvider } from "react-admin";

export const authProvider: AuthProvider = {
  login: async () => {
    try {
      // Redirect to backend Universal Login endpoint for admin users
      const backendUrl = import.meta.env.VITE_BACKEND_URL || 'https://rails-template.pixelforce.com.au';
      const redirectUrl = import.meta.env.VITE_ADMIN_DASHBOARD_URL || 'http://localhost:5173/#/dashboard';

      // Use Base64 encoding to avoid CloudFront blocking URL-encoded characters
      const encodedRedirectUrl = btoa(redirectUrl);
      const loginUrl = `${backendUrl}/admin/api/omniauth/auth0/connect?redirect_to_encoded=${encodedRedirectUrl}`;

      window.location.href = loginUrl;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  logout: async () => {
    try {
      // Clear stored user data
      localStorage.removeItem("user");

      // Redirect to Auth0 logout with proper return URL
      const domain = import.meta.env.VITE_AUTH0_DOMAIN || 'tenants-template.pixelforce.com.au';
      const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID || 'Z8kwnT0fialgdTfqMLPpdUQkcFFBrIEl';
      const returnTo = encodeURIComponent(window.location.origin + '/#/login');

      window.location.href = `https://${domain}/v2/logout?client_id=${clientId}&returnTo=${returnTo}`;
    } catch (error) {
      console.error('Logout failed:', error);
      return Promise.resolve(); // Don't fail logout on error
    }
  },

  checkError: (error?: any) => {
    if (!error) {
      return Promise.resolve();
    }
    
    // Handle different error structures
    const status = error.status || error.response?.status;
    
    if (status === 401 || status === 403) {
      localStorage.removeItem("user");
      return Promise.reject();
    }
    return Promise.resolve();
  },

  checkAuth: async () => {
    try {
      // First, check if we have authentication data from URL (from Auth0 callback)
      // Check both search params and hash fragment since auth_data could be in either
      const urlParams = new URLSearchParams(window.location.search);
      let authData = urlParams.get('auth_data');

      // If not in search params, check in hash fragment
      if (!authData && window.location.hash) {
        const hashParts = window.location.hash.split('?');
        if (hashParts.length > 1) {
          const hashParams = new URLSearchParams(hashParts[1]);
          authData = hashParams.get('auth_data');
        }
      }

      if (authData) {
        try {
          // Decode and store the authentication data
          const decodedData = atob(authData);
          const userData = JSON.parse(decodedData);

          // Store the user data in localStorage
          localStorage.setItem("user", JSON.stringify(userData));

          // Clean up the URL by removing the auth_data parameter
          // Handle both search params and hash fragment cleanup
          if (window.location.search.includes('auth_data')) {
            const cleanUrl = window.location.pathname + window.location.hash;
            window.history.replaceState({}, document.title, cleanUrl);
          } else if (window.location.hash.includes('auth_data')) {
            const hashParts = window.location.hash.split('?');
            const cleanHash = hashParts[0]; // Keep the route part, remove query params
            const cleanUrl = window.location.pathname + cleanHash;
            window.history.replaceState({}, document.title, cleanUrl);
          }

          return Promise.resolve();
        } catch (decodeError) {
          console.error('Failed to decode auth data:', decodeError);
          return Promise.reject();
        }
      }

      // Check if we have stored user data with valid token
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        const userData = JSON.parse(storedUser);

        // Verify token is still valid by checking expiry
        if (userData.headers && userData.headers.expiry) {
          const expiry = parseInt(userData.headers.expiry) * 1000; // Convert to milliseconds
          const isValid = Date.now() < expiry;

          if (isValid) {
            return Promise.resolve();
          }
        }
      }

      // If no valid stored data, check if we're returning from Auth0 callback
      if (urlParams.has('code') || urlParams.has('error')) {
        // We should be handled by the backend callback, but if we're here something went wrong
        return Promise.reject();
      }

      // No valid authentication found
      return Promise.reject();
    } catch (error) {
      console.error('Auth check failed:', error);
      return Promise.reject();
    }
  },

  getIdentity: async () => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      throw new Error('No user data found');
    }

    const userData = JSON.parse(storedUser);
    const user = userData.data;

    return {
      id: user.id,
      nickname: user.nickname,
      first_name: user.first_name,
      last_name: user.last_name,
      fullName: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.email,
      avatar: user.avatar_urls?.thumbnail || user.avatar_urls?.original,
    };
  },

  getPermissions: async () => {
    try {
      const storedUser = localStorage.getItem("user");
      
      if (!storedUser) {
        return Promise.reject();
      }

      const userData = JSON.parse(storedUser);
      const user = userData?.data;
      
      if (!user) {
        return Promise.reject();
      }

      // Define available resources/permissions based on user role
      const rolePermissions: Record<string, { name: string }[]> = {
        'ClientAdmin': [
          { name: 'Dashboard' },
          { name: 'User Management' },
          { name: 'Settings' },
          { name: 'Admin users' },
          { name: 'CKEditor' },
          { name: 'Uploader' },
          { name: 'Exercises' },
          { name: 'Programs' },
          { name: 'Workouts' },
          { name: 'Equipments' },
          { name: 'Meal Plans' },
          { name: 'Recipes' },
          { name: 'Ingredients' },
          { name: 'Macronutrients' },
          { name: 'Nutrition Units' },
          { name: 'TDEE Multipliers' },
          { name: 'Macronutrient Allocation Options' },
          { name: 'Subscriptions' },
          { name: 'Payments' },
          { name: 'Payment Plans' },
          { name: 'Meal Plans' },
          { name: 'Recipes' },
          { name: 'Ingredients' },
          { name: 'Macronutrients' },
          { name: 'Nutrition Units' },
          { name: 'TDEE Multipliers' },
          { name: 'Macronutrient Allocation Options' },
          { name: 'Minimal App Versions' },
          { name: 'Challenges' },
        ],
        'SuperAdmin': [
          { name: 'Dashboard' },
          { name: 'User Management' },
          { name: 'Settings' },
          { name: 'Admin users' },
          { name: 'CKEditor' },
          { name: 'Uploader' },
          { name: 'Exercises' },
          { name: 'Programs' },
          { name: 'Workouts' },
          { name: 'Equipments' },
          { name: 'Meal Plans' },
          { name: 'Recipes' },
          { name: 'Ingredients' },
          { name: 'Macronutrients' },
          { name: 'Nutrition Units' },
          { name: 'TDEE Multipliers' },
          { name: 'Macronutrient Allocation Options' },
          { name: 'Subscriptions' },
          { name: 'Payments' },
          { name: 'Payment Plans' },
          { name: 'Meal Plans' },
          { name: 'Recipes' },
          { name: 'Ingredients' },
          { name: 'Macronutrients' },
          { name: 'Nutrition Units' },
          { name: 'TDEE Multipliers' },
          { name: 'Macronutrient Allocation Options' },
          { name: 'Minimal App Versions' },
          { name: 'Challenges' },
        ],
        'Admin': [
          { name: 'Dashboard' },
          { name: 'Users' },
          { name: 'Exercises' },
          { name: 'Programs' },
          { name: 'Workouts' },
          { name: 'Equipments' },
          { name: 'Meal Plans' },
          { name: 'Recipes' },
          { name: 'Ingredients' },
          { name: 'Macronutrients' },
          { name: 'Nutrition Units' },
          { name: 'TDEE Multipliers' },
          { name: 'Macronutrient Allocation Options' },
          { name: 'Challenges' },
        ]
      };

      const userRole: string = user.role || 'ClientAdmin';
      const permissions = rolePermissions[userRole] || rolePermissions['ClientAdmin'];
      
      return permissions;
    } catch (error) {
      console.error('getPermissions error:', error);
      return Promise.reject();
    }
  },
};