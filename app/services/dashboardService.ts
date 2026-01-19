/**
 * Dashboard Service for WaterPaid Admin
 * 
 * This service fetches data from the real FastAPI backend and computes
 * dashboard statistics from available endpoints:
 * - GET /a/users - List all users
 * - GET /a/meters - List all meters
 * 
 * Since there's no dedicated /dashboard endpoint, we aggregate data client-side.
 * 
 * @author WaterPaid Team
 * @date 2025-12-24
 * @version 1.0.0
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import { DashboardStats } from '../types';
import { NetworkError } from './authService';

// ============================================================================
// TYPES - API Response Types
// ============================================================================

/**
 * User object returned by GET /a/users
 */
interface ApiUser {
    user_id: string;
    user_phone: string;
    user_pseudo: string;
    user_email: string;
    created_at: string;
    updated_at: string;
}

/**
 * Meter object returned by GET /a/meters
 */
interface ApiMeter {
    meter_id: string;
    user_id: string;
    admin_id: string;
    token: string;
    attributed: boolean;
    serial_id: string;
    meter_state: string;
    registered_at: string;
    device_id: string;
}

/**
 * Pagination parameters for API calls
 */
interface PaginationParams {
    skip?: number;
    limit?: number;
}

// ============================================================================
// CONFIGURATION - API settings
// ============================================================================

// API base URL from environment or default to localhost
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

// Admin endpoints
const ADMIN_USERS_ENDPOINT = '/a/users';
const ADMIN_METERS_ENDPOINT = '/a/meters';

// Default pagination values
const DEFAULT_SKIP = 0;
const DEFAULT_LIMIT = 1000; // Large limit to get all data for stats

// Request timeout in milliseconds
const REQUEST_TIMEOUT_MS = 10000;

// ============================================================================
// AXIOS INSTANCE - Configured HTTP client
// ============================================================================

/**
 * Create axios instance for dashboard requests
 * Automatically attaches JWT token from localStorage
 * @returns Configured AxiosInstance
 */
const createDashboardAxios = (): AxiosInstance => {
    // Create axios instance with base configuration
    const instance = axios.create({
        baseURL: API_BASE_URL,
        timeout: REQUEST_TIMEOUT_MS,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
    });

    // Add request interceptor to attach authentication token
    instance.interceptors.request.use(
        (config) => {
            // Get token from localStorage
            const token = localStorage.getItem('waterpaid_admin_token');
            
            // Attach token to Authorization header if it exists
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            
            return config;
        },
        (error) => {
            // Handle request error
            console.error('Request interceptor error:', error);
            return Promise.reject(error);
        }
    );

    return instance;
};

// Create the axios instance
const dashboard_axios = createDashboardAxios();

// ============================================================================
// HELPER FUNCTIONS - Utility functions
// ============================================================================

/**
 * Handle API errors and convert to appropriate error type
 * @param error - Error object from axios
 * @param context - Context message for logging
 * @returns Error with appropriate message
 */
const handleApiError = (error: unknown, context: string): Error => {
    // Check if it's an axios error
    if (axios.isAxiosError(error)) {
        const axios_error = error as AxiosError<{ detail?: string }>;
        
        // No response = network error
        if (!axios_error.response) {
            console.error(`Network error in ${context}:`, axios_error.message);
            throw new NetworkError('Impossible de contacter le serveur');
        }
        
        // Extract error message from response
        const error_message = axios_error.response.data?.detail 
            || `Erreur ${axios_error.response.status}`;
        
        console.error(`API error in ${context}:`, error_message);
        return new Error(error_message);
    }
    
    // Unknown error type
    console.error(`Unknown error in ${context}:`, error);
    return new Error('Erreur inattendue');
};

/**
 * Calculate statistics from users list
 * @param users - Array of users from API
 * @returns Computed user statistics
 */
const calculateUserStats = (users: ApiUser[]): {
    total_users: number;
    active_users: number;
    new_users_this_month: number;
} => {
    // Total number of users
    const total_users = users.length;
    
    // For now, assume all users are active (backend doesn't provide is_active)
    const active_users = total_users;
    
    // Calculate new users this month
    const now = new Date();
    const first_day_of_month = new Date(now.getFullYear(), now.getMonth(), 1);
    
    const new_users_this_month = users.filter(user => {
        const created_date = new Date(user.created_at);
        return created_date >= first_day_of_month;
    }).length;
    
    return {
        total_users,
        active_users,
        new_users_this_month,
    };
};

