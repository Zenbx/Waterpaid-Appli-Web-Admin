'use client';

/**
 * Dashboard Page - Adapté pour utiliser les vraies données du backend
 * @author WaterPaid Team
 * @date 2025-12-24
 */

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentAdmin, logout } from '../services/authService';
import { getDashboardStats } from '../services/dashboardService';
import { DashboardStats } from '../types';

export default function DashboardPage() {
    const router = useRouter();
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [is_loading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>('');

    useEffect(() => {
        // Vérifier l'authentification
        const current = getCurrentAdmin();
        if (!current) {
            router.push('/login');
            return;
        }

        // Charger les données du dashboard
        loadDashboardData(current.admin.user_id);
    }, [router]);

    const loadDashboardData = async (user_id: string) => {
        try {
            setIsLoading(true);
            setError('');
            
            console.log('📊 Loading dashboard for user:', user_id);
            const stats_data = await getDashboardStats(user_id);
            
            setStats(stats_data);
            console.log('✅ Dashboard loaded successfully');
            
        } catch (error: any) {
            console.error('❌ Error loading dashboard:', error);
            setError(error.message || 'Erreur lors du chargement du dashboard');
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
            router.push('/login');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const goToUsers = () => {
        router.push('/handleusers');
    };

    const goToMeters = () => {
        router.push('/handlemeters');
    };

    // Loading state
    if (is_loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-gray-600">Chargement du dashboard...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="max-w-md w-full bg-white p-8 rounded-lg shadow text-center">
                    <svg className="h-12 w-12 text-error mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Erreur</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark"
                    >
                        Réessayer
                    </button>
                </div>
            </div>
        );
    }

    // No data state
    if (!stats) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="text-center">
                    <p className="text-gray-600">Aucune donnée disponible</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center">
                        <svg className="h-8 w-8 text-primary mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                        </svg>
                        <h1 className="text-2xl font-bold text-gray-900">WaterPaid Admin</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                            Bienvenue, {stats.user_info.user_pseudo}
                        </span>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-error text-white rounded-lg hover:bg-error/90 transition-colors text-sm"
                        >
                            Déconnexion
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* User Info Card */}
                <div className="bg-white rounded-lg shadow p-6 mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations du compte</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <p className="text-sm text-gray-600">Téléphone</p>
                            <p className="font-medium">{stats.user_info.user_phone}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Email</p>
                            <p className="font-medium">{stats.user_info.user_email || 'Non renseigné'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Membre depuis</p>
                            <p className="font-medium">
                                {new Date(stats.user_info.created_at).toLocaleDateString('fr-FR')}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Compteurs actifs */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Compteurs actifs</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.active_meters}</p>
                            </div>
                            <div className="bg-primary/10 p-3 rounded-lg">
                                <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Total recharges */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total recharges</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total_refills}</p>
                            </div>
                            <div className="bg-success/10 p-3 rounded-lg">
                                <svg className="h-8 w-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Total dépensé */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total dépensé</p>
                                <p className="text-3xl font-bold text-gray-900 mt-2">
                                    {stats.total_spent.toLocaleString()} <span className="text-lg">FCFA</span>
                                </p>
                            </div>
                            <div className="bg-blue-100 p-3 rounded-lg">
                                <svg className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recharges récentes */}
                <div className="bg-white rounded-lg shadow mb-8">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Recharges récentes</h2>
                    </div>
                    <div className="divide-y divide-gray-200">
                        {stats.recent_refills.length > 0 ? (
                            stats.recent_refills.map(refill => (
                                <div key={refill.refill_id} className="px-6 py-4 hover:bg-gray-50">
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900">
                                                Compteur: {refill.meter_id}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {new Date(refill.created_at).toLocaleString('fr-FR')}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-medium text-gray-900">
                                                {refill.price.toLocaleString()} FCFA
                                            </p>
                                            <p className="text-xs text-gray-500">{refill.volume}L</p>
                                        </div>
                                        <div className="ml-4">
                                            <span className={`px-2 py-1 text-xs rounded-full ${
                                                refill.refill_state === 'success' 
                                                    ? 'bg-success/10 text-success' 
                                                    : refill.refill_state === 'pending'
                                                    ? 'bg-warning/10 text-warning'
                                                    : 'bg-error/10 text-error'
                                            }`}>
                                                {refill.refill_state}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="px-6 py-8 text-center text-gray-500">
                                <p>Aucune recharge récente</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <button onClick={goToUsers} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow text-left">
                        <div className="flex items-center">
                            <div className="bg-primary/10 p-3 rounded-lg">
                                <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="font-semibold text-gray-900">Gérer les utilisateurs</h3>
                                <p className="text-sm text-gray-500">Voir et modifier les clients</p>
                            </div>
                        </div>
                    </button>

                    <button onClick={goToMeters} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow text-left">
                        <div className="flex items-center">
                            <div className="bg-success/10 p-3 rounded-lg">
                                <svg className="h-6 w-6 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="font-semibold text-gray-900">Gérer les compteurs</h3>
                                <p className="text-sm text-gray-500">Surveiller et contrôler</p>
                            </div>
                        </div>
                    </button>

                    <button className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow text-left">
                        <div className="flex items-center">
                            <div className="bg-warning/10 p-3 rounded-lg">
                                <svg className="h-6 w-6 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <div className="ml-4">
                                <h3 className="font-semibold text-gray-900">Voir les rapports</h3>
                                <p className="text-sm text-gray-500">Analyses et statistiques</p>
                            </div>
                        </div>
                    </button>
                </div>
            </main>
        </div>
    );
}