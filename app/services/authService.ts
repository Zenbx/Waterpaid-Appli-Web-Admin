/**
 * Authentication Service for WaterPaid Admin Dashboard
 * 
 * CORRECTION v2: Adapté pour gérer la réponse standard OAuth2 de FastAPI
 * Le backend retourne uniquement: { access_token, token_type }
 * Le frontend décode le JWT pour extraire les infos utilisateur
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import { AdminUser, LoginCredentials, AuthResponse } from '../types';
import { UserRole, VALIDATION } from '../constants';

// ============================================================================
// CONSTANTS
// ============================================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
const AUTH_ENDPOINT = '/auth';
const LOGIN_PATH = '/login';
const LOGOUT_PATH = '/logout';
const REFRESH_PATH = '/refresh';
const USER_ME_PATH = '/me'; // Pour récupérer les données utilisateur

const STORAGE_KEY_ADMIN = 'waterpaid_admin_user';
const STORAGE_KEY_TOKEN = 'waterpaid_admin_token';
const STORAGE_KEY_REFRESH_TOKEN = 'waterpaid_admin_refresh_token';
const STORAGE_KEY_TOKEN_EXPIRY = 'waterpaid_token_expiry';

const REQUEST_TIMEOUT_MS = 10000;
const MAX_RETRY_ATTEMPTS = 3;
const RETRY_DELAY_MS = 1000;
const TOKEN_EXPIRY_BUFFER_MINUTES = 5;

// ============================================================================
// CUSTOM ERROR CLASSES
// ============================================================================

class AuthenticationError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'AuthenticationError';
    }
}

class InvalidCredentialsError extends AuthenticationError {
    constructor(message: string = 'Numéro de téléphone ou mot de passe invalide') {
        super(message);
        this.name = 'InvalidCredentialsError';
    }
}

class InactiveAccountError extends AuthenticationError {
    constructor(message: string = 'Compte inactif. Veuillez contacter le support.') {
        super(message);
        this.name = 'InactiveAccountError';
    }
}

class InvalidTokenError extends AuthenticationError {
    constructor(message: string = 'Token d\'authentification invalide ou expiré') {
        super(message);
        this.name = 'InvalidTokenError';
    }
}

class NetworkError extends AuthenticationError {
    constructor(message: string = 'Échec de la requête réseau. Vérifiez votre connexion.') {
        super(message);
        this.name = 'NetworkError';
    }
}

class InvalidPhoneNumberError extends AuthenticationError {
    constructor(message: string = 'Format de numéro de téléphone invalide. Utilisez le format: +237XXXXXXXXX') {
        super(message);
        this.name = 'InvalidPhoneNumberError';
    }
}

// ============================================================================
// JWT DECODER - Décode le JWT pour extraire les infos utilisateur
// ============================================================================

/**
 * Décode un JWT token (sans vérification de signature)
 * @param token - Le JWT token à décoder
 * @returns L'objet payload décodé
 */
const decodeJWT = (token: string): any => {
    try {
        // Un JWT est composé de 3 parties séparées par des points: header.payload.signature
        const parts = token.split('.');
        if (parts.length !== 3) {
            throw new Error('Format JWT invalide');
        }
        
        // Décoder la partie payload (base64url)
        const payload = parts[1];
        const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
        return JSON.parse(decoded);
    } catch (error) {
        console.error('Erreur lors du décodage du JWT:', error);
        throw new InvalidTokenError('Impossible de décoder le token');
    }
};

// ============================================================================
// AXIOS INSTANCE
// ============================================================================

