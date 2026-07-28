import { Suspense } from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/app/dashboard/layout';

const HomePage = () => {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading dashboard...</div>}>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Port Information Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 border border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Service Running on Port 3001</h3>
                <p className="text-blue-100 text-sm">Access your management console at http://localhost:3001</p>
              </div>
              <div className="text-3xl">🚀</div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-xl font-semibold mb-4">Welcome to Vast Panel</h3>
              <p className="text-gray-300">
                Your centralized management console for SSH services, port proxy, and service monitoring.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* SSH Management Card */}
              <Link href="/ssh" className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform">⌨️</div>
                  <span className="px-2 py-1 bg-blue-900/50 text-blue-400 text-xs rounded-full">Active</span>
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">SSH Management</h4>
                <p className="text-gray-400 text-sm mb-4">Start, stop, and monitor sshx service instances</p>
                <div className="text-blue-400 text-sm font-medium group-hover:text-blue-300">
                  View SSH Management →
                </div>
              </Link>

              {/* Port Proxy Card */}
              <Link href="/proxy" className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-green-500 hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform">🔗</div>
                  <span className="px-2 py-1 bg-green-900/50 text-green-400 text-xs rounded-full">Active</span>
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Port Proxy</h4>
                <p className="text-gray-400 text-sm mb-4">Configure reverse proxies for internal services</p>
                <div className="text-green-400 text-sm font-medium group-hover:text-green-300">
                  Configure Proxy →
                </div>
              </Link>

              {/* Services Card */}
              <Link href="/services" className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-purple-500 hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform">📋</div>
                  <span className="px-2 py-1 bg-purple-900/50 text-purple-400 text-xs rounded-full">Active</span>
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Services</h4>
                <p className="text-gray-400 text-sm mb-4">Quick access to all proxied services</p>
                <div className="text-purple-400 text-sm font-medium group-hover:text-purple-300">
                  View Services →
                </div>
              </Link>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h4 className="text-lg font-semibold mb-4">Quick Actions</h4>
              <div className="flex flex-wrap gap-3">
                <Link href="/ssh" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md transition text-sm font-medium">
                  Manage SSH
                </Link>
                <Link href="/proxy" className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md transition text-sm font-medium">
                  Configure Proxy
                </Link>
                <Link href="/services" className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-md transition text-sm font-medium">
                  View Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </Suspense>
  );
};

export default HomePage;
