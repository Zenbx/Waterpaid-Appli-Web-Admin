/**
 * Mock Customer Service
 * Manages customer/user operations
 * @author WaterPaid Team
 * @date 2025-01-02
 */

import { Customer, CustomerWithMeter, CustomerFormData, PaginatedResponse } from '../types';

const MOCK_CUSTOMERS: Customer[] = [
    {
        user_id: 'user_001',
        full_name: 'Jean Dupont',
        email: 'jean.dupont@email.com',
        phone_number: '+237690123456',
        meter_id: 'METER_001',
        address: '123 Rue de la Paix',
        city: 'Yaoundé',
        is_active: true,
        created_at: '2024-01-15T10:30:00Z',
        updated_at: '2025-01-02T08:00:00Z',
    },
    {
        user_id: 'user_002',
        full_name: 'Marie Kamga',
        email: 'marie.kamga@email.com',
        phone_number: '+237677123456',
        meter_id: 'METER_002',
        address: '456 Avenue Kennedy',
        city: 'Yaoundé',
        is_active: true,
        created_at: '2024-02-20T14:20:00Z',
        updated_at: '2025-01-01T10:00:00Z',
    },
];

const simulateDelay = (ms: number = 1000) => new Promise(resolve => setTimeout(resolve, ms));

export const getAllCustomers = async (page: number = 1, page_size: number = 10): Promise<PaginatedResponse<Customer>> => {
    await simulateDelay(800);
    
    const start = (page - 1) * page_size;
    const end = start + page_size;
    const paginated = MOCK_CUSTOMERS.slice(start, end);
    
    return {
        data: paginated,
        pagination: {
            current_page: page,
            page_size,
            total_items: MOCK_CUSTOMERS.length,
            total_pages: Math.ceil(MOCK_CUSTOMERS.length / page_size),
            has_next: end < MOCK_CUSTOMERS.length,
            has_previous: page > 1,
        },
    };
};

export const getCustomerById = async (user_id: string): Promise<Customer> => {
    await simulateDelay(600);
    const customer = MOCK_CUSTOMERS.find(c => c.user_id === user_id);
    if (!customer) throw new Error('Customer not found');
    return customer;
};

export const createCustomer = async (data: CustomerFormData): Promise<Customer> => {
    await simulateDelay(1500);
    
    const new_customer: Customer = {
        user_id: `user_${Date.now()}`,
        ...data,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
    };
    
    MOCK_CUSTOMERS.push(new_customer);
    return new_customer;
};

export const updateCustomer = async (user_id: string, data: Partial<CustomerFormData>): Promise<Customer> => {
    await simulateDelay(1200);
    
    const customer = MOCK_CUSTOMERS.find(c => c.user_id === user_id);
    if (!customer) throw new Error('Customer not found');
    
    Object.assign(customer, data, { updated_at: new Date().toISOString() });
    return customer;
};

export const deleteCustomer = async (user_id: string): Promise<void> => {
    await simulateDelay(1000);
    const index = MOCK_CUSTOMERS.findIndex(c => c.user_id === user_id);
    if (index === -1) throw new Error('Customer not found');
    MOCK_CUSTOMERS.splice(index, 1);
};