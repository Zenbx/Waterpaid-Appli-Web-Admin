/**
 * TypeScript Types and Interfaces
 * 
 * This file contains all TypeScript type definitions for the application.
 * Following the development charter with snake_case for properties.
 * 
 * @author WaterPaid Team - Dr Anne Marie CHANA
 * @date 2025-01-02
 * @updated 2025-12-23 - Modified login to use phone_number instead of email
 */

import {
    UserRole,
    MeterStatus,
    TransactionStatus,
    AlertType,
    SortDirection,
    ExportFormat,
} from '../constants';

// ============================================================================
// AUTHENTICATION & USER TYPES
// ============================================================================

/**
 * Admin user interface
 */
export interface AdminUser {
    user_id: string;
    user_phone: string;
    user_pseudo: string;
    user_email: string;
    created_at: string;
    updated_at: string;
    // Champs optionnels si nécessaire
    role?: UserRole;
    is_active?: boolean;
}

/**
 * Login credentials - Uses phone number with country code (e.g., +237698958775)
 */
export interface LoginCredentials {
    phone_number: string;  // Format: +237XXXXXXXXX
    password: string;
}

/**
 * Authentication response
 */
export interface AuthResponse {
    success: boolean;
    data: {
        user: AdminUser;
        token: string;
    };
    message: string;
}

// ============================================================================
// CUSTOMER TYPES
// ============================================================================

/**
 * Customer (end user) interface
 */
export interface Customer {
    user_id: string;
    full_name: string;
    email: string;
    phone_number: string;
    meter_id: string;
    address?: string;
    city?: string;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

/**
 * Customer with meter details
 */
export interface CustomerWithMeter extends Customer {
    meter: Meter;
    current_balance: number;
    total_consumption: number;
    last_recharge_date: string | null;
}

// ============================================================================
// METER TYPES
// ============================================================================

/**
 * Water meter interface
 */
export interface Meter {
    meter_id: string;
    meter_number: string;
    user_id: string;
    status: MeterStatus;
    current_balance: number;
    total_consumption: number;
    installation_date: string;
    last_reading_date: string;
    location?: string;
    battery_level?: number;
    signal_strength?: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}
/**
 * Meter statistics
 */
export interface MeterStats {
    meter_id: string;
    daily_consumption: number;
    weekly_consumption: number;
    monthly_consumption: number;
    daily_cost: number;
    weekly_cost: number;
    monthly_cost: number;
    average_daily_consumption: number;
}

/**
 * Meter control command
 */
export interface MeterCommand {
    meter_id: string;
    command: 'open_valve' | 'close_valve' | 'reset' | 'update_firmware';
    parameters?: Record<string, any>;
}

// ============================================================================
// TRANSACTION TYPES
// ============================================================================

/**
 * Recharge transaction interface
 */
export interface Transaction {
    transaction_id: string;
    user_id: string;
    meter_id: string;
    amount: number;
    volume: number;
    transaction_type: 'recharge' | 'consumption';
    status: TransactionStatus;
    payment_method: string;
    reference: string;
    created_at: string;
    updated_at: string;
}

/**
 * Consumption record
 */
export interface ConsumptionRecord {
    record_id: string;
    meter_id: string;
    date: string;
    liters_consumed: number;
    cost_fcfa: number;
    balance_before: number;
    balance_after: number;
}

// ============================================================================
// ALERT TYPES
// ============================================================================

/**
 * System alert interface
 */
export interface Alert {
    alert_id: string;
    meter_id: string;
    user_id: string;
    type: AlertType;
    severity: 'low' | 'medium' | 'high' | 'critical';
    message: string;
    details?: Record<string, any>;
    is_read: boolean;
    is_resolved: boolean;
    created_at: string;
    resolved_at: string | null;
    resolved_by?: string;
}

// ============================================================================
// DASHBOARD TYPES
// ============================================================================

/**
 * Dashboard statistics
 */
/**
 * Dashboard statistics interface
 * Contains all metrics displayed on the admin dashboard
 */
export interface DashboardStats {
    // User metrics
    total_users: number;
    active_users: number;
    new_users_this_month: number;
    
