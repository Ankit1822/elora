
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("elora-user") || "null"
      );
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("elora-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("elora-user");
    }
  }, [user]);

  // Register Demo User
  const registerUser = (userData) => {
    const newUser = {
      id: Date.now(),
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
    };

    setUser(newUser);
    return newUser;
  };

  // Login Demo User
  const loginUser = (email) => {
    try {
      const registeredUser = JSON.parse(
        localStorage.getItem("elora-registered-user") || "null"
      );

      if (!registeredUser || registeredUser.email !== email) {
        return false;
      }

      setUser(registeredUser);
      return true;
    } catch {
      return false;
    }
  };

  // Save Registered Profile
  const saveRegisteredUser = (userData) => {
    const newUser = {
      id: Date.now(),
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
    };

    localStorage.setItem(
      "elora-registered-user",
      JSON.stringify(newUser)
    );

    setUser(newUser);
    return newUser;
  };

  // Logout
  const logoutUser = () => {
    setUser(null);
  };

  const isAuthenticated = Boolean(user);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        registerUser,
        loginUser,
        saveRegisteredUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
