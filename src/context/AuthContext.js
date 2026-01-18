import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");
  const [token, setToken] = useState(null);

  const login = (username, role) => {
    setIsLoggedIn(true);
    setUserName(username);
    setRole(role);
    setToken("dummy-auth-token");
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserName("");
    setRole("");
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, userName, role, token, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