    // Meter metrics
    total_meters: number;
    active_meters: number;
    attributed_meters: number;
    unattributed_meters: number;
    
    // Financial metrics
    total_revenue: number;
    revenue_this_month: number;
    revenue_today: number;
    
    // Activity metrics
    recent_activities_count: number;
    pending_issues_count: number;
    
    // Additional data
    meters_by_state: Record<string, number>;
    
    // Metadata
    last_updated: string;
}

export interface Refill {
    refill_id: string;
    user_id: string;
    meter_id: string;
    refill_phone: string;
    refill_method: string;
    refill_state: string;
    price: number;
    volume: number;
    created_at: string;
    updated_at: string;
    receiver_phone: string;
}

/**
 * Chart data point
 */
export interface ChartDataPoint {
    date: string;
    value: number;
    label?: string;
}

/**
 * Revenue chart data
 */
export interface RevenueChartData {
    daily: ChartDataPoint[];
    weekly: ChartDataPoint[];
    monthly: ChartDataPoint[];
}

// ============================================================================
// PRICING TYPES
// ============================================================================

/**
 * Pricing tier
 */
export interface PricingTier {
    tier_id: string;
    name: string;
    price_per_liter: number;
    min_consumption: number;
    max_consumption: number | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

// ============================================================================
// PAGINATION & FILTERING TYPES
// ============================================================================

/**
 * Pagination parameters
 */
export interface PaginationParams {
    page: number;
    page_size: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        current_page: number;
        page_size: number;
        total_items: number;
        total_pages: number;
        has_next: boolean;
        has_previous: boolean;
    };
}

/**
 * Sort parameters
 */
export interface SortParams {
    field: string;
    direction: SortDirection;
}

/**
 * Filter parameters for meters
 */
export interface MeterFilterParams {
    status?: MeterStatus[];
    search?: string;
    city?: string;
    is_online?: boolean;
    low_battery?: boolean;
    low_balance?: boolean;
}

/**
 * Filter parameters for users
 */
export interface UserFilterParams {
    role?: UserRole[];
    is_active?: boolean;
    search?: string;
}

/**
 * Filter parameters for transactions
 */
export interface TransactionFilterParams {
    status?: TransactionStatus[];
    payment_method?: string[];
    date_from?: string;
    date_to?: string;
    min_amount?: number;
    max_amount?: number;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

/**
 * Standard API response
 */
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    error?: {
        code: string;
        message: string;
        details?: any;
    };
}

/**
 * Bulk operation result
 */
export interface BulkOperationResult {
    total: number;
    successful: number;
    failed: number;
    errors: Array<{
        item_id: string;
        error: string;
    }>;
}

// ============================================================================
// FORM TYPES
// ============================================================================

/**
 * User form data
 */
export interface UserFormData {
    full_name: string;
    email: string;
    phone_number: string;
    password?: string;
    role: UserRole;
    is_active: boolean;
}

/**
 * Customer form data
 */
export interface CustomerFormData {
    full_name: string;
    email: string;
    phone_number: string;
    meter_id: string;
    address?: string;
    city?: string;
    password: string;
}

/**
 * Meter form data
 */
export interface MeterFormData {
    serial_number: string;
    user_id: string;
    location: {
        latitude: number;
        longitude: number;
        address: string;
    };
    pricing_per_liter: number;
    installation_date: string;
}

/**
 * Pricing form data
 */
export interface PricingFormData {
    name: string;
    price_per_liter: number;
    min_consumption: number;
    max_consumption: number | null;
    is_active: boolean;
}

// ============================================================================
// EXPORT TYPES
// ============================================================================

/**
 * Export options
 */
export interface ExportOptions {
    format: ExportFormat;
    filename?: string;
    date_from?: string;
    date_to?: string;
    filters?: Record<string, any>;
}

// ============================================================================
// NOTIFICATION TYPES
// ============================================================================

/**
 * Toast notification
 */
export interface ToastNotification {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    duration?: number;
}