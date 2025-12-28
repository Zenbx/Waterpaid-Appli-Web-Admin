'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentAdmin, logout } from '../services/authService';
import { getAllMeters, generateMeterToken } from '../services/meterService';

interface Meter {
  meter_id: string;
  name: string;
  serial_number: string;
  status: 'active' | 'inactive' | 'maintenance' | 'unassigned';
  token?: string;
  created_at: string;
}

export default function HandleMetersPage() {
  const router = useRouter();

  const [meters, setMeters] = useState<Meter[]>([]);
  const [filteredMeters, setFilteredMeters] = useState<Meter[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [adminName, setAdminName] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const current = getCurrentAdmin();
    if (!current) {
      router.push('/login');
      return;
    }
    setAdminName(current.admin.full_name);
    loadMeters();
  }, [page]);

  const loadMeters = async () => {
    setIsLoading(true);
    try {
      const result = await getAllMeters(page);
      if (Array.isArray(result.data)) {
        setMeters(result.data);
        setFilteredMeters(result.data);
        setTotalPages(result.pagination.total_pages);
      } else {
        setMeters([]);
        setFilteredMeters([]);
        setTotalPages(1);
      }
    } catch (err) {
      console.error('Error loading meters:', err);
      setMeters([]);
      setFilteredMeters([]);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (text: string) => {
    setSearch(text);
    const query = text.toLowerCase();
    setFilteredMeters(
      meters.filter(
        (m) =>
          m.name.toLowerCase().includes(query) ||
          m.serial_number.toLowerCase().includes(query) ||
          m.meter_id.toLowerCase().includes(query)
      )
    );
  };

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const toggleMeterStatus = (id: string) => {
    setMeters((prev) =>
      prev.map((m) =>
        m.meter_id === id
          ? {
              ...m,
              status:
                m.status === 'active'
                  ? 'inactive'
                  : m.status === 'inactive'
                  ? 'maintenance'
                  : 'active',
            }
          : m
      )
    );
    setFilteredMeters((prev) =>
      prev.map((m) =>
        m.meter_id === id
          ? {
              ...m,
              status:
                m.status === 'active'
                  ? 'inactive'
                  : m.status === 'inactive'
                  ? 'maintenance'
                  : 'active',
            }
          : m
      )
    );
  };

  const handleGenerateToken = async (meter: Meter) => {
    if (meter.token) {
      alert('Token already exists for this meter.');
      return;
    }
    try {
      const token = await generateMeterToken(meter.meter_id);
      setMeters((prev) =>
        prev.map((m) => (m.meter_id === meter.meter_id ? { ...m, token } : m))
      );
      setFilteredMeters((prev) =>
        prev.map((m) => (m.meter_id === meter.meter_id ? { ...m, token } : m))
      );
      alert(`Token generated: ${token}`);
    } catch (err) {
      console.error('Error generating token:', err);
      alert('Failed to generate token.');
    }
  };

  const deleteMeter = (id: string) => {
    if (!confirm('Are you sure you want to delete this meter?')) return;
    setMeters((prev) => prev.filter((m) => m.meter_id !== id));
    setFilteredMeters((prev) => prev.filter((m) => m.meter_id !== id));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading meters...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm flex items-center"
            >
              <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Meters Management</h1>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Admin: {adminName}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-error text-white rounded-lg hover:bg-error/90 transition-colors text-sm"
            >
              Logout
            </button>
            <button
              onClick={() => router.push('/addmeter')}
              className="px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-primary-blue/90 transition-colors text-sm"
            >
              Add Meter
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by ID, name, or serial..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-primary focus:outline-none"
          />
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Serial</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Token</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {filteredMeters.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No meters found.
                  </td>
                </tr>
              ) : (
                filteredMeters.map((meter) => (
                  <tr key={meter.meter_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">{meter.name}</td>
                    <td className="px-6 py-4">{meter.serial_number}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          meter.status === 'active'
                            ? 'bg-success/10 text-success'
                            : meter.status === 'inactive'
                            ? 'bg-error/10 text-error'
                            : 'bg-warning/10 text-warning'
                        }`}
                      >
                        {meter.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">{meter.token || 'N/A'}</td>
                    <td className="px-6 py-4 flex space-x-2">
                      <button
                        onClick={() => router.push(`/Meters/${meter.meter_id}`)}
                        className="text-primary hover:underline text-sm"
                      >
                        View
                      </button>
                      <button
                        onClick={() => router.push(`/editMeter/${meter.meter_id}`)}
                        className="text-warning hover:underline text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => toggleMeterStatus(meter.meter_id)}
                        className="text-sm text-success hover:underline"
                      >
                        {meter.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                      {!meter.token && (
                        <button
                          onClick={() => handleGenerateToken(meter)}
                          className="text-primary hover:underline text-sm"
                        >
                          Generate Token
                        </button>
                      )}
                      <button
                        onClick={() => deleteMeter(meter.meter_id)}
                        className="text-error hover:underline text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-end mt-4 space-x-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Prev
          </button>
          <span className="px-3 py-1">{page} / {totalPages}</span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
