/**
 * Application Constants
 * 
 * This file contains all application-wide constants including:
 * - Color scheme from the graphic charter
 * - API configuration
 * - User roles and permissions
 * - Status enums
 * - Application configuration
 * 
 * @author WaterPaid Team
 * @date 2025-01-02
 */

// COLORS - Following the graphic charter specifications
export const COLORS = {
    // Primary colors from charter
    PRIMARY_BLUE: '#0077FF',
    PRIMARY_DARK: '#0056B3',
    PRIMARY_LIGHT: '#3399FF',
    WHITE: '#FFFFFF',
    LIGHT_GRAY: '#F2F2F2',
    
    // Status colors
    SUCCESS_GREEN: '#4CAF50',
    WARNING_ORANGE: '#FF9800',
    ERROR_RED: '#F44336',
    INFO_BLUE: '#2196F3',
    
    // Text colors
    TEXT_DARK: '#1F2937',
    TEXT_MEDIUM: '#4B5563',
    TEXT_LIGHT: '#9CA3AF',
    
    // Background colors
    BG_LIGHT: '#F9FAFB',
    BG_WHITE: '#FFFFFF',
    BORDER_GRAY: '#E5E7EB',
};

// API CONFIGURATION
export const API_CONFIG = {
    BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'https://api.waterpaid.cm',
    TIMEOUT: 30000,
    RETRY_ATTEMPTS: 3,
};

// APP CONFIGURATION
export const APP_CONFIG = {
    APP_NAME: 'WaterPaid Admin',
    VERSION: '1.0.0',
    COMPANY_NAME: 'WaterPaid',
    SUPPORT_EMAIL: 'support@waterpaid.cm',
    SUPPORT_PHONE: '+237 675 518 880',
    
    // Pagination
    DEFAULT_PAGE_SIZE: 10,
    PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
    
    // Map configuration
    MAP_DEFAULT_CENTER: [3.848, 11.502], // Yaoundé, Cameroon
    MAP_DEFAULT_ZOOM: 12,
    
    // Currency
    CURRENCY: 'FCFA',
    
    // Refresh intervals (in milliseconds)
    DASHBOARD_REFRESH_INTERVAL: 30000, // 30 seconds
    ALERTS_REFRESH_INTERVAL: 10000,    // 10 seconds
};

// USER ROLES
export enum UserRole {
    SUPER_ADMIN = 'super_admin',
    ADMIN = 'admin',
    TECHNICIAN = 'technician',
    SUPERVISOR = 'supervisor',
}

// USER ROLE LABELS
export const USER_ROLE_LABELS: Record<UserRole, string> = {
    [UserRole.SUPER_ADMIN]: 'Super Administrator',
    [UserRole.ADMIN]: 'Administrator',
    [UserRole.TECHNICIAN]: 'Technician',
    [UserRole.SUPERVISOR]: 'Supervisor',
};

// METER STATUS
export enum MeterStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    OFFLINE = 'offline',
    ERROR = 'error',
    MAINTENANCE = 'maintenance',
}

// METER STATUS LABELS AND COLORS
export const METER_STATUS_CONFIG: Record<MeterStatus, { label: string; color: string }> = {
    [MeterStatus.ACTIVE]: { label: 'Active', color: COLORS.SUCCESS_GREEN },
    [MeterStatus.INACTIVE]: { label: 'Inactive', color: COLORS.WARNING_ORANGE },
    [MeterStatus.OFFLINE]: { label: 'Offline', color: COLORS.TEXT_LIGHT },
    [MeterStatus.ERROR]: { label: 'Error', color: COLORS.ERROR_RED },
    [MeterStatus.MAINTENANCE]: { label: 'Maintenance', color: COLORS.INFO_BLUE },
};

// TRANSACTION STATUS
export enum TransactionStatus {
    PENDING = 'pending',
    SUCCESS = 'success',
    FAILED = 'failed',
    CANCELLED = 'cancelled',
}

// TRANSACTION STATUS LABELS AND COLORS
export const TRANSACTION_STATUS_CONFIG: Record<TransactionStatus, { label: string; color: string }> = {
    [TransactionStatus.PENDING]: { label: 'Pending', color: COLORS.WARNING_ORANGE },
    [TransactionStatus.SUCCESS]: { label: 'Success', color: COLORS.SUCCESS_GREEN },
    [TransactionStatus.FAILED]: { label: 'Failed', color: COLORS.ERROR_RED },
    [TransactionStatus.CANCELLED]: { label: 'Cancelled', color: COLORS.TEXT_LIGHT },
};

// ALERT TYPES
export enum AlertType {
    LOW_CREDIT = 'low_credit',
    AUTO_CUT = 'auto_cut',
    LEAK_DETECTED = 'leak_detected',
    LOW_BATTERY = 'low_battery',
    OFFLINE = 'offline',
    RECHARGE_SUCCESS = 'recharge_success',
    MAINTENANCE_REQUIRED = 'maintenance_required',
}

