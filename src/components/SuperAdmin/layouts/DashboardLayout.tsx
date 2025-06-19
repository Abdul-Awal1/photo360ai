// src/components/layouts/DashboardLayout.tsx
"use client"; // This component needs to be a client component because it has interactive elements (buttons)

import React from 'react';

interface DashboardLayoutProps {
  children?: React.ReactNode;
  activeSection?: string;
  setActiveSection?: (section: string) => void;
}

// Icons (Moved here for simplicity in this full example)
const Icons = {
  Overview: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7"></path></svg>,
    Packages: (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  UserManagement: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>,
  TenantManagement: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M5 6h14M5 11h14M5 16h14"></path></svg>,
  SystemMonitoring: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>, // <-- REMOVE THE EXTRA '}' HERE
  GlobalSettings: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>,
  AuditLogs: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>,
  SecurityCenter: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinecap="round" strokeLinecap="round" strokeLinecap="round" strokeLinecap="round" strokeLinecap="round" strokeLinecap="round" strokeLinecap="round" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>,
  Announcements: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.145-6.076A1.76 1.76 0 015.82 11H3a1 1 0 01-.707-1.707l5.707-5.707a1 1 0 011.414 0l5.707 5.707A1 1 0 0113 11h-2.82a1.76 1.76 0 01-1.625-2.332l-2.145-6.076A1.76 1.76 0 0111 5.882z"></path></svg>,
};

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, activeSection, setActiveSection }) => {
  const navItems = [
    { name: 'Overview', section: 'overview', icon: <Icons.Overview className="w-5 h-5 mr-3" /> },
       { name: 'Packages', section: 'packages', icon: <Icons.Packages className="w-5 h-5 mr-3" /> },
    { name: 'User Management', section: 'users', icon: <Icons.UserManagement className="w-5 h-5 mr-3" /> },
    { name: 'Tenant Management', section: 'tenants', icon: <Icons.TenantManagement className="w-5 h-5 mr-3" /> },
    { name: 'System Monitoring', section: 'monitoring', icon: <Icons.SystemMonitoring className="w-5 h-5 mr-3" /> },
    { name: 'Global Settings', section: 'settings', icon: <Icons.GlobalSettings className="w-5 h-5 mr-3" /> },
    { name: 'Audit Logs', section: 'audit-logs', icon: <Icons.AuditLogs className="w-5 h-5 mr-3" /> },
    { name: 'Security Center', section: 'security', icon: <Icons.SecurityCenter className="w-5 h-5 mr-3" /> },
    { name: 'Announcements', section: 'announcements', icon: <Icons.Announcements className="w-5 h-5 mr-3" /> },
  ];
  // Handle Logout
  const handleLogout = () => {
     window.location.href = '/';

  };
  return (
    <div className="min-h-screen bg-slate-100 font-sans text-gray-900 flex">
      {/* Sidebar */}
      <div className="w-72 bg-slate-900 text-slate-200 flex flex-col p-5 shadow-2xl rounded-r-xl">
        <div className="flex items-center mb-10">
          <svg className="w-10 h-10 text-sky-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
          <span className="text-2xl font-bold">Superadmin</span>
        </div>
        <nav className="flex-grow space-y-2">
          {navItems.map(item => (
            <button
              key={item.section}
              onClick={() => setActiveSection(item.section)}
              className={`w-full text-left py-3 px-4 rounded-lg flex items-center transition duration-150 ease-in-out
                ${activeSection === item.section ? 'bg-sky-600 text-white shadow-lg' : 'text-slate-300 hover:bg-slate-700 hover:text-white'}`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>
        <div className="mt-auto space-y-4">
             <button
                onClick={handleLogout}
                className="w-full font-semibold text-left py-3 px-4 rounded-lg flex items-center justify-center transition-all duration-300 ease-in-out bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:shadow-lg hover:shadow-indigo-500/50 hover:scale-105"
              >
                <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                Logout
              </button>
            <div className="pt-4 border-t border-slate-700 text-sm text-slate-400">
              <p>&copy; 2025 Superadmin Platform</p>
            </div>
          </div>
      </div>

      {/* Main Content Area - where the children will be rendered */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;