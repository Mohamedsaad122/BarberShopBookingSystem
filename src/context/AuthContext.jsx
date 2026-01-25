import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Init auth state from localStorage
        const storedUser = localStorage.getItem("currentUser");
        const storedAuth = localStorage.getItem("isAuthenticated");

        if (storedUser && storedAuth === "true") {
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const foundUser = users.find(
            (u) => u.email === email && u.password === password
        );

        if (foundUser) {
            // Remove password from session data for security (simulated)
            const { password, ...userWithoutPass } = foundUser;
            localStorage.setItem("currentUser", JSON.stringify(userWithoutPass));
            localStorage.setItem("isAuthenticated", "true");
            setUser(userWithoutPass);
            setIsAuthenticated(true);
            return { success: true };
        } else {
            return { success: false, message: "Invalid email or password" };
        }
    };

    const register = (userData) => {
        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const existingUser = users.find((u) => u.email === userData.email);

        if (existingUser) {
            return { success: false, message: "Email already registered" };
        }

        const newUser = { ...userData, id: Date.now() };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        // Auto login after register
        const { password, ...userWithoutPass } = newUser;
        localStorage.setItem("currentUser", JSON.stringify(userWithoutPass));
        localStorage.setItem("isAuthenticated", "true");
        setUser(userWithoutPass);
        setIsAuthenticated(true);

        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem("currentUser");
        localStorage.setItem("isAuthenticated", "false");
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider
            value={{ user, isAuthenticated, login, register, logout, loading }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
