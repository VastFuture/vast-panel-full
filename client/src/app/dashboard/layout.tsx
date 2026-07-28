import { Suspense } from 'react';
import Link from 'next/link';
import { inter } from '@/lib/fonts';

// 侧边栏导航项组件
const NavigationItem = ({ href, icon, label }: { href: string; icon: string; label: string }) => {
  const pathname = usePathname();
  const isActive = pathname === href;
  
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-md transition duration-200 ${
        isActive
          ? 'bg-blue-900/50 text-blue-400 border-l-4 border-blue-500'
          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
      }`}
    >
      <span className="text-lg">{icon}</span>
      <span className="font-medium">{label}</span>
    </Link>
  );
};

// 获取当前页面标题
function getSectionName(pathname: string): string {
  switch (pathname) {
    case '/': return 'Dashboard';
    case '/ssh': return 'SSH Management';
    case '/proxy': return 'Port Proxy';
    case '/services': return 'Services';
    default: return 'Vast-Panel';
  }
}

'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const LayoutClient = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [auth, setAuth] = useState(false);

  // 检查登录状态
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('auth') === 'true';
    setAuth(isAuthenticated);
    
    if (!isAuthenticated && pathname !== '/login') {
      router.push('/login');
    }
  }, [pathname, router]);

  if (!auth) {
    return null;
  }

  return (
    <div className={inter.className}>
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-gray-900 border-r border-gray-700 z-40">
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            <h1 className="text-xl font-bold text-blue-400">Vast-Panel</h1>
          </div>
          <p className="text-xs text-gray-500 mt-2">v1.0.0</p>
        </div>
        
        <nav className="mt-6 px-3 space-y-2">
          <NavigationItem href="/" icon="📊" label="Dashboard" />
          <NavigationItem href="/ssh" icon="⌨️" label="SSH Management" />
          <NavigationItem href="/proxy" icon="🔗" label="Port Proxy" />
          <NavigationItem href="/services" icon="📋" label="Services" />
        </nav>
        
        <div className="mt-auto p-4 border-t border-gray-700">
          <div className="text-sm text-gray-400 mb-4">
            <p>Port: <span className="text-blue-400">3001</span></p>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem('auth');
              router.push('/login');
            }}
            className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-900/50 rounded-md transition duration-200 flex items-center gap-2">
            <span>🚪</span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64">
        {/* Top Bar */}
        <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">{getSectionName(pathname)}</h2>
              <p className="text-sm text-gray-400">VastFuture Organization Management Console</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-400">
                <span className="text-green-400">●</span> System Online
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="px-6 py-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="text-center py-20">Loading dashboard...</div>}>
      <LayoutClient>{children}</LayoutClient>
    </Suspense>
  );
};
