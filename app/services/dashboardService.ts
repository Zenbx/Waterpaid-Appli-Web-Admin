/**
 * Dashboard Service - Appelle le vrai backend FastAPI
 * @author WaterPaid Team
 * @date 2025-12-24
 */

import axios, { AxiosInstance } from 'axios';
import { DashboardStats } from '../types';
import { NetworkError } from './authService';

// ============================================================================
// CONFIGURATION
// ============================================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
const DASHBOARD_ENDPOINT = '/dashboard';

// ============================================================================
// AXIOS INSTANCE
// ============================================================================

/**
 * Crée une instance axios pour les requêtes dashboard
 */
const createDashboardAxios = (): AxiosInstance => {
    const instance = axios.create({
        baseURL: API_BASE_URL,
        timeout: 10000,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
    });

    // Intercepteur pour ajouter le token
    instance.interceptors.request.use(
        (config) => {
            const token = localStorage.getItem('waterpaid_admin_token');
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => {
            return Promise.reject(error);
        }
    );

    return instance;
};

const dashboard_axios = createDashboardAxios();

// ============================================================================
// API FUNCTIONS
// ============================================================================

/**
 * Récupère les statistiques du dashboard pour un utilisateur
 * @param user_id - ID de l'utilisateur
 * @returns Promise<DashboardStats>
 */
export const getDashboardStats = async (user_id: string): Promise<DashboardStats> => {
    try {
        console.info('📊 Fetching dashboard stats for user:', user_id);
        
        const response = await dashboard_axios.get(`${DASHBOARD_ENDPOINT}/${user_id}`);
        
        console.log('✅ Dashboard stats received:', response.data);
        
        return response.data as DashboardStats;
        
    } catch (error) {
        console.error('❌ Error fetching dashboard stats:', error);
        
        if (axios.isAxiosError(error)) {
            if (!error.response) {
                throw new NetworkError('Impossible de contacter le serveur');
            }
            
            const message = error.response.data?.detail || 'Erreur lors de la récupération des statistiques';
            throw new Error(message);
        }
        
        throw new Error('Erreur inattendue lors de la récupération des statistiques');
    }
};

/**
 * Récupère les données pour les graphiques de revenue
 * Note: À implémenter selon votre backend
 */
export const getRevenueChartData = async (user_id: string): Promise<any> => {
    // TODO: Implémenter si le backend fournit cet endpoint
    console.warn('getRevenueChartData not implemented yet');
    return {
        daily: [],
        weekly: [],
        monthly: [],
    };
};

/**
 * Récupère les alertes récentes
 * Note: À implémenter selon votre backend
 */
export const getRecentAlerts = async (user_id: string, limit: number = 10): Promise<any[]> => {
    // TODO: Implémenter si le backend fournit cet endpoint
    console.warn('getRecentAlerts not implemented yet');
    return [];
};