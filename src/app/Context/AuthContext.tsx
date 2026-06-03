"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../supabase/supabase';
import AuthModal from '../Components/AuthModal';
import { User, Session } from '@supabase/supabase-js';

interface AuthContextType {
    openAuthModal: () => void;
    user: User | null;
}

const AuthContext = createContext<AuthContextType>({
    openAuthModal: () => {},
    user: null,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const handleAuthSync = (session: Session | null) => {
            if (session?.user) {
                setUser(session.user);
            } else {
                localStorage.clear(); 
                window.dispatchEvent(new Event("auth_logout"));
                setUser(null);
            }
        };

        supabase.auth.getSession().then(({ data: { session } }) => {
            handleAuthSync(session);
        });
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            handleAuthSync(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ openAuthModal: () => setIsOpen(true), user }}>
            {children}
            <AuthModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </AuthContext.Provider>
    );
};

export const useAuthModal = () => useContext(AuthContext);