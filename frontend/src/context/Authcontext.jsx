
import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

const AuthContext = createContext(null);

const API_URL = "http://127.0.0.1:8000";

// Helper function to handle API responses
async function getResponseData(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Something went wrong"
    );
  }

  return data;
}

// Provider makes authentication available to all child components
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    () => localStorage.getItem("access_token")
  );
  const [loading, setLoading] = useState(true);

  // Fetch logged-in user's information
  useEffect(() => {
    async function loadUser() {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const userData = await getResponseData(response);
        setUser(userData);
      } catch (error) {
        console.error("Authentication error:", error);

        localStorage.removeItem("access_token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, [token]);

  // Login function
  const login = async (email, password) => {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    });

    const data = await getResponseData(response);

    localStorage.setItem("access_token", data.access_token);
    setToken(data.access_token);

    // Fetch user details after login
    const userResponse = await fetch(`${API_URL}/me`, {
      headers: {
        Authorization: `Bearer ${data.access_token}`
      }
    });

    const userData = await getResponseData(userResponse);
    setUser(userData);

    return userData;
  };

  // Signup function
  const signup = async (name, email, password) => {
    const response = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password
      })
    });

    await getResponseData(response);

    // Automatically log in after successful registration
    return login(email, password);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("access_token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: Boolean(user)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to access authentication
export function useAuth() {
  return useContext(AuthContext);
}
