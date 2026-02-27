import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, loginRequest, initSignupRequest, completeSignupRequest } from '../services/api';

interface AuthUser {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

interface AuthContextValue {
    user: AuthUser | null;
    token: string | null;
    isAuthenticated: boolean;
    initializing: boolean;
    login: (email: string, password: string) => Promise<void>;
    initSignup: (email: string) => Promise<{ message: string }>;
    completeSignup: (name: string, email: string, password: string, otp: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const TOKEN_KEY = 'fs_token';
const USER_KEY = 'fs_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem(TOKEN_KEY);
        const storedUser = localStorage.getItem(USER_KEY);

        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser) as AuthUser);
            api.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
        }
        setInitializing(false);
    }, []);

    const login = async (email: string, password: string) => {
        const response = await loginRequest({ email, password });
        const nextToken = response.token;
        const nextUser = response.user;

        setToken(nextToken);
        setUser(nextUser);
        localStorage.setItem(TOKEN_KEY, nextToken);
        localStorage.setItem(USER_KEY, JSON.stringify(nextUser));

        api.defaults.headers.common.Authorization = `Bearer ${nextToken}`;
    };

    const initSignup = async (email: string) => {
        return await initSignupRequest(email);
    };

    const completeSignup = async (name: string, email: string, password: string, otp: string) => {
        const response = await completeSignupRequest({ name, email, password, otp });
        const nextToken = response.token;
        const nextUser = response.user;

        setToken(nextToken);
        setUser(nextUser);
        localStorage.setItem(TOKEN_KEY, nextToken);
        localStorage.setItem(USER_KEY, JSON.stringify(nextUser));

        api.defaults.headers.common.Authorization = `Bearer ${nextToken}`;
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        delete api.defaults.headers.common.Authorization;
    };

    const value = useMemo<AuthContextValue>(() => ({
        user,
        token,
        isAuthenticated: Boolean(user && token),
        initializing,
        login,
        initSignup,
        completeSignup,
        logout,
    }), [user, token, initializing]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
