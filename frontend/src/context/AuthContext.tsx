import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  getCurrentUser,
  loginUser,
  registerUser,
  type RegisterData,
  type User,
} from "../services/auth";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  login: (
    username: string,
    password: string,
  ) => Promise<void>;

  register: (
    data: RegisterData,
  ) => Promise<void>;

  logout: () => void;

  refreshUser: () => Promise<void>;
}

const AuthContext =
  createContext<AuthContextValue | undefined>(
    undefined,
  );

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] =
    useState<User | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  // =================================================
  // LOAD CURRENT USER FROM SAVED TOKEN
  // =================================================

  const loadUser = async () => {
    const accessToken = localStorage.getItem(
      "smarttrip_access_token",
    );

    if (!accessToken) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const currentUser =
        await getCurrentUser();

      setUser(currentUser);
    } catch (error) {
      console.error(
        "Unable to restore authentication:",
        error,
      );

      localStorage.removeItem(
        "smarttrip_access_token",
      );

      localStorage.removeItem(
        "smarttrip_refresh_token",
      );

      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // =================================================
  // RESTORE LOGIN WHEN APP STARTS
  // =================================================

  useEffect(() => {
    loadUser();
  }, []);

  // =================================================
  // LOGIN
  // =================================================

  const login = async (
    username: string,
    password: string,
  ) => {
    const cleanUsername =
      username.trim();

    if (!cleanUsername) {
      throw new Error(
        "Username is required.",
      );
    }

    if (!password) {
      throw new Error(
        "Password is required.",
      );
    }

    try {
      // ---------------------------------------------
      // Get JWT tokens from Django
      // ---------------------------------------------

      const tokens = await loginUser(
        cleanUsername,
        password,
      );

      if (
        !tokens.access ||
        !tokens.refresh
      ) {
        throw new Error(
          "Login succeeded but no JWT tokens were returned.",
        );
      }

      // ---------------------------------------------
      // Save JWT tokens immediately
      // ---------------------------------------------

      localStorage.setItem(
        "smarttrip_access_token",
        tokens.access,
      );

      localStorage.setItem(
        "smarttrip_refresh_token",
        tokens.refresh,
      );

      // ---------------------------------------------
      // Confirm the token exists
      // ---------------------------------------------

      const savedToken =
        localStorage.getItem(
          "smarttrip_access_token",
        );

      if (!savedToken) {
        throw new Error(
          "Access token could not be saved.",
        );
      }

      // ---------------------------------------------
      // Get current logged-in user
      // ---------------------------------------------

      const currentUser =
        await getCurrentUser();

      setUser(currentUser);
    } catch (error) {
      console.error(
        "Login failed:",
        error,
      );

      // Clear invalid/incomplete auth state
      localStorage.removeItem(
        "smarttrip_access_token",
      );

      localStorage.removeItem(
        "smarttrip_refresh_token",
      );

      setUser(null);

      throw error;
    }
  };

  // =================================================
  // REGISTER
  // =================================================

  const register = async (
    data: RegisterData,
  ) => {
    try {
      await registerUser(data);

      // Automatically log in after registration
      await login(
        data.username,
        data.password,
      );
    } catch (error) {
      console.error(
        "Registration failed:",
        error,
      );

      throw error;
    }
  };

  // =================================================
  // LOGOUT
  // =================================================

  const logout = () => {
    localStorage.removeItem(
      "smarttrip_access_token",
    );

    localStorage.removeItem(
      "smarttrip_refresh_token",
    );

    setUser(null);
  };

  // =================================================
  // REFRESH CURRENT USER
  // =================================================

  const refreshUser = async () => {
    try {
      const currentUser =
        await getCurrentUser();

      setUser(currentUser);
    } catch (error) {
      console.error(
        "Failed to refresh user:",
        error,
      );

      localStorage.removeItem(
        "smarttrip_access_token",
      );

      localStorage.removeItem(
        "smarttrip_refresh_token",
      );

      setUser(null);

      throw error;
    }
  };

  // =================================================
  // CONTEXT VALUE
  // =================================================

  const contextValue: AuthContextValue = {
    user,
    isLoading,
    isAuthenticated:
      Boolean(user),
    login,
    register,
    logout,
    refreshUser,
  };

  return (
    <AuthContext.Provider
      value={contextValue}
    >
      {children}
    </AuthContext.Provider>
  );
}

// =================================================
// useAuth HOOK
// =================================================

export function useAuth() {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider",
    );
  }

  return context;
}