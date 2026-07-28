import { useState } from 'react';

const ProxyPage = () => {
  const [proxies, setProxies] = useState([
    { id: 1, port: 8088, service: 'QwenPaw Console', status: 'active', url: 'qwenpaw-vastpanel.cfargotunnel.com' },
    { id: 2, port: 3000, service: 'Internal API', status: 'idle', url: '' },
    { id: 3, port: 5432, service: 'PostgreSQL', status: 'idle', url: '' },
  ]);

  const addProxy = () => {
    // 添加新的代理项逻辑
  };

  const toggleProxy = (id: number) => {
    // 切换代理状态逻辑
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Port Proxy</h2>
        <p className="text-gray-400 mt-1">Manage reverse proxies for internal services</p>
      </div>

        {/* Quick Access Banner */}
        <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-6 border border-blue-700">
          <div className="flex items-start gap-4">
            <div className="text-3xl">🚀</div>
            <div className="flex-1">
              <h4 className="font-semibold text-white mb-2">Quick Access: Port 8088</h4>
              <p className="text-gray-300 text-sm mb-3">
                Your QwenPaw console is already proxied via Cloudflare Tunnel. Click below to access directly:
              </p>
              <a 
                href="https://qwenpaw-vastpanel.cfargotunnel.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-md font-medium transition"
              >
                Open QwenPaw Console
              </a>
            </div>
          </div>
        </div>

        {/* Proxy Configuration */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Proxy Configuration</h3>
            <button 
              onClick={addProxy}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-sm font-medium transition"
            >
              Add Proxy
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 text-gray-300">Service</th>
                  <th className="text-left py-3 text-gray-300">Local Port</th>
                  <th className="text-left py-3 text-gray-300">Public URL</th>
                  <th className="text-left py-3 text-gray-300">Status</th>
                  <th className="text-left py-3 text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {proxies.map((proxy) => (
                  <tr key={proxy.id} className="border-b border-gray-700 hover:bg-gray-800/50">
                    <td className="py-3">{proxy.service}</td>
                    <td className="py-3">{proxy.port}</td>
                    <td className="py-3 text-blue-400">{proxy.url || 'Not configured'}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        proxy.status === 'active' 
                          ? 'bg-green-900/50 text-green-400' 
                          : 'bg-red-900/50 text-red-400'
                      }`}>
                        {proxy.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <button
                        onClick={() => toggleProxy(proxy.id)}
                        className="text-blue-400 hover:text-blue-300 text-sm"
                      >
                        {proxy.status === 'active' ? 'Pause' : 'Enable'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
    </div>
  );
};

export default ProxyPage;
