import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored auth on mount
    const storedToken = authService.getStoredToken();
    const storedUser = authService.getStoredUser();

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(storedUser);
      setRole(storedUser.role);
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    authService.storeAuth(data.token, data.user);
    setToken(data.token);
    setUser(data.user);
    setRole(data.user.role);
    return data;
  };

  const register = async (userData) => {
    const data = await authService.register(userData);
    authService.storeAuth(data.token, data.user);
    setToken(data.token);
    setUser(data.user);
    setRole(data.user.role);
    return data;
  };

  const logout = () => {
    authService.logout();
    setToken(null);
    setUser(null);
    setRole(null);
  };

  const value = {
    user,
    token,
    role,
    loading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
