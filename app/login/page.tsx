'use client';

/**
 * Login Page
 * 
 * Admin authentication page with phone number/password login.
 * Features:
 * - Phone number validation and formatting
 * - Form validation
 * - Error handling
 * - Show/hide password toggle
 * - Redirect after successful login
 * 
 * @author WaterPaid Team - Thomas Djotio Ndié
 * @date 2025-01-02
 * @updated 2025-12-23 - Modified to use phone number authentication
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
    login,
    InvalidCredentialsError,
    InactiveAccountError,
    InvalidPhoneNumberError,
    NetworkError
} from '../services/authService';

export default function LoginPage() {
    const router = useRouter();
    
    // Form state
    const [phone_number, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [is_loading, setIsLoading] = useState(false);
    const [show_password, setShowPassword] = useState(false);

    /**
     * Format phone number as user types
     */
    const formatPhoneNumber = (value: string): string => {
        // Remove all non-digit characters except +
        let cleaned = value.replace(/[^\d+]/g, '');
        
        // Ensure it starts with +237
        if (!cleaned.startsWith('+')) {
            cleaned = '+237' + cleaned;
        } else if (!cleaned.startsWith('+237')) {
            cleaned = '+237' + cleaned.slice(1);
        }
        
        // Limit to +237 + 9 digits
        return cleaned.slice(0,13);
    };

    /**
     * Handle phone number input with auto-formatting
     */
    const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatPhoneNumber(e.target.value);
        setPhoneNumber(formatted);
        
        // Clear error when user types
        if (error) {
            setError('');
        }
    };

    /**
     * Handle login form submission
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        // Validation
        if (!phone_number || !password) {
            setError('Veuillez entrer votre numéro de téléphone et votre mot de passe');
            return;
        }
        
        // Validate phone number format
        if (!phone_number.startsWith('+237')) {
            setError('Format de numéro invalide. Utilisez +237XXXXXXXXX');
            return;
        }
        
        setIsLoading(true);
        
        try {
            const response = await login({ 
                phone_number, 
                password 
            });
            
            // Redirect to dashboard on success
            router.push('/dashboard');
        } catch (err: any) {
            // Handle specific error types
            if (err instanceof InvalidPhoneNumberError) {
                setError('Format de numéro de téléphone invalide. Utilisez le format: +237XXXXXXXXX');
            } else if (err instanceof InvalidCredentialsError) {
                setError('Numéro de téléphone ou mot de passe incorrect');
            } else if (err instanceof InactiveAccountError) {
                setError('Votre compte est inactif. Contactez le support: +237 675 518 880');
            } else if (err instanceof NetworkError) {
                setError('Erreur de connexion. Vérifiez votre connexion internet.');
            } else {
                setError(err.message || 'Échec de la connexion. Veuillez réessayer.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                {/* Header */}
                <div className="text-center">
                    <div className="flex justify-center">
                        <svg
                            className="h-16 w-16 text-primary"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                            />
                        </svg>
                    </div>
                    <h2 className="mt-6 text-3xl font-bold text-gray-900">
                        WaterPaid Admin
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Prepaid Water Meter Management System
                    </p>
                </div>

                {/* Login Form */}
                <form className="mt-8 space-y-6 bg-white p-8 rounded-lg shadow" onSubmit={handleSubmit}>
                    {/* Error Message */}
                    {error && (
                        <div className="bg-error/10 border border-error/20 text-error px-4 py-3 rounded-lg">
                            <p className="text-sm">{error}</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Phone Number Input */}
                        <div>
                            <label htmlFor="phone_number" className="block text-sm font-medium text-gray-700 mb-1">
                                Numéro de Téléphone
                            </label>
                            <div className="relative">
                                <input
                                    id="phone_number"
                                    name="phone_number"
                                    type="tel"
                                    autoComplete="tel"
                                    required
                                    value={phone_number}
                                    onChange={handlePhoneNumberChange}
                                    className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="+237698958775"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                            </div>
                            <p className="mt-1 text-xs text-gray-500">
                                Format: +237 suivi de 9 chiffres
                            </p>
                        </div>

                        {/* Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Mot de Passe
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={show_password ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        if (error) setError('');
                                    }}
                                    className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!show_password)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                                >
                                    {show_password ? (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                        </svg>
                                    ) : (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            disabled={is_loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-primary hover: bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {is_loading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Connexion en cours...
                                </>
                            ) : (
                                'Se connecter'
                            )}
                        </button>
                    </div>

                   
                </form>

                {/* Footer */}
                <p className="mt-4 text-center text-xs text-gray-500">
                    © 2025 WaterPaid. Tous droits réservés.
                </p>
                <p className="text-center text-xs text-gray-400">
                    Support: +237 675 518 880 | support@waterpaid.cm
                </p>
            </div>
        </div>
    );
}