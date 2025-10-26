'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

export default function AdminLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: 'admin@lekx.com',
    password: 'admin123',
  });
  const [loading, setLoading] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(false);

  const checkAdminUser = async () => {
    setCheckingAdmin(true);
    try {
      const response = await fetch('/api/auth/check-admin');
      const data = await response.json();
      
      if (response.ok && data.success) {
        toast.success(`Admin user exists: ${data.email} (${data.role})`);
      } else {
        if (data.error?.includes('Database connection')) {
          toast.error('Database connection failed. Please check your environment setup.');
        } else {
          toast.error(data.error || 'Admin user check failed');
        }
      }
    } catch (error) {
      console.error('Error checking admin:', error);
      toast.error('Network error. Please check if the server is running properly.');
    } finally {
      setCheckingAdmin(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let responseData: any = null;

    try {
      // Validate input
      if (!formData.email || !formData.password) {
        toast.error('Please enter both email and password');
        setLoading(false);
        return;
      }

      console.log('Attempting login with:', formData.email); // Debug log
      
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      console.log('Login response status:', response.status); // Debug log

      responseData = await response.json();
      console.log('Login response data:', responseData); // Debug log

      if (!response.ok) {
        throw new Error(responseData.error || 'Login failed. Please check your credentials.');
      }

      if (!responseData.token || !responseData.user) {
        throw new Error('Invalid response from server');
      }

      // Store token
      localStorage.setItem('adminToken', responseData.token);
      localStorage.setItem('adminUser', JSON.stringify(responseData.user));

      toast.success('Login successful! Redirecting...');
      
      // Small delay to show success message
      setTimeout(() => {
        router.push('/admin/dashboard');
      }, 1000);
    } catch (error: any) {
      console.error('Login error:', error);
      
      // More specific error messages
      let errorMessage = 'Login failed';
      
      if (responseData && responseData.error) {
        if (responseData.error.includes('Database connection')) {
          errorMessage = 'Database connection failed. Please check if the database is properly configured.';
        } else if (responseData.error.includes('Invalid credentials')) {
          errorMessage = 'Invalid email or password. Please check your credentials.';
        } else if (responseData.error.includes('Access denied')) {
          errorMessage = 'Admin access required. Please contact system administrator.';
        } else {
          errorMessage = responseData.error;
        }
      } else if (error.message.includes('Invalid credentials')) {
        errorMessage = 'Invalid email or password. Please check your credentials.';
      } else if (error.message.includes('network')) {
        errorMessage = 'Network error. Please check your connection.';
      } else if (error.message.includes('Database')) {
        errorMessage = 'Database connection failed. Please check your environment setup.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lekx-dark via-gray-800 to-lekx-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">⚙️</div>
          <h1 className="text-3xl font-bold text-lekx-dark mb-2">LEKX Admin</h1>
          <p className="text-lekx-dark/70 text-lg">Sign in to access admin panel</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-lekx-dark mb-3">
              📧 Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-lekx-gold focus:border-lekx-gold transition-all duration-200 text-base"
              placeholder="admin@lekx.com"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-lekx-dark mb-3">
              🔒 Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-lekx-gold focus:border-lekx-gold transition-all duration-200 text-base"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-lekx-gold text-white py-4 rounded-xl font-bold text-lg hover:bg-lekx-orange transition-all duration-200 shadow-lg hover:shadow-xl disabled:bg-gray-300 disabled:cursor-not-allowed min-h-[56px] flex items-center justify-center"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Signing in...
              </>
            ) : (
              <>
                🔐 Sign In
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <a 
            href="/" 
            className="inline-flex items-center text-lekx-gold hover:text-lekx-orange transition-colors font-medium"
          >
            ← Back to Home
          </a>
        </div>

        <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
          <h3 className="font-bold text-lekx-dark mb-3 text-center">Demo Credentials</h3>
          <div className="text-sm text-lekx-dark/70 text-center space-y-2 mb-4">
            <div className="flex justify-between">
              <span className="font-semibold">Email:</span>
              <span className="font-mono">admin@lekx.com</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Password:</span>
              <span className="font-mono">admin123</span>
            </div>
          </div>
          <button
            onClick={checkAdminUser}
            disabled={checkingAdmin}
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed mb-3"
          >
            {checkingAdmin ? 'Checking...' : 'Check Admin User Status'}
          </button>
          <div className="text-xs text-lekx-dark/60 text-center">
            <p className="mb-1">⚠️ If you get a database error:</p>
            <p>1. Create a <code className="bg-gray-200 px-1 rounded">.env</code> file</p>
            <p>2. Run <code className="bg-gray-200 px-1 rounded">npm run db:push</code></p>
            <p>3. Run <code className="bg-gray-200 px-1 rounded">npm run db:seed</code></p>
          </div>
        </div>
      </div>
    </div>
  );
}

