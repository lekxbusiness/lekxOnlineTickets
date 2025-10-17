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
  firstClassPrice: number;
  secondClassPrice: number;
  thirdClassPrice: number;
  availableSeatsFirst: number;
  availableSeatsSecond: number;
  availableSeatsThird: number;
  totalSeatsFirst: number;
  totalSeatsSecond: number;
  totalSeatsThird: number;
  bookings?: Booking[];
}

interface Booking {
  id: string;
  tripId: string;
  customerName: string;
  customerEmail: string;
  seats: number;
  travelClass?: string;
  pricePerSeat?: number;
  totalAmount: number;
  status: string;
  createdAt: string;
}

interface TripDetails {
  trip: Trip;
  bookings: Booking[];
}

export default function AdminDashboard() {
  const router = useRouter();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedTripDetails, setSelectedTripDetails] = useState<TripDetails | null>(null);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [formData, setFormData] = useState({
    route: '',
    departure: '',
    destination: '',
    date: '',
    time: '',
    totalSeats: 50,
    price: 0,
    firstClassPrice: 35.00,
    secondClassPrice: 30.00,
    thirdClassPrice: 20.00,
    totalSeatsFirst: 120,
    totalSeatsSecond: 120,
    totalSeatsThird: 120,
  });

  useEffect(() => {
    checkAuth();
    fetchData();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
    }
  };

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const [tripsRes, bookingsRes] = await Promise.all([
        fetch('/api/trips', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/bookings', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const tripsData = await tripsRes.json();
      const bookingsData = await bookingsRes.json();

      setTrips(tripsData.trips || []);
      setBookings(bookingsData.bookings || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load dashboard data');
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

        if (!response.ok) throw new Error('Failed to update trip');
        toast.success('Trip updated successfully');
      } else {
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

        if (!response.ok) throw new Error('Failed to create trip');
        toast.success('Trip created successfully');
      }

      setShowModal(false);
      resetForm();
      fetchData();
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
      firstClassPrice: trip.firstClassPrice,
      secondClassPrice: trip.secondClassPrice,
      thirdClassPrice: trip.thirdClassPrice,
      totalSeatsFirst: trip.totalSeatsFirst,
      totalSeatsSecond: trip.totalSeatsSecond,
      totalSeatsThird: trip.totalSeatsThird,
    });
    setShowModal(true);
  };

  const handleViewDetails = async (trip: Trip) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await fetch(`/api/bookings?tripId=${trip.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setSelectedTripDetails({ trip, bookings: data.bookings || [] });
      setShowDetailsModal(true);
    } catch (error) {
      console.error('Error fetching trip details:', error);
      toast.error('Failed to load trip details');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this trip?')) return;

    const token = localStorage.getItem('adminToken');

    try {
      const response = await fetch(`/api/trips/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error('Failed to delete trip');

      toast.success('Trip deleted successfully');
      fetchData();
    } catch (error: any) {
      console.error('Error deleting trip:', error);
      toast.error(error.message || 'Failed to delete trip');
    }
  };

  const exportToCSV = (tripDetails: TripDetails) => {
    const csvData = [
      ['Trip Details'],
      ['Route', tripDetails.trip.route],
      ['Date', formatDate(tripDetails.trip.date)],
      ['Time', tripDetails.trip.time],
      [''],
      ['Passenger List'],
      ['Name', 'Email', 'Class', 'Seats', 'Total Amount', 'Status', 'Booking Date'],
      ...tripDetails.bookings.map(b => [
        b.customerName,
        b.customerEmail,
        b.travelClass || 'THIRD',
        b.seats,
        formatPrice(b.totalAmount),
        b.status,
        formatDate(b.createdAt),
      ]),
      [''],
      ['Revenue Summary'],
      ['Class', 'Seats Booked', 'Total Revenue'],
      ['1st Class', 
        tripDetails.bookings.filter(b => b.travelClass === 'FIRST').reduce((sum, b) => sum + b.seats, 0),
        formatPrice(tripDetails.bookings.filter(b => b.travelClass === 'FIRST').reduce((sum, b) => sum + b.totalAmount, 0))
      ],
      ['2nd Class',
        tripDetails.bookings.filter(b => b.travelClass === 'SECOND').reduce((sum, b) => sum + b.seats, 0),
        formatPrice(tripDetails.bookings.filter(b => b.travelClass === 'SECOND').reduce((sum, b) => sum + b.totalAmount, 0))
      ],
      ['3rd Class',
        tripDetails.bookings.filter(b => b.travelClass === 'THIRD').reduce((sum, b) => sum + b.seats, 0),
        formatPrice(tripDetails.bookings.filter(b => b.travelClass === 'THIRD').reduce((sum, b) => sum + b.totalAmount, 0))
      ],
      ['Total',
        tripDetails.bookings.reduce((sum, b) => sum + b.seats, 0),
        formatPrice(tripDetails.bookings.reduce((sum, b) => sum + b.totalAmount, 0))
      ],
    ];

    const csvContent = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trip-${tripDetails.trip.route.replace(/\s+/g, '-')}-${formatDate(tripDetails.trip.date)}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const resetForm = () => {
    setEditingTrip(null);
    setFormData({
      route: '',
      departure: '',
      destination: '',
      date: '',
      time: '',
      totalSeats: 50,
      price: 0,
      firstClassPrice: 35.00,
      secondClassPrice: 30.00,
      thirdClassPrice: 20.00,
      totalSeatsFirst: 120,
      totalSeatsSecond: 120,
      totalSeatsThird: 120,
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  // Calculate stats
  const totalTrips = trips.length;
  const totalRevenue = bookings
    .filter(b => b.status === 'PAID')
    .reduce((sum, b) => sum + b.totalAmount, 0);
  const totalTicketsSold = bookings
    .filter(b => b.status === 'PAID')
    .reduce((sum, b) => sum + b.seats, 0);

  const getTripStats = (trip: Trip) => {
    const tripBookings = bookings.filter(b => b.tripId === trip.id && b.status === 'PAID');
    const firstClassBookings = tripBookings.filter(b => b.travelClass === 'FIRST');
    const secondClassBookings = tripBookings.filter(b => b.travelClass === 'SECOND');
    const thirdClassBookings = tripBookings.filter(b => b.travelClass === 'THIRD');

    return {
      firstClass: {
        booked: firstClassBookings.reduce((sum, b) => sum + b.seats, 0),
        revenue: firstClassBookings.reduce((sum, b) => sum + b.totalAmount, 0),
      },
      secondClass: {
        booked: secondClassBookings.reduce((sum, b) => sum + b.seats, 0),
        revenue: secondClassBookings.reduce((sum, b) => sum + b.totalAmount, 0),
      },
      thirdClass: {
        booked: thirdClassBookings.reduce((sum, b) => sum + b.seats, 0),
        revenue: thirdClassBookings.reduce((sum, b) => sum + b.totalAmount, 0),
      },
      total: {
        passengers: tripBookings.reduce((sum, b) => sum + b.seats, 0),
        revenue: tripBookings.reduce((sum, b) => sum + b.totalAmount, 0),
      },
    };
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
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-lekx-gold/10 p-3 rounded-lg">
                <svg className="h-6 w-6 text-lekx-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-lekx-dark/70">Total Trips</p>
                <p className="text-2xl font-bold text-lekx-dark">{totalTrips}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 p-3 rounded-lg">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-lekx-dark/70">Total Revenue</p>
                <p className="text-2xl font-bold text-lekx-dark">{formatPrice(totalRevenue)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 p-3 rounded-lg">
                <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-lekx-dark/70">Tickets Sold</p>
                <p className="text-2xl font-bold text-lekx-dark">{totalTicketsSold}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mb-6">
          <button
            onClick={() => {
              resetForm();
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
                  Seats Available
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Bookings
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                  Revenue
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
              {trips.map((trip) => {
                const stats = getTripStats(trip);
                return (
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
                    <td className="px-6 py-4">
                      <div className="text-xs space-y-1">
                        <div className="flex justify-between">
                          <span className="text-lekx-dark/70">1st:</span>
                          <span className="font-medium">{trip.availableSeatsFirst} / {trip.totalSeatsFirst}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-lekx-dark/70">2nd:</span>
                          <span className="font-medium">{trip.availableSeatsSecond} / {trip.totalSeatsSecond}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-lekx-dark/70">3rd:</span>
                          <span className="font-medium">{trip.availableSeatsThird} / {trip.totalSeatsThird}</span>
                        </div>
                      </div>
                    </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-lekx-dark">
                        <div className="font-medium">{stats.total.passengers} passengers</div>
                        <div className="text-xs text-lekx-dark/70">
                          1st: {stats.firstClass.booked} | 2nd: {stats.secondClass.booked} | 3rd: {stats.thirdClass.booked}
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-lekx-gold">
                        {formatPrice(stats.total.revenue)}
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
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button
                        onClick={() => handleViewDetails(trip)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Details
                      </button>
                    <button
                      onClick={() => handleEdit(trip)}
                        className="text-lekx-gold hover:text-lekx-orange"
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
                );
              })}
            </tbody>
          </table>
        </div>
      </main>

      {/* Add/Edit Trip Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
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

              {/* Class Pricing */}
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-lekx-dark mb-3">Class Pricing (USD)</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-lekx-dark mb-2">
                      1st Class
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={formData.firstClassPrice}
                      onChange={(e) => setFormData({ ...formData, firstClassPrice: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-lekx-dark mb-2">
                      2nd Class
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={formData.secondClassPrice}
                      onChange={(e) => setFormData({ ...formData, secondClassPrice: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-lekx-dark mb-2">
                      3rd Class
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="0.01"
                      value={formData.thirdClassPrice}
                      onChange={(e) => setFormData({ ...formData, thirdClassPrice: parseFloat(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Seat Counts */}
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-lekx-dark mb-3">Seats per Class</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-lekx-dark mb-2">
                      1st Class Seats
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={formData.totalSeatsFirst}
                      onChange={(e) => setFormData({ ...formData, totalSeatsFirst: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                    />
                  </div>
                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                      2nd Class Seats
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                      value={formData.totalSeatsSecond}
                      onChange={(e) => setFormData({ ...formData, totalSeatsSecond: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                      3rd Class Seats
                  </label>
                  <input
                    type="number"
                    required
                      min="1"
                      value={formData.totalSeatsThird}
                      onChange={(e) => setFormData({ ...formData, totalSeatsThird: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                  />
                  </div>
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

      {/* Trip Details Modal */}
      {showDetailsModal && selectedTripDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-lekx-dark">Trip Details</h2>
                <p className="text-lekx-dark/70">
                  {selectedTripDetails.trip.route} - {formatDate(selectedTripDetails.trip.date)} {selectedTripDetails.trip.time}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => exportToCSV(selectedTripDetails)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                >
                  Export CSV
                </button>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Revenue Summary */}
            <div className="bg-lekx-light rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold text-lekx-dark mb-3">Revenue Summary</h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-sm text-lekx-dark/70">1st Class</p>
                  <p className="text-lg font-bold text-lekx-gold">
                    {formatPrice(selectedTripDetails.bookings.filter(b => b.travelClass === 'FIRST').reduce((sum, b) => sum + b.totalAmount, 0))}
                  </p>
                  <p className="text-xs text-lekx-dark/60">
                    {selectedTripDetails.bookings.filter(b => b.travelClass === 'FIRST').reduce((sum, b) => sum + b.seats, 0)} seats
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-lekx-dark/70">2nd Class</p>
                  <p className="text-lg font-bold text-lekx-gold">
                    {formatPrice(selectedTripDetails.bookings.filter(b => b.travelClass === 'SECOND').reduce((sum, b) => sum + b.totalAmount, 0))}
                  </p>
                  <p className="text-xs text-lekx-dark/60">
                    {selectedTripDetails.bookings.filter(b => b.travelClass === 'SECOND').reduce((sum, b) => sum + b.seats, 0)} seats
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-lekx-dark/70">3rd Class</p>
                  <p className="text-lg font-bold text-lekx-gold">
                    {formatPrice(selectedTripDetails.bookings.filter(b => b.travelClass === 'THIRD').reduce((sum, b) => sum + b.totalAmount, 0))}
                  </p>
                  <p className="text-xs text-lekx-dark/60">
                    {selectedTripDetails.bookings.filter(b => b.travelClass === 'THIRD').reduce((sum, b) => sum + b.seats, 0)} seats
                  </p>
                </div>
                <div className="text-center border-l-2 pl-4">
                  <p className="text-sm text-lekx-dark/70">Total</p>
                  <p className="text-2xl font-bold text-lekx-gold">
                    {formatPrice(selectedTripDetails.bookings.reduce((sum, b) => sum + b.totalAmount, 0))}
                  </p>
                  <p className="text-xs text-lekx-dark/60">
                    {selectedTripDetails.bookings.reduce((sum, b) => sum + b.seats, 0)} passengers
                  </p>
                </div>
              </div>
            </div>

            {/* Passenger List */}
            <div>
              <h3 className="text-lg font-semibold text-lekx-dark mb-3">Passenger List</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-lekx-dark text-white">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium uppercase">Name</th>
                      <th className="px-4 py-2 text-left text-xs font-medium uppercase">Email</th>
                      <th className="px-4 py-2 text-left text-xs font-medium uppercase">Class</th>
                      <th className="px-4 py-2 text-left text-xs font-medium uppercase">Seats</th>
                      <th className="px-4 py-2 text-left text-xs font-medium uppercase">Amount</th>
                      <th className="px-4 py-2 text-left text-xs font-medium uppercase">Status</th>
                      <th className="px-4 py-2 text-left text-xs font-medium uppercase">Booked</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {selectedTripDetails.bookings.map((booking) => (
                      <tr key={booking.id} className="hover:bg-lekx-light">
                        <td className="px-4 py-2 text-sm text-lekx-dark">{booking.customerName}</td>
                        <td className="px-4 py-2 text-sm text-lekx-dark/70">{booking.customerEmail}</td>
                        <td className="px-4 py-2 text-sm">
                          <span className="px-2 py-1 bg-lekx-gold/10 text-lekx-gold rounded text-xs font-medium capitalize">
                            {booking.travelClass?.toLowerCase() || 'Third'}
                          </span>
                        </td>
                        <td className="px-4 py-2 text-sm text-lekx-dark">{booking.seats}</td>
                        <td className="px-4 py-2 text-sm font-medium text-lekx-gold">
                          {formatPrice(booking.totalAmount)}
                        </td>
                        <td className="px-4 py-2 text-sm">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            booking.status === 'PAID'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-4 py-2 text-sm text-lekx-dark/70">{formatDate(booking.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {selectedTripDetails.bookings.length === 0 && (
                  <div className="text-center py-8 text-lekx-dark/70">
                    No bookings yet for this trip
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
