import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { User } from '@supabase/supabase-js';

interface Profile {
    id: string;
    email: string;
    role: 'admin' | 'customer';
}

interface AuthContextType {
    user: User | null;
    profile: Profile | null;
    isAdmin: boolean;
    isLoading: boolean;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            console.log('[AuthContext] Initializing auth...');
            try {
                const { data: { session } } = await supabase.auth.getSession();
                console.log('[AuthContext] Got session:', session ? 'YES' : 'NO');
                setUser(session?.user ?? null);
                if (session?.user) {
                    console.log('[AuthContext] Fetching profile for user:', session.user.id);
                    await fetchProfile(session.user.id);
                }
            } catch (error: any) {
                console.error('[AuthContext] Error initializing auth:', error);

                // AUTO-RECOVERY LOGIC
                // If we get an AbortError, it means the browser is blocking requests (Service Worker or Cache issue).
                // We attempt to auto-nuke session storage and reload ONCE to fix it.
                if (error.message?.includes('AbortError') || error.message?.includes('signal is aborted')) {
                    const hasRetried = sessionStorage.getItem('maison_auth_retry');
                    if (!hasRetried) {
                        console.warn('⚠️ DETECTED CONNECTION BLOCK. INITIATING AUTO-RECOVERY...');
                        sessionStorage.setItem('maison_auth_retry', 'true');

                        // Dynamically import nuker to avoid circular deps if any
                        import('../utils/nuker').then(({ nuker }) => {
                            nuker(false); // false = don't confirm, just do it
                        });
                        return;
                    } else {
                        console.error('❌ Auto-recovery failed. Manual reset required.');
                    }
                }
            } finally {
                setIsLoading(false);
                console.log('[AuthContext] Loading complete');
            }
        };

        initializeAuth();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            console.log('[AuthContext] Auth state changed:', event, 'User:', session?.user?.email);
            setUser(session?.user ?? null);
            if (session?.user) {
                console.log('[AuthContext] onAuthStateChange - Fetching profile...');
                await fetchProfile(session.user.id);
            } else {
                console.log('[AuthContext] No session, clearing profile');
                setProfile(null);
                setIsAdmin(false);
            }
            setIsLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async (userId: string) => {
        console.log('[AuthContext] fetchProfile called for:', userId);
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .maybeSingle(); // Use maybeSingle to avoid 406/JSON errors if 0 rows

            console.log('[AuthContext] Profile query result:', { data, error });

            if (error) {
                if (error.message && error.message.includes('AbortError')) {
                    console.log('[AuthContext] Fetch aborted (harmless)');
                    return;
                }
                console.error('[AuthContext] Profile fetch error:', error);
                return;
            }

            if (data) {
                console.log('[AuthContext] Setting profile:', data);
                console.log('[AuthContext] Role:', data.role, 'isAdmin:', data.role === 'admin');
                setProfile(data);
                setIsAdmin(data.role === 'admin');
            } else {
                console.warn('[AuthContext] User exists in Auth but NO PROFILE found in table.');
                console.warn('[AuthContext] This usually happens after a database reset.');
                // Optional: We could try to auto-create here, but RLS might block it.
            }
        } catch (error) {
            console.error('[AuthContext] Error fetching profile:', error);
        }
    };

    const signOut = async () => {
        await supabase.auth.signOut();
    };

    return (
        <AuthContext.Provider value={{ user, isAdmin, profile, isLoading, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
