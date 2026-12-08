
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("medislot_auth")) || {
        user: null,
        token: null,
        role: null,
      };
    } catch {
      return { user: null, token: null, role: null };
    }
  });

  const login = (user, token) => {
    const authData = {
      user,
      token,
      role: user.role,
    };

    setAuth(authData);
    localStorage.setItem("medislot_auth", JSON.stringify(authData));
  };

  const logout = () => {
    setAuth({
      user: null,
      token: null,
      role: null,
    });

    localStorage.removeItem("medislot_auth");
  };

  return (
    <AuthContext.Provider
      value={{
        user: auth.user,
        token: auth.token,
        role: auth.role,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
