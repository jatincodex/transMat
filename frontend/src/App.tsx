import React, { useState, useEffect } from 'react';
import './index.css';

// --- Icons (Inline SVGs) ---
const IconDashboard = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>;
const IconTruck = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="1" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>;
const IconUsers = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
const IconDollar = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>;
const IconSearch = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>;
const IconBell = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>;
const IconMoon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconSun = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconDroplet = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path></svg>;
const IconPlus = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const IconPackage = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const IconTrendingUp = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>;
const IconGlobe = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 4}}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>;
const IconMapPin = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: 4}}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;


type Role = 'admin' | 'owner' | 'customer';

// --- Configurations based on Role ---
const ROLE_CONFIGS = {
  admin: {
    nav: [
      { id: 'dashboard', label: 'Admin Overview', icon: <IconDashboard /> },
      { id: 'trucks', label: 'All Fleet & Trucks', icon: <IconTruck /> },
      { id: 'owners', label: 'Manage Owners', icon: <IconUsers /> },
      { id: 'customers', label: 'Manage Customers', icon: <IconUsers /> },
      { id: 'rates', label: 'Rates & Billing', icon: <IconDollar /> },
    ],
    name: "Ramesh Sharma",
    title: "System Admin - India Hub"
  },
  owner: {
    nav: [
      { id: 'dashboard', label: 'My Dashboard', icon: <IconDashboard /> },
      { id: 'my-trucks', label: 'My Trucks (Registration)', icon: <IconTruck /> },
      { id: 'trips', label: 'Active Trips', icon: <IconPackage /> },
      { id: 'earnings', label: 'My Earnings', icon: <IconDollar /> },
    ],
    name: "Singh Freight Logistics",
    title: "Truck Owner"
  },
  customer: {
    nav: [
      { id: 'dashboard', label: 'My Dashboard', icon: <IconDashboard /> },
      { id: 'book', label: 'Book Transport', icon: <IconPlus /> },
      { id: 'shipments', label: 'My Shipments', icon: <IconPackage /> },
      { id: 'invoices', label: 'Invoices', icon: <IconDollar /> },
    ],
    name: "Reliance Exports",
    title: "Customer (Shipper)"
  }
};


// --- Components ---
const Sidebar = ({ activeTab, setActiveTab, role }: { activeTab: string, setActiveTab: (t: string) => void, role: Role }) => {
  const navItems = ROLE_CONFIGS[role].nav;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="avatar" style={{ width: 36, height: 36, fontSize: '1rem' }}>T</div>
        <span className="text-gradient">TransMAT</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button 
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
};

const Header = ({ theme, setTheme, role, setRole, setActiveTab }: { theme: string, setTheme: (t: string) => void, role: Role, setRole: (r: Role) => void, setActiveTab: (t: string) => void }) => {
  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRole(e.target.value as Role);
    setActiveTab('dashboard');
  };

  return (
    <header className="top-header glass">
      <div className="search-bar">
        <IconSearch />
        <input type="text" placeholder="Search trucks, cities, clients..." />
      </div>
      <div className="header-actions">
        
        <div className="role-selector">
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>View As:</span>
          <select value={role} onChange={handleRoleChange}>
            <option value="admin">Admin</option>
            <option value="owner">Truck Owner</option>
            <option value="customer">Customer</option>
          </select>
        </div>

        <div className="theme-selector">
          <button className={`theme-btn ${theme === 'light' ? 'active' : ''}`} onClick={() => setTheme('light')} title="Light">
            <IconSun />
          </button>
          <button className={`theme-btn ${theme === 'dark' ? 'active' : ''}`} onClick={() => setTheme('dark')} title="Dark">
            <IconMoon />
          </button>
          <button className={`theme-btn ${theme === 'ocean' ? 'active' : ''}`} onClick={() => setTheme('ocean')} title="Ocean">
            <IconDroplet />
          </button>
        </div>

        <button className="icon-btn">
          <IconBell />
        </button>
        <div className="user-profile">
          <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'right' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{ROLE_CONFIGS[role].name}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{ROLE_CONFIGS[role].title}</span>
          </div>
          <div className="avatar">{ROLE_CONFIGS[role].name.charAt(0)}</div>
        </div>
      </div>
    </header>
  );
};

// --- Route Badge Component ---
const RouteTypeBadge = ({ type }: { type: 'national' | 'international' }) => {
  if (type === 'international') {
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: '0.7rem', backgroundColor: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa', padding: '2px 8px', borderRadius: '12px', marginTop: '4px', fontWeight: 600 }}>
        <IconGlobe /> International
      </span>
    );
  }
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: '0.7rem', backgroundColor: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', padding: '2px 8px', borderRadius: '12px', marginTop: '4px', fontWeight: 600 }}>
      <IconMapPin /> National
    </span>
  );
};


