import { useState } from 'react';

const ServicesPage = () => {
  const [services] = useState([
    { name: 'QwenPaw Console', port: 8088, url: 'https://qwenpaw-vastpanel.cfargotunnel.com', icon: '💻', status: 'online' },
    { name: 'SSH Service', port: 2222, url: 'ssh://ssh-host:2222', icon: '🔌', status: 'online' },
    { name: 'API Gateway', port: 3000, url: 'http://localhost:3001', icon: '⚙️', status: 'online' },
    { name: 'Database Proxy', port: 5432, url: 'pending', icon: '🗄️', status: 'configuring' },
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Services</h2>
        <p className="text-gray-400 mt-1">Access your internal services via unified menu</p>
      </div>

        {/* Status Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-xs mb-1">Online</p>
            <p className="text-2xl font-bold text-green-400">3</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-xs mb-1">Configuring</p>
            <p className="text-2xl font-bold text-yellow-400">1</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-xs mb-1">Total Services</p>
            <p className="text-2xl font-bold text-white">4</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-gray-400 text-xs mb-1">Console Port</p>
            <p className="text-2xl font-bold text-blue-400">3001</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.name} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition group">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  service.status === 'online' 
                    ? 'bg-green-900/50 text-green-400' 
                    : service.status === 'configuring' 
                      ? 'bg-yellow-900/50 text-yellow-400' 
                      : 'bg-red-900/50 text-red-400'
                }`}>
                  {service.status}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">{service.name}</h3>
              <p className="text-gray-400 text-sm mb-4">Port: {service.port}</p>
              
              <div className="space-y-2">
                <a
                  href={service.url.startsWith('http') ? service.url : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full px-4 py-2 rounded-md text-sm font-medium transition ${
                    service.url === 'pending' 
                      ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                      : service.url === ''
                        ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {service.url === 'not configured' ? 'Configure' : 'Open'}
                </a>
              </div>
            </div>
          ))}
        </div>

        {!services.some(s => s.url === 'not configured') && (
          <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-4">
            <p className="text-yellow-200 text-sm">
              <strong>Tip:</strong> All services are accessible via the reverse proxy. Configure any pending services in the Port Proxy section.
            </p>
          </div>
        )}
    </div>
  );
};

export default ServicesPage;
