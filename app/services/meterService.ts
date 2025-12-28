/**
 * Mock Meter Service
 * 
 * Simulates API calls for meter management operations.
 * Includes CRUD operations, status monitoring, and control commands.
 * 
 * @author WaterPaid Team
 * @date 2025-01-02
 */

import { Meter, MeterStats, MeterCommand, MeterFilterParams, PaginatedResponse, ApiResponse } from '../types';
import { MeterStatus } from '../constants';

// Mock meters database
const MOCK_METERS: Meter[] = [
    {
        meter_id: 'METER_001',
        user_id: 'user_001',
        serial_number: 'WP-2024-001',
        location: {
            latitude: 3.8480,
            longitude: 11.5021,
            address: '123 Rue de la Paix, Yaoundé',
        },
        status: MeterStatus.ACTIVE,
        balance_fcfa: 8500,
        balance_liters: 425,
        total_consumed_liters: 12750,
        battery_level: 85,
        signal_strength: 92,
        is_online: true,
        installation_date: '2024-01-15T10:00:00Z',
        last_maintenance_date: '2024-12-01T14:00:00Z',
        pricing_per_liter: 20,
        firmware_version: '2.1.0',
        last_update: new Date().toISOString(),
        token: null, // <--- champ token ajouté
    },
    {
        meter_id: 'METER_002',
        user_id: 'user_002',
        serial_number: 'WP-2024-002',
        location: {
            latitude: 3.8690,
            longitude: 11.5180,
            address: '456 Avenue Kennedy, Yaoundé',
        },
        status: MeterStatus.ACTIVE,
        balance_fcfa: 3200,
        balance_liters: 160,
        total_consumed_liters: 8540,
        battery_level: 62,
        signal_strength: 78,
        is_online: true,
        installation_date: '2024-02-20T09:30:00Z',
        last_maintenance_date: null,
        pricing_per_liter: 20,
        firmware_version: '2.1.0',
        last_update: new Date().toISOString(),
        token: null,
    },
    {
        meter_id: 'METER_003',
        user_id: 'user_003',
        serial_number: 'WP-2024-003',
        location: {
            latitude: 3.8420,
            longitude: 11.4950,
            address: '789 Rue Nachtigal, Yaoundé',
        },
        status: MeterStatus.OFFLINE,
        balance_fcfa: 15000,
        balance_liters: 750,
        total_consumed_liters: 5230,
        battery_level: 15,
        signal_strength: 0,
        is_online: false,
        installation_date: '2024-03-10T11:00:00Z',
        last_maintenance_date: '2024-11-15T10:00:00Z',
        pricing_per_liter: 20,
        firmware_version: '2.0.5',
        last_update: new Date(Date.now() - 3600000 * 24).toISOString(),
        token: null,
    },
];


const simulateDelay = (ms: number = 1000) => new Promise(resolve => setTimeout(resolve, ms));

export const getAllMeters = async (filters?: MeterFilterParams, page: number = 1, page_size: number = 10): Promise<PaginatedResponse<Meter>> => {
    await simulateDelay(800);
    
    let filtered_meters = [...MOCK_METERS];
    
    if (filters) {
        if (filters.status && filters.status.length > 0) {
            filtered_meters = filtered_meters.filter(m => filters.status!.includes(m.status));
        }
        if (filters.is_online !== undefined) {
            filtered_meters = filtered_meters.filter(m => m.is_online === filters.is_online);
        }
        if (filters.search) {
            const search = filters.search.toLowerCase();
            filtered_meters = filtered_meters.filter(m =>
                m.meter_id.toLowerCase().includes(search) ||
                m.location.address.toLowerCase().includes(search)
            );
        }
    }
    
    const start = (page - 1) * page_size;
    const end = start + page_size;
    const paginated = filtered_meters.slice(start, end);
    
    return {
        data: paginated,
        pagination: {
            current_page: page,
            page_size,
            total_items: filtered_meters.length,
            total_pages: Math.ceil(filtered_meters.length / page_size),
            has_next: end < filtered_meters.length,
            has_previous: page > 1,
        },
    };
};

export const getMeterById = async (meter_id: string): Promise<Meter> => {
    await simulateDelay(600);
    const meter = MOCK_METERS.find(m => m.meter_id === meter_id);
    if (!meter) throw new Error('Meter not found');
    return meter;
};

export const controlMeter = async (command: MeterCommand): Promise<ApiResponse> => {
    await simulateDelay(1500);
    const meter = MOCK_METERS.find(m => m.meter_id === command.meter_id);
    if (!meter) throw new Error('Meter not found');
    
    return {
        success: true,
        message: `Command ${command.command} sent successfully`,
    };
};

export const getMeterStats = async (meter_id: string): Promise<MeterStats> => {
    await simulateDelay(800);
    return {
        meter_id,
        daily_consumption: 45,
        weekly_consumption: 315,
        monthly_consumption: 1350,
        daily_cost: 900,
        weekly_cost: 6300,
        monthly_cost: 27000,
        average_daily_consumption: 45,
    };
    
};

/**
 * Generates a unique access token for a meter that doesn't already have one.
 * @param meter_id - The ID of the meter
 * @returns The generated token
 */

export const generateMeterToken = async (meter_id: string): Promise<string> => {
        await simulateDelay(500); // Simule un appel API

        const meter = MOCK_METERS.find(m => m.meter_id === meter_id);
        if (!meter) throw new Error('Meter not found');

        if (meter.token) {
            return meter.token; // Retourne le token existant si déjà généré
        }

        // Génération d’un token aléatoire sécurisé (16 caractères hex)
        const token = Array.from(crypto.getRandomValues(new Uint8Array(16)))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');

        meter.token = token; // Stocke le token dans le mock
        return token;
    };

    /**
 * Adds a new meter to the mock database.
 * @param newMeter - Partial meter data from the form
 * @returns The created Meter object
 */
export const addMeter = async (newMeter: {
    serial_number: string;
    user_id?: string | null;
    location: { latitude: number; longitude: number; address: string };
    pricing_per_liter: number;
    status: MeterStatus;
}): Promise<Meter> => {
    await simulateDelay(600); // simule appel API

    // Génère un ID unique basé sur la date et un nombre aléatoire
    const meter_id = `METER_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

    const meter: Meter = {
        meter_id,
        user_id: newMeter.user_id || null,
        serial_number: newMeter.serial_number,
        location: newMeter.location,
        status: newMeter.status,
        balance_fcfa: 0,
        balance_liters: 0,
        total_consumed_liters: 0,
        battery_level: 100,
        signal_strength: 100,
        is_online: newMeter.status === MeterStatus.ACTIVE,
        installation_date: new Date().toISOString(),
        last_maintenance_date: null,
        pricing_per_liter: newMeter.pricing_per_liter,
        firmware_version: '1.0.0',
        last_update: new Date().toISOString(),
        token: null,
    };

    MOCK_METERS.push(meter);

    return meter;
};
