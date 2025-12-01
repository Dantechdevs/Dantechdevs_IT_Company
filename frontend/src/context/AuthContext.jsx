import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../utils/api';

// shape: { user, login, logout, loading }
const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // on mount, read token & fetch profile
    useEffect(() => {
        async function init() {
            const token = localStorage.getItem('dantech_token');
            if (token) {
                try {
                    const res = await api.get('/auth/profile.php'); // implement backend endpoint
                    setUser(res.data.user);
                } catch (err) {
                    console.error('Auth init failed', err);
                    localStorage.removeItem('dantech_token');
                    setUser(null);
                }
            }
            setLoading(false);
        }
        init();
    }, []);

    async function login(credentials) {
        const res = await api.post('/auth/login.php', credentials);
        if (res.data.token) {
            localStorage.setItem('dantech_token', res.data.token);
            // fetch profile
            const profile = await api.get('/auth/profile.php');
            setUser(profile.data.user);
        }
        return res.data;
    }

    function logout() {
        localStorage.removeItem('dantech_token');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
export const useAuthSafe = useAuth;
