'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

interface Trip {
  id: string;
  route: string;
  departure: string;
  destination: string;
  date: string;
  time: string;
  availableSeats: number;
  totalSeats: number;
  price: number;
  status: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [formData, setFormData] = useState({
    route: '',
    departure: '',
    destination: '',
    date: '',
    time: '',
    totalSeats: 50,
    price: 0,
  });

  useEffect(() => {
    checkAuth();
    fetchTrips();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
    }
  };

  const fetchTrips = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch('/api/trips', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setTrips(data.trips || []);
    } catch (error) {
      console.error('Error fetching trips:', error);
      toast.error('Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    router.push('/admin/login');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');

    try {
      if (editingTrip) {
        // Update trip
        const response = await fetch('/api/trips', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            id: editingTrip.id,
            ...formData,
            date: new Date(formData.date).toISOString(),
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to update trip');
        }

        toast.success('Trip updated successfully');
      } else {
        // Create trip
        const response = await fetch('/api/trips', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            date: new Date(formData.date).toISOString(),
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to create trip');
        }

        toast.success('Trip created successfully');
      }

      setShowModal(false);
      setEditingTrip(null);
      setFormData({
        route: '',
        departure: '',
        destination: '',
        date: '',
        time: '',
        totalSeats: 50,
        price: 0,
      });
      fetchTrips();
    } catch (error: any) {
      console.error('Error saving trip:', error);
      toast.error(error.message || 'Failed to save trip');
    }
  };

  const handleEdit = (trip: Trip) => {
    setEditingTrip(trip);
    setFormData({
      route: trip.route,
      departure: trip.departure,
      destination: trip.destination,
      date: new Date(trip.date).toISOString().split('T')[0],
      time: trip.time,
      totalSeats: trip.totalSeats,
      price: trip.price,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this trip?')) return;

    const token = localStorage.getItem('adminToken');

    try {
      const response = await fetch(`/api/trips/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete trip');
      }

      toast.success('Trip deleted successfully');
      fetchTrips();
    } catch (error: any) {
      console.error('Error deleting trip:', error);
      toast.error(error.message || 'Failed to delete trip');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US').format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-lekx-light flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-lekx-gold"></div>
          <p className="mt-4 text-lekx-dark/70">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-lekx-light">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-lekx-dark">LEKX Admin Dashboard</h1>
              <p className="text-sm text-lekx-dark/70">Manage trips and bookings</p>
            </div>
            <div className="flex gap-4">
              <a
                href="/"
                className="px-4 py-2 text-lekx-dark hover:text-lekx-gold transition-colors"
              >
                View Site
              </a>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-lekx-gold text-white rounded-lg hover:bg-lekx-orange transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Actions */}
        <div className="mb-6">
          <button
            onClick={() => {
              setEditingTrip(null);
              setFormData({
                route: '',
                departure: '',
                destination: '',
                date: '',
                time: '',
                totalSeats: 50,
                price: 0,
              });
              setShowModal(true);
            }}
            className="bg-lekx-gold text-white px-6 py-3 rounded-lg font-semibold hover:bg-lekx-orange transition-colors"
          >
            + Add New Trip
          </button>
        </div>

        {/* Trips List */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-lekx-dark text-white">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Route
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Seats
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {trips.map((trip) => (
                <tr key={trip.id} className="hover:bg-lekx-light">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-lekx-dark">{trip.route}</div>
                    <div className="text-sm text-lekx-dark/70">
                      {trip.departure} → {trip.destination}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-lekx-dark">{formatDate(trip.date)}</div>
                    <div className="text-sm text-lekx-dark/70">{trip.time}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-lekx-dark">
                      {trip.availableSeats} / {trip.totalSeats}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-lekx-gold">
                      {formatPrice(trip.price)} CDF
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      trip.status === 'ACTIVE'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {trip.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleEdit(trip)}
                      className="text-lekx-gold hover:text-lekx-orange mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(trip.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-lekx-dark mb-4">
              {editingTrip ? 'Edit Trip' : 'Add New Trip'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-lekx-dark mb-2">
                  Route
                </label>
                <input
                  type="text"
                  required
                  value={formData.route}
                  onChange={(e) => setFormData({ ...formData, route: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                  placeholder="Uvira ↔ Bukavu"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Departure
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.departure}
                    onChange={(e) => setFormData({ ...formData, departure: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                    placeholder="Uvira"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Destination
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                    placeholder="Bukavu"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Total Seats
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.totalSeats}
                    onChange={(e) => setFormData({ ...formData, totalSeats: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Price (CDF)
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-lekx-dark hover:bg-lekx-light transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-lekx-gold text-white rounded-lg hover:bg-lekx-orange transition-colors"
                >
                  {editingTrip ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

