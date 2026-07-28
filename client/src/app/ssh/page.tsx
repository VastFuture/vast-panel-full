import { useState } from 'react';

const SSHPage = () => {
  const [sshStatus, setSshStatus] = useState('unknown');
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const toggleSSH = async (action: 'start' | 'stop') => {
    setLoading(true);
    try {
      const response = await fetch('/api/ssh/' + action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();
      setSshStatus(data.status);
      setLogs(prev => [`[${new Date().toISOString()}] ${data.message}`, ...prev]);
    } catch (err) {
      console.error('SSH control error:', err);
      setLogs(prev => `[${new Date().toISOString()}] Error: ${(err as Error).message}`, ...prev]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = () => {
    switch (sshStatus) {
      case 'running': return '🟢';
      case 'stopped': return '🔴';
      default: return '⚪';
    }
  };

  const getClassName = () => {
    switch (sshStatus) {
      case 'running': return 'text-green-400';
      case 'stopped': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">SSH Management</h2>
        <p className="text-gray-400 mt-1">Control sshx service instances and monitor connections</p>
      </div>

      {/* Status Card */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold mb-1">sshx Service Status</h3>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{getStatusIcon()}</span>
              <span className={`text-xl font-bold ${getClassName()}`}>
                {sshStatus.charAt(0).toUpperCase() + sshStatus.slice(1)}
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => toggleSSH('start')}
              disabled={loading || sshStatus === 'running'}
              className={`px-6 py-2 rounded-md font-medium transition ${
                sshStatus === 'running' 
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {loading ? 'Starting...' : 'Start SSH'}
            </button>
            <button
              onClick={() => toggleSSH('stop')}
              disabled={loading || sshStatus === 'stopped'}
              className={`px-6 py-2 rounded-md font-medium transition ${
                sshStatus === 'stopped' 
                  ? 'bg-gray-700 text-gray-400 cursor-not-allowed' 
                  : 'bg-red-600 hover:bg-red-700 text-white'
              }`}
            >
              {loading ? 'Stopping...' : 'Stop SSH'}
            </button>
          </div>
        </div>

        {/* Connection Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-900/50 rounded-md p-4">
            <h4 className="text-sm text-gray-400 mb-2">Local Agent</h4>
            <p className="text-white font-mono text-sm">localhost:2222</p>
          </div>
          <div className="bg-gray-900/50 rounded-md p-4">
            <h4 className="text-sm text-gray-400 mb-2">Auto-restart</h4>
            <div className="flex items-center gap-2">
              <div className="relative w-10 h-5">
                <div className="absolute inset-0 bg-gray-600 rounded-full h-5"></div>
                <div className="absolute inset-0 bg-green-500 rounded-full h-5 transition-transform duration-200 translate-x-5"></div>
              </div>
              <span className="text-green-400 text-sm">Enabled</span>
            </div>
          </div>
          <div className="bg-gray-900/50 rounded-md p-4">
            <h4 className="text-sm text-gray-400 mb-2">Active Connections</h4>
            <p className="text-white text-2xl font-bold">0</p>
            <p className="text-xs text-gray-500">Currently</p>
          </div>
        </div>

        {/* Logs */}
        {logs.length > 0 && (
          <div className="bg-black rounded-md p-4 overflow-hidden max-h-64">
            <h4 className="text-sm text-gray-400 mb-2">System Logs</h4>
            <div className="font-mono text-xs text-green-400 space-y-1">
              {logs.map((log, idx) => (
                <div key={idx}>{log}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SSHPage;
