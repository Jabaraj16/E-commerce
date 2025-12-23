import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for saved user on mount
        try {
            const savedUser = localStorage.getItem('user');
            if (savedUser) {
                setUser(JSON.parse(savedUser));
            }
        } catch (error) {
            console.error("Failed to parse user from local storage", error);
        } finally {
            setLoading(false);
        }
    }, []);

    const login = (email, password) => {
        // Mock login logic
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === 'admin@ekart.com' && password === 'admin123') {
                    const adminUser = {
                        id: 999,
                        name: 'Admin User',
                        email: email,
                        role: 'admin',
                        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                    };
                    setUser(adminUser);
                    localStorage.setItem('user', JSON.stringify(adminUser));
                    resolve(adminUser);
                } else if (email && password) {
                    const mockUser = {
                        id: 1,
                        name: 'John Doe',
                        email: email,
                        role: 'user',
                        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
                    };
                    setUser(mockUser);
                    localStorage.setItem('user', JSON.stringify(mockUser));
                    resolve(mockUser);
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 1000);
        });
    };

    const register = (name, email, password) => {
        // Mock register logic
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (name && email && password) {
                    const newUser = {
                        id: Math.floor(Math.random() * 1000),
                        name: name,
                        email: email,
                        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`
                    };
                    setUser(newUser);
                    localStorage.setItem('user', JSON.stringify(newUser));
                    resolve(newUser);
                } else {
                    reject(new Error('Please fill all fields'));
                }
            }, 1000);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
