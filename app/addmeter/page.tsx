'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MeterStatus } from '../constants';
import { addMeter } from '../services/meterService';

export default function AddMeterPage() {
  const router = useRouter();

  const [serialNumber, setSerialNumber] = useState('');
  const [userId, setUserId] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [address, setAddress] = useState('');
  const [pricing, setPricing] = useState(20);
  const [status, setStatus] = useState<MeterStatus>(MeterStatus.ACTIVE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    if (!serialNumber || !latitude || !longitude || !address) {
      setError('Please fill all required fields');
      setIsSubmitting(false);
      return;
    }

    try {
      await addMeter({
        serial_number: serialNumber,
        user_id: userId || null,
        location: {
          latitude: parseFloat(latitude),
          longitude: parseFloat(longitude),
          address,
        },
        pricing_per_liter: pricing,
        status,
      });

      router.push('/handlemeters'); // retourne à la page de gestion des compteurs
    } catch (err: any) {
      setError(err.message || 'Failed to add meter');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Add New Meter</h1>
          <button
            onClick={() => router.push('/handlemeters')}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm flex items-center"
          >
            Back
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div>
            <label className="block text-sm font-medium text-gray-700">Serial Number *</label>
            <input
              type="text"
              value={serialNumber}
              onChange={(e) => setSerialNumber(e.target.value)}
              className="mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">User ID (optional)</label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Latitude *</label>
              <input
                type="number"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                className="mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Longitude *</label>
              <input
                type="number"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                className="mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Address *</label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Pricing per Liter</label>
            <input
              type="number"
              value={pricing}
              onChange={(e) => setPricing(parseInt(e.target.value))}
              className="mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as MeterStatus)}
              className="mt-1 block w-full border rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
            >
              <option value={MeterStatus.ACTIVE}>Active</option>
              <option value={MeterStatus.INACTIVE}>Inactive</option>
              <option value={MeterStatus.OFFLINE}>Offline</option>
            </select>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition"
            >
              {isSubmitting ? 'Adding...' : 'Add Meter'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