const createAuthAxiosInstance = (): AxiosInstance => {
    const instance = axios.create({
        baseURL: API_BASE_URL,
        timeout: REQUEST_TIMEOUT_MS,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
    });

    instance.interceptors.request.use(
        (config) => {
            const token = storageService.getToken();
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => {
            console.error('Request interceptor error:', error);
            return Promise.reject(error);
        }
    );

    instance.interceptors.response.use(
        (response) => response,
        async (error: AxiosError) => {
            if (error.response?.status === 401) {
                try {
                    await refreshToken();
                    return instance.request(error.config!);
                } catch (refresh_error) {
                    await logout();
                    throw new InvalidTokenError();
                }
            }
            return Promise.reject(error);
        }
    );

    return instance;
};

const auth_axios = createAuthAxiosInstance();

// ============================================================================
// STORAGE SERVICE
// ============================================================================

const storageService = {
    saveAdmin: (admin: AdminUser): void => {
        if (typeof window === 'undefined') return;
        try {
            localStorage.setItem(STORAGE_KEY_ADMIN, JSON.stringify(admin));
        } catch (error) {
            console.error('Failed to save admin to storage:', error);
        }
    },

    getAdmin: (): AdminUser | null => {
        if (typeof window === 'undefined') return null;
        try {
            const admin_json = localStorage.getItem(STORAGE_KEY_ADMIN);
            return admin_json ? JSON.parse(admin_json) : null;
        } catch (error) {
            console.error('Failed to get admin from storage:', error);
            return null;
        }
    },

    saveToken: (token: string): void => {
        if (typeof window === 'undefined') return;
        try {
            localStorage.setItem(STORAGE_KEY_TOKEN, token);
        } catch (error) {
            console.error('Failed to save token:', error);
        }
    },

    getToken: (): string | null => {
        if (typeof window === 'undefined') return null;
        try {
            return localStorage.getItem(STORAGE_KEY_TOKEN);
        } catch (error) {
            console.error('Failed to get token:', error);
            return null;
        }
    },

    saveRefreshToken: (refresh_token: string): void => {
        if (typeof window === 'undefined') return;
        try {
            localStorage.setItem(STORAGE_KEY_REFRESH_TOKEN, refresh_token);
        } catch (error) {
            console.error('Failed to save refresh token:', error);
        }
    },

    getRefreshToken: (): string | null => {
        if (typeof window === 'undefined') return null;
        try {
            return localStorage.getItem(STORAGE_KEY_REFRESH_TOKEN);
        } catch (error) {
            console.error('Failed to get refresh token:', error);
            return null;
        }
    },

    saveTokenExpiry: (expiry_timestamp: number): void => {
        if (typeof window === 'undefined') return;
        try {
            localStorage.setItem(STORAGE_KEY_TOKEN_EXPIRY, expiry_timestamp.toString());
        } catch (error) {
            console.error('Failed to save token expiry:', error);
        }
    },

    getTokenExpiry: (): number | null => {
        if (typeof window === 'undefined') return null;
        try {
            const expiry_str = localStorage.getItem(STORAGE_KEY_TOKEN_EXPIRY);
            return expiry_str ? parseInt(expiry_str, 10) : null;
        } catch (error) {
            console.error('Failed to get token expiry:', error);
            return null;
        }
    },

    clearAll: (): void => {
        if (typeof window === 'undefined') return;
        try {
            localStorage.removeItem(STORAGE_KEY_ADMIN);
            localStorage.removeItem(STORAGE_KEY_TOKEN);
            localStorage.removeItem(STORAGE_KEY_REFRESH_TOKEN);
            localStorage.removeItem(STORAGE_KEY_TOKEN_EXPIRY);
        } catch (error) {
            console.error('Failed to clear storage:', error);
        }
    },
};

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

const validatePhoneNumber = (phone_number: string): boolean => {
    return VALIDATION.PHONE_REGEX.test(phone_number);
};

const retryWithBackoff = async <T>(
    fn: () => Promise<T>,
    max_attempts: number = MAX_RETRY_ATTEMPTS,
    delay_ms: number = RETRY_DELAY_MS
): Promise<T> => {
    let attempt = 1;
    
    while (attempt <= max_attempts) {
        try {
            return await fn();
        } catch (error) {
            if (attempt === max_attempts) {
                throw error;
            }
            const backoff_delay = delay_ms * Math.pow(2, attempt - 1);
            console.warn(`Request failed, retrying in ${backoff_delay}ms (attempt ${attempt}/${max_attempts})`);
            await new Promise(resolve => setTimeout(resolve, backoff_delay));
            attempt++;
        }
    }
    
    throw new Error('Max retry attempts reached');
};

const calculateTokenExpiry = (expires_in_minutes: number): number => {
    const now_ms = Date.now();
    const expiry_ms = now_ms + (expires_in_minutes * 60 * 1000);
    return Math.floor(expiry_ms / 1000);
};

const isTokenExpired = (): boolean => {
    const expiry_timestamp = storageService.getTokenExpiry();
    if (!expiry_timestamp) return true;
    
    const now_timestamp = Math.floor(Date.now() / 1000);
    const buffer_timestamp = expiry_timestamp - (TOKEN_EXPIRY_BUFFER_MINUTES * 60);
    return now_timestamp >= buffer_timestamp;
};

const handleApiError = (error: unknown): AuthenticationError => {
    if (axios.isAxiosError(error)) {
        const axios_error = error as AxiosError<{ detail?: string; message?: string }>;
        const error_message = axios_error.response?.data?.detail 
            || axios_error.response?.data?.message 
            || axios_error.message;
        
        if (axios_error.response?.status === 401) {
            return new InvalidCredentialsError(error_message);
        }
        
        if (axios_error.response?.status === 403) {
            return new InactiveAccountError(error_message);
        }
        
        if (axios_error.code === 'ECONNABORTED' || axios_error.code === 'ETIMEDOUT') {
            return new NetworkError('Délai d\'attente dépassé. Veuillez réessayer.');
        }
        
        if (!axios_error.response) {
            return new NetworkError();
        }
        
        return new AuthenticationError(error_message || 'Une erreur inattendue s\'est produite');
    }
    
    if (error instanceof Error) {
        return new AuthenticationError(error.message);
    }
    
    return new AuthenticationError('Une erreur inattendue s\'est produite');
};

/**
 * 🔧 NOUVELLE FONCTION: Récupère les données utilisateur depuis /dashboard/{id_user}
 */
const fetchUserData = async (token: string, user_id: string): Promise<AdminUser> => {
    try {
        // Appeler l'endpoint /dashboard/{id_user} pour récupérer les infos utilisateur
        const response = await auth_axios.get(`/dashboard/${user_id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        
        console.log('✅ User data from dashboard:', response.data);
        
        // Le backend retourne { user_info, total_refills, total_spent, active_meters, recent_refills }
        return response.data.user_info as AdminUser;
        
    } catch (error) {
        console.error('❌ Failed to fetch user data from dashboard:', error);
        
        // Fallback: créer un objet AdminUser basique à partir du JWT
        const payload = decodeJWT(token);
        console.log('JWT Payload (fallback):', payload);
        
        return {
            user_id: payload.sub || payload.user_id || user_id,
            user_phone: payload.phone || payload.phone_number || '',
            user_pseudo: payload.name || payload.pseudo || 'Administrateur',
            user_email: payload.email || '',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        } as AdminUser;
    }
};

// ============================================================================
// PUBLIC API FUNCTIONS
// ============================================================================

/**
 * 🔧 CORRECTION v2: Adapté pour la réponse standard OAuth2
 * Backend retourne: { access_token, token_type }
 * On récupère les données utilisateur séparément
 */
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
        if (!validatePhoneNumber(credentials.phone_number)) {
            throw new InvalidPhoneNumberError();
        }
        
        console.info('Attempting login for phone:', credentials.phone_number);
        
        // 1️⃣ LOGIN: Récupérer le token
        const response = await retryWithBackoff(async () => {
            return await auth_axios.post(`${AUTH_ENDPOINT}${LOGIN_PATH}`, {
                phone: credentials.phone_number,
                password: credentials.password,
            });
        });
        
        console.log('✅ Login response:', response.data);
        
        // Extraire le token de la réponse
        const { access_token, token_type } = response.data;
        
        if (!access_token) {
            console.error('❌ No access_token in response:', response.data);
            throw new AuthenticationError('Token d\'accès manquant dans la réponse');
        }
        
        // 2️⃣ Décoder le JWT pour extraire le user_id
        let user_id: string;
        try {
            const payload = decodeJWT(access_token);
            console.log('✅ JWT decoded:', payload);
            
            // Le user_id est typiquement dans le champ "sub" du JWT
            user_id = payload.sub || payload.user_id;
            
            if (!user_id) {
                console.error('❌ No user_id in JWT payload:', payload);
                throw new AuthenticationError('User ID manquant dans le token');
            }
            
            console.log('✅ User ID extracted:', user_id);
        } catch (error) {
            console.error('❌ Failed to decode JWT:', error);
            throw new AuthenticationError('Token invalide');
        }
        
        // 3️⃣ Sauvegarder temporairement le token
        storageService.saveToken(access_token);
        
        // 4️⃣ Récupérer les données utilisateur depuis /dashboard/{id_user}
        let user: AdminUser;
        try {
            user = await fetchUserData(access_token, user_id);
            console.log('✅ User data fetched:', user);
        } catch (error) {
            console.error('❌ Failed to fetch user data:', error);
            throw new AuthenticationError('Impossible de récupérer les données utilisateur');
        }
        
        // 5️⃣ Calculer l'expiration du token (par défaut 30 minutes)
        const expires_in = 30;
        const expiry_timestamp = calculateTokenExpiry(expires_in);
        storageService.saveTokenExpiry(expiry_timestamp);
        
        // 6️⃣ Sauvegarder les données
        storageService.saveAdmin(user);
        
        console.info('✅ Login successful for user:', user.user_id);
        
        return {
            success: true,
            data: {
                user: user,
                token: access_token,
            },
            message: 'Connexion réussie',
        };
        
    } catch (error) {
        console.error('❌ Login failed:', error);
        throw handleApiError(error);
    }
};

export const logout = async (): Promise<{ success: boolean; message: string }> => {
    try {
        const token = storageService.getToken();
        
        if (token) {
            try {
                await auth_axios.post(`${AUTH_ENDPOINT}${LOGOUT_PATH}`);
            } catch (error) {
                console.warn('Logout API call failed, but clearing local data:', error);
            }
        }
        
        storageService.clearAll();
        console.info('Logout successful');
        
        return {
            success: true,
            message: 'Déconnexion réussie',
        };
        
    } catch (error) {
        storageService.clearAll();
        console.error('Logout error:', error);
        
        return {
            success: true,
            message: 'Déconnexion réussie (avec erreurs)',
        };
    }
};

export const getCurrentAdmin = (): { admin: AdminUser; token: string } | null => {
    const admin = storageService.getAdmin();
    const token = storageService.getToken();
    
    if (!admin || !token) return null;
    
    if (isTokenExpired()) {
        storageService.clearAll();
        return null;
    }
    
    return { admin, token };
};

export const refreshToken = async (): Promise<string> => {
    try {
        const refresh_token = storageService.getRefreshToken();
        
        if (!refresh_token) {
            throw new InvalidTokenError('Token de rafraîchissement non disponible');
        }
        
        console.info('Refreshing authentication token');
        
        const response = await retryWithBackoff(async () => {
            return await auth_axios.post(`${AUTH_ENDPOINT}${REFRESH_PATH}`, {
                refresh_token: refresh_token,
            });
        });
        
        const { access_token, refresh_token: new_refresh_token, expires_in } = response.data;
        
        if (!access_token) {
            throw new AuthenticationError('Réponse invalide du serveur');
        }
        
        const expiry_timestamp = calculateTokenExpiry(expires_in || 30);
        storageService.saveTokenExpiry(expiry_timestamp);
        
        storageService.saveToken(access_token);
        if (new_refresh_token) {
            storageService.saveRefreshToken(new_refresh_token);
        }
        
        console.info('Token refresh successful');
        return access_token;
        
    } catch (error) {
        console.error('Token refresh failed:', error);
        storageService.clearAll();
        throw handleApiError(error);
    }
};

export const isAuthenticated = (): boolean => {
    return getCurrentAdmin() !== null;
};

export const hasPermission = (permission: string): boolean => {
    const current = getCurrentAdmin();
    if (!current) return false;
    
    if (current.admin.role === UserRole.SUPER_ADMIN) {
        return true;
    }
    
    console.warn('Permission check not fully implemented, allowing by default');
    return true;
};

export const getAdminRole = (): UserRole | null => {
    const current = getCurrentAdmin();
    return current ? current.admin.role : null;
};

export const checkAndRefreshToken = async (): Promise<boolean> => {
    try {
        if (isTokenExpired()) {
            await refreshToken();
            return true;
        }
        return false;
    } catch (error) {
        console.error('Auto-refresh failed:', error);
        await logout();
        return false;
    }
};

// ============================================================================
// EXPORTS
// ============================================================================

export {
    AuthenticationError,
    InvalidCredentialsError,
    InactiveAccountError,
    InvalidTokenError,
    NetworkError,
    InvalidPhoneNumberError,
};