/**
 * Calculate statistics from meters list
 * @param meters - Array of meters from API
 * @returns Computed meter statistics
 */
const calculateMeterStats = (meters: ApiMeter[]): {
    total_meters: number;
    active_meters: number;
    attributed_meters: number;
    unattributed_meters: number;
    meters_by_state: Record<string, number>;
} => {
    // Total number of meters
    const total_meters = meters.length;
    
    // Count attributed vs unattributed meters
    const attributed_meters = meters.filter(m => m.attributed).length;
    const unattributed_meters = total_meters - attributed_meters;
    
    // For now, consider attributed meters as active
    // TODO: Update when backend provides real active/inactive status
    const active_meters = attributed_meters;
    
    // Count meters by state
    const meters_by_state: Record<string, number> = {};
    meters.forEach(meter => {
        const state = meter.meter_state || 'unknown';
        meters_by_state[state] = (meters_by_state[state] || 0) + 1;
    });
    
    return {
        total_meters,
        active_meters,
        attributed_meters,
        unattributed_meters,
        meters_by_state,
    };
};

// ============================================================================
// API FUNCTIONS - Fetching data from backend
// ============================================================================

/**
 * Fetch all users from backend
 * Calls GET /a/users with pagination
 * 
 * @param params - Pagination parameters (skip, limit)
 * @returns Promise<ApiUser[]> - Array of users
 * @throws NetworkError if request fails
 */
export const fetchAllUsers = async (params?: PaginationParams): Promise<ApiUser[]> => {
    try {
        // Log fetch attempt
        console.info('📥 Fetching users from backend...');
        
        // Make API request with pagination params
        const response = await dashboard_axios.get<ApiUser[]>(ADMIN_USERS_ENDPOINT, {
            params: {
                skip: params?.skip ?? DEFAULT_SKIP,
                limit: params?.limit ?? DEFAULT_LIMIT,
            },
        });
        
        // Log success
        console.log(`✅ Fetched ${response.data.length} users`);
        
        return response.data;
        
    } catch (error) {
        // Handle error and throw
        throw handleApiError(error, 'fetchAllUsers');
    }
};

/**
 * Fetch all meters from backend
 * Calls GET /a/meters
 * 
 * @returns Promise<ApiMeter[]> - Array of meters
 * @throws NetworkError if request fails
 */
export const fetchAllMeters = async (): Promise<ApiMeter[]> => {
    try {
        // Log fetch attempt
        console.info('📥 Fetching meters from backend...');
        
        // Make API request (no pagination params needed per swagger)
        const response = await dashboard_axios.get<ApiMeter[]>(ADMIN_METERS_ENDPOINT);
        
        // Log success
        console.log(`✅ Fetched ${response.data.length} meters`);
        
        return response.data;
        
    } catch (error) {
        // Handle error and throw
        throw handleApiError(error, 'fetchAllMeters');
    }
};

// ============================================================================
// DASHBOARD STATISTICS - Main function
// ============================================================================

/**
 * Get complete dashboard statistics
 * Fetches users and meters data, then computes statistics
 * 
 * @param user_id - Current user ID (for logging/filtering if needed)
 * @returns Promise<DashboardStats> - Computed dashboard statistics
 * @throws Error if data fetching fails
 */
export const getDashboardStats = async (user_id: string): Promise<DashboardStats> => {
    try {
        // Log dashboard stats request
        console.info('📊 Computing dashboard stats for user:', user_id);
        
        // Fetch data from both endpoints in parallel
        const [users, meters] = await Promise.all([
            fetchAllUsers(),
            fetchAllMeters(),
        ]);
        
        // Calculate user statistics
        const user_stats = calculateUserStats(users);
        
        // Calculate meter statistics
        const meter_stats = calculateMeterStats(meters);
        
        // Compute total revenue (mock for now - TODO: get from transactions)
        // This should come from a real transactions/refills endpoint
        const total_revenue = 0; // CFA
        
        // Compute recent activities count (mock for now)
        const recent_activities_count = users.length + meters.length;
        
        // Build dashboard stats object
        const dashboard_stats: DashboardStats = {
            // User metrics
            total_users: user_stats.total_users,
            active_users: user_stats.active_users,
            new_users_this_month: user_stats.new_users_this_month,
            
            // Meter metrics
            total_meters: meter_stats.total_meters,
            active_meters: meter_stats.active_meters,
            attributed_meters: meter_stats.attributed_meters,
            unattributed_meters: meter_stats.unattributed_meters,
            
            // Financial metrics (TODO: implement when backend provides data)
            total_revenue: total_revenue,
            revenue_this_month: 0,
            revenue_today: 0,
            
            // Activity metrics (TODO: implement when backend provides data)
            recent_activities_count: recent_activities_count,
            pending_issues_count: 0,
            
            // Additional data
            meters_by_state: meter_stats.meters_by_state,
            
            // Timestamp
            last_updated: new Date().toISOString(),
        };
        
        // Log computed stats
        console.log('✅ Dashboard stats computed:', {
            users: user_stats.total_users,
            meters: meter_stats.total_meters,
            active_meters: meter_stats.active_meters,
        });
        
        return dashboard_stats;
        
    } catch (error) {
        // Log error
        console.error('❌ Error computing dashboard stats:', error);
        
        // Re-throw to be handled by caller
        if (error instanceof Error) {
            throw error;
        }
        
        throw new Error('Erreur inattendue lors de la récupération des statistiques');
    }
};