// ALERT TYPE CONFIGURATION
export const ALERT_TYPE_CONFIG: Record<AlertType, { label: string; color: string; icon: string }> = {
    [AlertType.LOW_CREDIT]: {
        label: 'Low Credit',
        color: COLORS.WARNING_ORANGE,
        icon: 'warning',
    },
    [AlertType.AUTO_CUT]: {
        label: 'Auto Cut',
        color: COLORS.ERROR_RED,
        icon: 'power_off',
    },
    [AlertType.LEAK_DETECTED]: {
        label: 'Leak Detected',
        color: COLORS.ERROR_RED,
        icon: 'water_damage',
    },
    [AlertType.LOW_BATTERY]: {
        label: 'Low Battery',
        color: COLORS.WARNING_ORANGE,
        icon: 'battery_alert',
    },
    [AlertType.OFFLINE]: {
        label: 'Offline',
        color: COLORS.TEXT_LIGHT,
        icon: 'wifi_off',
    },
    [AlertType.RECHARGE_SUCCESS]: {
        label: 'Recharge Success',
        color: COLORS.SUCCESS_GREEN,
        icon: 'check_circle',
    },
    [AlertType.MAINTENANCE_REQUIRED]: {
        label: 'Maintenance Required',
        color: COLORS.INFO_BLUE,
        icon: 'build',
    },
};

// PRICING UNITS
export const PRICING_PER_LITER = 20; // 20 FCFA per liter (default)

// DATE FORMATS
export const DATE_FORMATS = {
    SHORT: 'dd/MM/yyyy',
    LONG: 'dd MMMM yyyy',
    WITH_TIME: 'dd/MM/yyyy HH:mm',
    TIME_ONLY: 'HH:mm',
    ISO: "yyyy-MM-dd'T'HH:mm:ss",
};

// MOBILE MONEY PROVIDERS
export const MOBILE_MONEY_PROVIDERS = [
    {
        id: 'mtn',
        name: 'MTN Mobile Money',
        code: '*126#',
        color: '#FFCC00',
    },
    {
        id: 'orange',
        name: 'Orange Money',
        code: '#150#',
        color: '#FF7900',
    },
];

// CHART COLORS (for dashboard graphs)
export const CHART_COLORS = [
    '#0077FF', // Primary blue
    '#4CAF50', // Success green
    '#FF9800', // Warning orange
    '#F44336', // Error red
    '#2196F3', // Info blue
    '#9C27B0', // Purple
    '#00BCD4', // Cyan
    '#FF5722', // Deep orange
];

// PERMISSIONS
export const PERMISSIONS = {
    // User management
    VIEW_USERS: 'view_users',
    CREATE_USER: 'create_user',
    EDIT_USER: 'edit_user',
    DELETE_USER: 'delete_user',
    
    // Meter management
    VIEW_METERS: 'view_meters',
    CREATE_METER: 'create_meter',
    EDIT_METER: 'edit_meter',
    DELETE_METER: 'delete_meter',
    CONTROL_METER: 'control_meter', // Open/close valve
    
    // Pricing management
    VIEW_PRICING: 'view_pricing',
    EDIT_PRICING: 'edit_pricing',
    
    // System settings
    VIEW_SETTINGS: 'view_settings',
    EDIT_SETTINGS: 'edit_settings',
    
    // Reports
    VIEW_REPORTS: 'view_reports',
    EXPORT_REPORTS: 'export_reports',
};

// ROLE PERMISSIONS MAPPING
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
    [UserRole.SUPER_ADMIN]: Object.values(PERMISSIONS),
    [UserRole.ADMIN]: [
        PERMISSIONS.VIEW_USERS,
        PERMISSIONS.CREATE_USER,
        PERMISSIONS.EDIT_USER,
        PERMISSIONS.VIEW_METERS,
        PERMISSIONS.CREATE_METER,
        PERMISSIONS.EDIT_METER,
        PERMISSIONS.CONTROL_METER,
        PERMISSIONS.VIEW_PRICING,
        PERMISSIONS.EDIT_PRICING,
        PERMISSIONS.VIEW_REPORTS,
        PERMISSIONS.EXPORT_REPORTS,
    ],
    [UserRole.TECHNICIAN]: [
        PERMISSIONS.VIEW_USERS,
        PERMISSIONS.VIEW_METERS,
        PERMISSIONS.CONTROL_METER,
        PERMISSIONS.VIEW_REPORTS,
    ],
    [UserRole.SUPERVISOR]: [
        PERMISSIONS.VIEW_USERS,
        PERMISSIONS.VIEW_METERS,
        PERMISSIONS.VIEW_PRICING,
        PERMISSIONS.VIEW_REPORTS,
        PERMISSIONS.EXPORT_REPORTS,
    ],
};

// VALIDATION RULES
export const VALIDATION = {
    PASSWORD_MIN_LENGTH: 8,
    PASSWORD_REGEX: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/,
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE_REGEX: /^\+237[0-9]{9}$/,
    METER_ID_REGEX: /^METER_[A-Z0-9]{3,10}$/,
};

// TABLE SORT DIRECTIONS
export enum SortDirection {
    ASC = 'asc',
    DESC = 'desc',
}

// EXPORT FORMATS
export enum ExportFormat {
    CSV = 'csv',
    EXCEL = 'excel',
    PDF = 'pdf',
}