// --- Dashboards ---
const AdminDashboard = () => {
  const recentBookings = [
    { id: 'TRQ-8901', user: 'Tata Steel', route: 'Jamshedpur → Mumbai', type: 'national', status: 'in-transit', date: 'Today', price: '₹ 85,000' },
    { id: 'TRQ-8902', user: 'Reliance Exports', route: 'Kandla Port → Dubai (UAE)', type: 'international', status: 'pending', date: 'Tomorrow', price: '$ 4,200' },
    { id: 'TRQ-8899', user: 'Mahindra Auto', route: 'Pune → Delhi', type: 'national', status: 'delivered', date: 'Yesterday', price: '₹ 1,12,000' },
    { id: 'TRQ-8895', user: 'Bharat Textiles', route: 'Surat → New York (USA)', type: 'international', status: 'in-transit', date: 'Today', price: '$ 8,500' },
  ];

  return (
    <div className="content-wrapper animate-fade-in">
      <h1 className="dashboard-title">India Hub & Global Overview</h1>
      <div className="stats-grid">
        <div className="stat-card glass delay-1 animate-fade-in">
          <div className="stat-card-icon"><IconTruck /></div>
          <div className="stat-title">Total Active Fleet</div>
          <div className="stat-value">3,242</div>
          <div className="stat-change positive">85% Domestic / 15% Global</div>
        </div>
        <div className="stat-card glass delay-2 animate-fade-in">
          <div className="stat-card-icon"><IconUsers /></div>
          <div className="stat-title">Registered Owners</div>
          <div className="stat-value">856</div>
        </div>
        <div className="stat-card glass delay-3 animate-fade-in">
          <div className="stat-card-icon"><IconDollar /></div>
          <div className="stat-title">Monthly Platform Volume</div>
          <div className="stat-value">₹ 4.5 Cr</div>
          <div className="stat-change positive">Includes $450k Int'l</div>
        </div>
      </div>
      
      <div className="section-card glass delay-3 animate-fade-in">
        <div className="section-header">
          <h2 className="section-title">Latest Transport Requests</h2>
        </div>
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr><th>Req ID</th><th>Customer</th><th>Route</th><th>Status</th><th>Date</th><th>Amount</th></tr>
            </thead>
            <tbody>
              {recentBookings.map((req, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{req.id}</td>
                  <td>{req.user}</td>
                  <td>
                    <div>{req.route}</div>
                    <RouteTypeBadge type={req.type as 'national' | 'international'} />
                  </td>
                  <td><span className={`status-badge ${req.status}`}>{req.status}</span></td>
                  <td>{req.date}</td>
                  <td style={{ fontWeight: 600, fontFamily: 'Outfit, sans-serif' }}>{req.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const OwnerDashboard = () => {
  const myTrips = [
    { id: 'TRQ-8901', customer: 'Tata Steel', route: 'Jamshedpur → Mumbai', type: 'national', truck: 'Tata Prima (MH-04-AB-1234)', status: 'in-transit', payout: '₹ 65,000' },
    { id: 'TRQ-8899', customer: 'Adani Logistics', route: 'Ahmedabad → Mundra Port', type: 'national', truck: 'Ashok Leyland (GJ-01-XX-9876)', status: 'delivered', payout: '₹ 22,500' },
  ];

  return (
    <div className="content-wrapper animate-fade-in">
      <h1 className="dashboard-title">Owner Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card glass delay-1 animate-fade-in">
          <div className="stat-card-icon"><IconTruck /></div>
          <div className="stat-title">My Registered Trucks</div>
          <div className="stat-value">12</div>
          <div className="stat-change positive">8 Available now</div>
        </div>
        <div className="stat-card glass delay-2 animate-fade-in">
          <div className="stat-card-icon"><IconTrendingUp /></div>
          <div className="stat-title">Active Trips</div>
          <div className="stat-value">4</div>
        </div>
        <div className="stat-card glass delay-3 animate-fade-in">
          <div className="stat-card-icon"><IconDollar /></div>
          <div className="stat-title">Earnings (This Month)</div>
          <div className="stat-value">₹ 4,25,000</div>
        </div>
      </div>
      
      <div className="section-card glass delay-3 animate-fade-in">
        <div className="section-header">
          <h2 className="section-title">My Current & Recent Trips</h2>
          <button className="btn-primary"><IconPlus /> Add New Truck</button>
        </div>
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr><th>Req ID</th><th>Customer</th><th>Route</th><th>Assigned Truck</th><th>Status</th><th>Payout</th></tr>
            </thead>
            <tbody>
              {myTrips.map((req, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{req.id}</td>
                  <td>{req.customer}</td>
                  <td>
                    <div>{req.route}</div>
                    <RouteTypeBadge type={req.type as 'national' | 'international'} />
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{req.truck}</td>
                  <td><span className={`status-badge ${req.status}`}>{req.status}</span></td>
                  <td style={{ fontWeight: 600, color: 'var(--success)' }}>{req.payout}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const CustomerDashboard = () => {
  const myShipments = [
    { id: 'TRQ-8955', material: 'Textile Garments', route: 'Surat → New York (USA)', type: 'international', status: 'pending', date: 'Tomorrow', cost: '$ 4,500' },
    { id: 'TRQ-8901', material: 'Electronics & Mobiles', route: 'Noida → Bangalore', type: 'national', status: 'in-transit', date: 'Today', cost: '₹ 1,45,000' },
  ];

  return (
    <div className="content-wrapper animate-fade-in">
      <h1 className="dashboard-title">My Shipments</h1>
      <div className="stats-grid">
        <div className="stat-card glass delay-1 animate-fade-in">
          <div className="stat-card-icon"><IconPackage /></div>
          <div className="stat-title">Active Shipments</div>
          <div className="stat-value">5</div>
          <div className="stat-change positive">3 National, 2 Intl</div>
        </div>
        <div className="stat-card glass delay-2 animate-fade-in">
          <div className="stat-card-icon"><IconDollar /></div>
          <div className="stat-title">Total Spent (YTD)</div>
          <div className="stat-value">₹ 12.5 L</div>
          <div className="stat-change positive">Plus $12,500 Int'l</div>
        </div>
        
        <div className="stat-card glass delay-3 animate-fade-in" style={{ background: 'var(--accent-gradient)', color: 'white' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', fontFamily: 'Outfit' }}>Need to move material?</h3>
          <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '16px' }}>Book domestic trucks or international cargo instantly.</p>
          <button style={{ background: 'white', color: 'var(--accent-color)', padding: '10px 20px', borderRadius: '8px', fontWeight: 600 }}>
            Book Transport Now
          </button>
        </div>
      </div>
      
      <div className="section-card glass delay-3 animate-fade-in">
        <div className="section-header">
          <h2 className="section-title">My Recent Consignments</h2>
        </div>
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr><th>Tracking ID</th><th>Material / Cargo</th><th>Route</th><th>Status</th><th>Pickup Date</th><th>Cost</th></tr>
            </thead>
            <tbody>
              {myShipments.map((req, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{req.id}</td>
                  <td>{req.material}</td>
                  <td>
                    <div>{req.route}</div>
                    <RouteTypeBadge type={req.type as 'national' | 'international'} />
                  </td>
                  <td><span className={`status-badge ${req.status}`}>{req.status}</span></td>
                  <td>{req.date}</td>
                  <td style={{ fontWeight: 600, fontFamily: 'Outfit, sans-serif' }}>{req.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};


const PlaceholderContent = ({ title }: { title: string }) => (
  <div className="content-wrapper animate-fade-in">
    <h1 className="dashboard-title">{title}</h1>
    <div className="section-card glass" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px' }}>
      <div style={{ color: 'var(--accent-color)', opacity: 0.5, transform: 'scale(1.5)' }}>
        <IconPackage />
      </div>
      <h3 style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Features for {title} coming soon.</h3>
    </div>
  </div>
);

// --- Main App ---
function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [role, setRole] = useState<Role>('admin');
  
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('transmat-theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('transmat-theme', theme);
  }, [theme]);

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role={role} />
      <main className="main-content">
        <Header theme={theme} setTheme={setTheme} role={role} setRole={setRole} setActiveTab={setActiveTab} />
        
        {activeTab === 'dashboard' && role === 'admin' && <AdminDashboard />}
        {activeTab === 'dashboard' && role === 'owner' && <OwnerDashboard />}
        {activeTab === 'dashboard' && role === 'customer' && <CustomerDashboard />}
        
        {activeTab !== 'dashboard' && <PlaceholderContent title={ROLE_CONFIGS[role].nav.find(n => n.id === activeTab)?.label || 'Page'} />}
        
      </main>
    </div>
  );
}

export default App;
