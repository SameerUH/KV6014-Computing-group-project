import { createContext, useContext, useEffect, useState, useCallback } from "react";

const AuthContext = createContext(null);

const profile_backend = '/API_backend/profile.php';
const logout_backend = '/API_backend/logout.php';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [checking, setChecking] = useState(true);

    // Asks the server who is logged in (based on the session cookie)
    const refresh = useCallback(async () => {
        try {
            const res = await fetch(profile_backend, { credentials: 'same-origin' });
            if (res.ok) {
                const data = await res.json();
                setUser(data.user);
            } else {
                setUser(null);
            }
        } catch {
            setUser(null);
        } finally {
            setChecking(false);
        }
    }, []);

    // Runs once when the app loads, so a page refresh keeps you logged in
    useEffect(() => { refresh(); }, [refresh]);

    const logout = async () => {
        try {
            await fetch(logout_backend, {
                method: 'POST',
                credentials: 'same-origin'
            });
        } finally {
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, checking, refresh, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);