// ============================================================================
// ADDITIONAL FUNCTIONS - Placeholder for future features
// ============================================================================

/**
 * Get revenue chart data (time series)
 * TODO: Implement when backend provides transactions/refills endpoint
 * 
 * @param user_id - User ID
 * @param period - Period for chart data (daily, weekly, monthly)
 * @returns Promise with chart data
 */
export const getRevenueChartData = async (
    user_id: string, 
    period: 'daily' | 'weekly' | 'monthly' = 'daily'
): Promise<{
    labels: string[];
    values: number[];
}> => {
    // Log not implemented warning
    console.warn('⚠️  getRevenueChartData not implemented - backend endpoint needed');
    
    // Return mock data for now
    return {
        labels: [],
        values: [],
    };
};

/**
 * Get recent alerts/issues
 * TODO: Implement when backend provides alerts endpoint
 * 
 * @param user_id - User ID
 * @param limit - Maximum number of alerts to fetch
 * @returns Promise with alerts array
 */
export const getRecentAlerts = async (
    user_id: string, 
    limit: number = 10
): Promise<Array<{
    alert_id: string;
    message: string;
    severity: 'info' | 'warning' | 'error';
    created_at: string;
}>> => {
    // Log not implemented warning
    console.warn('⚠️  getRecentAlerts not implemented - backend endpoint needed');
    
    // Return empty array for now
    return [];
};

/**
 * Get user growth data for charts
 * Computes growth from users list
 * 
 * @returns Promise with user growth data
 */
export const getUserGrowthData = async (): Promise<{
    labels: string[];
    values: number[];
}> => {
    try {
        // Fetch all users
        const users = await fetchAllUsers();
        
        // Group users by month
        const users_by_month: Record<string, number> = {};
        
        users.forEach(user => {
            const created_date = new Date(user.created_at);
            const month_key = `${created_date.getFullYear()}-${String(created_date.getMonth() + 1).padStart(2, '0')}`;
            
            users_by_month[month_key] = (users_by_month[month_key] || 0) + 1;
        });
        
        // Sort by month and prepare data
        const sorted_months = Object.keys(users_by_month).sort();
        const labels = sorted_months.map(month => {
            const [year, m] = month.split('-');
            const date = new Date(parseInt(year), parseInt(m) - 1);
            return date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
        });
        const values = sorted_months.map(month => users_by_month[month]);
        
        return { labels, values };
        
    } catch (error) {
        console.error('Error computing user growth:', error);
        return { labels: [], values: [] };
    }
};

/**
 * Get meter distribution data for charts
 * Computes distribution from meters list
 * 
 * @returns Promise with meter distribution data
 */
export const getMeterDistributionData = async (): Promise<{
    labels: string[];
    values: number[];
}> => {
    try {
        // Fetch all meters
        const meters = await fetchAllMeters();
        
        // Count by state
        const meters_by_state: Record<string, number> = {};
        
        meters.forEach(meter => {
            const state = meter.meter_state || 'Unknown';
            meters_by_state[state] = (meters_by_state[state] || 0) + 1;
        });
        
        // Prepare data
        const labels = Object.keys(meters_by_state);
        const values = Object.values(meters_by_state);
        
        return { labels, values };
        
    } catch (error) {
        console.error('Error computing meter distribution:', error);
        return { labels: [], values: [] };
    }
};