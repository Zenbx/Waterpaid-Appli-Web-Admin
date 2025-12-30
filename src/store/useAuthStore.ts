import { create } from 'zustand';
import { storage } from '../utils/storage';
import { authApi } from '../api/client';

export interface User {
    id: string; // id_user
    pseudo: string;
    phone: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    login: (phone: string, password: string) => Promise<void>;
    signup: (phone: string, pseudo: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    token: null,
    isLoading: true,

    login: async (phone, password) => {
        try {
            set({ isLoading: true });
            const response = await authApi.login({ phone, password });

            // Response Data Structure: { access_token: string, token_type: string, user: UserInfo }
            const { access_token, user } = response.data;

            await storage.setItem('user_token', access_token);
            await storage.setItem('user_id', user.user_id);
            // We should also store other info to persist pseudo across reloads without refetching immediately
            await storage.setItem('user_pseudo', user.user_pseudo);
            await storage.setItem('user_phone', user.user_phone);

            set({
                token: access_token,
                user: {
                    id: user.user_id,
                    pseudo: user.user_pseudo,
                    phone: user.user_phone
                },
                isLoading: false
            });
        } catch (error) {
            set({ isLoading: false });
            throw error;
        }
    },

    signup: async (phone, pseudo, password) => {
        try {
            set({ isLoading: true });
            await authApi.signup({ phone, pseudo, password });
            // After signup, usually auto-login or redirect to login.
            // I'll just finish loading.
            set({ isLoading: false });
        } catch (error) {
            set({ isLoading: false });
            throw error;
        }
    },

    logout: async () => {
        await storage.deleteItem('user_token');
        await storage.deleteItem('user_id');
        set({ user: null, token: null });
    },

    loadUser: async () => {
        try {
            const token = await storage.getItem('user_token');
            const userId = await storage.getItem('user_id');
            const pseudo = await storage.getItem('user_pseudo');
            const phone = await storage.getItem('user_phone');

            // Ideally fetch profile here to get fresh data
            // For now, we restore valid session
            if (token && userId) {
                // Ideally verify token or fetch profile
                set({
                    token,
                    user: {
                        id: userId,
                        pseudo: pseudo || 'User',
                        phone: phone || ''
                    },
                    isLoading: false
                });
            } else {
                set({ token: null, user: null, isLoading: false });
            }
        } catch (error) {
            set({ token: null, user: null, isLoading: false });
        }
    },
}));
