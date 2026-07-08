import React, { useState, useEffect } from 'react';
import './index.css';
import InvoicesPage from './pages/InvoicesPage';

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
const IconCheck = () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const IconX = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const IconArrowRight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>;
const IconArrowLeft = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>;
const IconCalendar = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
const IconWeight = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="3"></circle><path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.46A2 2 0 0 0 17.48 8Z"></path></svg>;

type Role = 'admin' | 'owner' | 'customer';

// --- Booking Form Types ---
interface BookingForm {
  origin: string;
  destination: string;
  material: string;
  weight: string;
  routeType: 'national' | 'international';
  pickupDate: string;
  notes: string;
  truckType: string;
}

interface Shipment {
  id: string;
  material: string;
  route: string;
  type: 'national' | 'international';
  status: 'pending' | 'in-transit' | 'delivered';
  date: string;
  cost: string;
}

// --- Available Truck Options ---
const TRUCK_TYPES = [
  { value: 'small-lcv', label: 'Small LCV (1–3 Tonnes)', rate: '₹ 12/km' },
  { value: 'medium-hcv', label: 'Medium HCV (5–10 Tonnes)', rate: '₹ 22/km' },
  { value: 'heavy-trailer', label: 'Heavy Trailer (15–25 Tonnes)', rate: '₹ 38/km' },
  { value: 'flatbed', label: 'Flatbed (Machinery/Oversized)', rate: '₹ 45/km' },
  { value: 'refrigerated', label: 'Refrigerated / Cold Chain', rate: '₹ 55/km' },
  { value: 'container-20ft', label: 'Container 20ft (Export)', rate: '$ 850' },
  { value: 'container-40ft', label: 'Container 40ft (Export)', rate: '$ 1,400' },
];

const MATERIAL_TYPES = [
  'Electronics & Mobiles', 'Textile Garments', 'Automobile Parts',
  'FMCG / Consumer Goods', 'Steel & Metal Products', 'Chemicals (Non-Hazardous)',
  'Agricultural Produce', 'Machinery & Equipment', 'Furniture & Wood',
  'Pharmaceutical / Medical', 'Other',
];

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

// ============================================================
// BOOKING MODAL COMPONENT
// ============================================================
interface BookingModalProps {
  onClose: () => void;
  onSuccess: (shipment: Shipment) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ onClose, onSuccess }) => {
  const [step, setStep] = useState(1); // 1: Route, 2: Details, 3: Truck, 4: Confirm, 5: Success
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState<BookingForm>({
    origin: '',
    destination: '',
    material: '',
    weight: '',
    routeType: 'national',
    pickupDate: '',
    notes: '',
    truckType: '',
  });

  const update = (field: keyof BookingForm, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }));

  // Auto-detect route type based on destination keywords
  useEffect(() => {
    const intlKeywords = ['usa', 'uae', 'dubai', 'china', 'uk', 'germany', 'japan', 'australia', 'canada', 'france'];
    const destLower = form.destination.toLowerCase();
    if (intlKeywords.some(k => destLower.includes(k))) {
      update('routeType', 'international');
    } else if (form.destination.length > 2) {
      update('routeType', 'national');
    }
  }, [form.destination]);

  const canProceed = () => {
    if (step === 1) return form.origin.trim().length > 2 && form.destination.trim().length > 2;
    if (step === 2) return form.material !== '' && form.weight.trim() !== '' && form.pickupDate !== '';
    if (step === 3) return form.truckType !== '';
    return true;
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call delay
    setTimeout(() => {
      const selected = TRUCK_TYPES.find(t => t.value === form.truckType);
      const newShipment: Shipment = {
        id: `TRQ-${Math.floor(9000 + Math.random() * 999)}`,
        material: form.material,
        route: `${form.origin} → ${form.destination}`,
        type: form.routeType,
        status: 'pending',
        date: form.pickupDate,
        cost: selected?.rate || '₹ TBD',
      };
      setIsSubmitting(false);
      setStep(5);
      // Pass up the new shipment after a moment
      setTimeout(() => onSuccess(newShipment), 1500);
    }, 1800);
  };

  const selectedTruck = TRUCK_TYPES.find(t => t.value === form.truckType);

  const STEPS = ['Route', 'Details', 'Vehicle', 'Confirm'];

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box animate-modal-in">

        {/* Header */}
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Book Transport</h2>
            {step < 5 && <p className="modal-subtitle">Step {step} of 4 — {STEPS[step - 1]}</p>}
          </div>
          <button className="modal-close-btn" onClick={onClose}><IconX /></button>
        </div>

        {/* Step Progress Bar */}
        {step < 5 && (
          <div className="modal-steps">
            {STEPS.map((label, i) => (
              <div key={i} className={`step-item ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
                <div className="step-dot">
                  {step > i + 1 ? <IconCheck /> : <span>{i + 1}</span>}
                </div>
                <span className="step-label">{label}</span>
                {i < STEPS.length - 1 && <div className={`step-line ${step > i + 1 ? 'filled' : ''}`} />}
              </div>
            ))}
          </div>
        )}

        {/* ---- STEP 1: ROUTE ---- */}
        {step === 1 && (
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">
                <IconMapPin /> Origin City / Port
              </label>
              <input
                className="form-input"
                type="text"
                placeholder="e.g. Mumbai, Pune, Kandla Port..."
                value={form.origin}
                onChange={e => update('origin', e.target.value)}
                autoFocus
              />
            </div>
            <div className="form-group">
              <label className="form-label">
                <IconGlobe /> Destination City / Country
              </label>
              <input
                className="form-input"
                type="text"
                placeholder="e.g. Delhi, Bangalore, Dubai UAE, New York USA..."
                value={form.destination}
                onChange={e => update('destination', e.target.value)}
              />
            </div>

            {form.destination.length > 2 && (
              <div className={`route-type-banner ${form.routeType}`}>
                {form.routeType === 'international'
                  ? '🌍 International Route Detected — Export/Import handling will apply'
                  : '🇮🇳 Domestic Route — Standard national transport'}
              </div>
            )}

            <div className="form-group" style={{ marginTop: '8px' }}>
              <label className="form-label">Route Type</label>
              <div className="radio-group">
                <label className={`radio-card ${form.routeType === 'national' ? 'selected' : ''}`}>
                  <input type="radio" name="routeType" value="national" checked={form.routeType === 'national'} onChange={() => update('routeType', 'national')} />
                  <IconMapPin /> <strong>National</strong><span>Within India</span>
                </label>
                <label className={`radio-card ${form.routeType === 'international' ? 'selected' : ''}`}>
                  <input type="radio" name="routeType" value="international" checked={form.routeType === 'international'} onChange={() => update('routeType', 'international')} />
                  <IconGlobe /> <strong>International</strong><span>Cross-border Export</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* ---- STEP 2: DETAILS ---- */}
        {step === 2 && (
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Material / Cargo Type</label>
              <select className="form-input" value={form.material} onChange={e => update('material', e.target.value)}>
                <option value="">— Select material type —</option>
                {MATERIAL_TYPES.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label"><IconWeight /> Weight (Tonnes)</label>
                <input
                  className="form-input"
                  type="number"
                  min="0.1"
                  step="0.5"
                  placeholder="e.g. 5.5"
                  value={form.weight}
                  onChange={e => update('weight', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label"><IconCalendar /> Pickup Date</label>
                <input
                  className="form-input"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={form.pickupDate}
                  onChange={e => update('pickupDate', e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Special Instructions <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>(optional)</span></label>
              <textarea
                className="form-input form-textarea"
                placeholder="e.g. Fragile items, temperature control needed, loading dock required..."
                value={form.notes}
                onChange={e => update('notes', e.target.value)}
                rows={3}
              />
            </div>
          </div>
        )}

        {/* ---- STEP 3: TRUCK TYPE ---- */}
        {step === 3 && (
          <div className="modal-body">
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
              Choose a vehicle type for <strong>{form.weight} tonnes</strong> from <strong>{form.origin}</strong> to <strong>{form.destination}</strong>
            </p>
            <div className="truck-options">
              {TRUCK_TYPES
                .filter(t => {
                  if (form.routeType === 'international') return t.value.includes('container');
                  return !t.value.includes('container');
                })
                .map(t => (
                  <label key={t.value} className={`truck-card ${form.truckType === t.value ? 'selected' : ''}`}>
                    <input type="radio" name="truck" value={t.value} checked={form.truckType === t.value} onChange={() => update('truckType', t.value)} />
                    <div className="truck-card-icon"><IconTruck /></div>
                    <div className="truck-card-info">
                      <strong>{t.label}</strong>
                      <span className="truck-rate">{t.rate}</span>
                    </div>
                    {form.truckType === t.value && <div className="truck-check"><IconCheck /></div>}
                  </label>
                ))}
            </div>
          </div>
        )}

        {/* ---- STEP 4: CONFIRM ---- */}
        {step === 4 && (
          <div className="modal-body">
            <div className="confirm-summary">
              <div className="confirm-title">📦 Booking Summary</div>
              <div className="confirm-grid">
                <div className="confirm-item">
                  <span className="confirm-label">From</span>
                  <span className="confirm-value">{form.origin}</span>
                </div>
                <div className="confirm-item">
                  <span className="confirm-label">To</span>
                  <span className="confirm-value">{form.destination}</span>
                </div>
                <div className="confirm-item">
                  <span className="confirm-label">Route Type</span>
                  <span className="confirm-value" style={{ textTransform: 'capitalize' }}>{form.routeType}</span>
                </div>
                <div className="confirm-item">
                  <span className="confirm-label">Material</span>
                  <span className="confirm-value">{form.material}</span>
                </div>
                <div className="confirm-item">
                  <span className="confirm-label">Weight</span>
                  <span className="confirm-value">{form.weight} Tonnes</span>
                </div>
                <div className="confirm-item">
                  <span className="confirm-label">Pickup Date</span>
                  <span className="confirm-value">{form.pickupDate}</span>
                </div>
                <div className="confirm-item">
                  <span className="confirm-label">Vehicle</span>
                  <span className="confirm-value">{selectedTruck?.label}</span>
                </div>
                <div className="confirm-item">
                  <span className="confirm-label">Est. Rate</span>
                  <span className="confirm-value confirm-rate">{selectedTruck?.rate}</span>
                </div>
                {form.notes && (
                  <div className="confirm-item confirm-full">
                    <span className="confirm-label">Notes</span>
                    <span className="confirm-value">{form.notes}</span>
                  </div>
                )}
              </div>
              <div className="confirm-note">
                ✅ Once confirmed, a TransMAT agent will contact you within 2 hours to finalize the truck assignment.
              </div>
            </div>
          </div>
        )}

        {/* ---- STEP 5: SUCCESS ---- */}
        {step === 5 && (
          <div className="modal-body success-screen">
            <div className="success-icon-ring">
              <IconCheck />
            </div>
            <h2 className="success-title">Booking Confirmed!</h2>
            <p className="success-msg">
              Your transport request has been submitted successfully.<br />
              A TransMAT coordinator will reach you within <strong>2 hours</strong>.
            </p>
            <div className="success-id">
              Tracking ID: <strong>TRQ-{Math.floor(9000 + Math.random() * 999)}</strong>
            </div>
            <button className="btn-primary" style={{ marginTop: '24px', width: '100%', justifyContent: 'center' }} onClick={onClose}>
              Back to Dashboard
            </button>
          </div>
        )}

        {/* Footer Actions */}
        {step < 5 && (
          <div className="modal-footer">
            {step > 1 ? (
              <button className="btn-secondary" onClick={() => setStep(s => s - 1)}>
                <IconArrowLeft /> Back
              </button>
            ) : (
              <button className="btn-secondary" onClick={onClose}>Cancel</button>
            )}
            {step < 4 ? (
              <button
                className="btn-primary"
                disabled={!canProceed()}
                onClick={() => setStep(s => s + 1)}
              >
                Continue <IconArrowRight />
              </button>
            ) : (
              <button
                className="btn-primary btn-confirm"
                disabled={isSubmitting}
                onClick={handleSubmit}
              >
                {isSubmitting ? (
                  <span className="spinner" />
                ) : (
                  <>Confirm Booking <IconCheck /></>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================
// COMPONENTS
// ============================================================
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
      <div className="sidebar-role-badge">
        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>Logged in as</span>
        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{ROLE_CONFIGS[role].title}</span>
      </div>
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
          <button className={`theme-btn ${theme === 'light' ? 'active' : ''}`} onClick={() => setTheme('light')} title="Light"><IconSun /></button>
          <button className={`theme-btn ${theme === 'dark' ? 'active' : ''}`} onClick={() => setTheme('dark')} title="Dark"><IconMoon /></button>
          <button className={`theme-btn ${theme === 'ocean' ? 'active' : ''}`} onClick={() => setTheme('ocean')} title="Ocean"><IconDroplet /></button>
        </div>

        <button className="icon-btn">
          <IconBell />
          <span className="notif-dot" />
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

// ============================================================
// DASHBOARDS
// ============================================================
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

// ============================================================
// CUSTOMER DASHBOARD — with working Book Transport button
// ============================================================
const CustomerDashboard = ({ onBookNow }: { onBookNow: () => void }) => {
  const [shipments, setShipments] = useState<Shipment[]>([
    { id: 'TRQ-8955', material: 'Textile Garments', route: 'Surat → New York (USA)', type: 'international', status: 'pending', date: '2026-07-09', cost: '$ 4,500' },
    { id: 'TRQ-8901', material: 'Electronics & Mobiles', route: 'Noida → Bangalore', type: 'national', status: 'in-transit', date: '2026-07-08', cost: '₹ 1,45,000' },
  ]);

  // Expose a way to add a new shipment from outside
  (CustomerDashboard as any).__addShipment = (s: Shipment) => setShipments(prev => [s, ...prev]);

  return (
    <div className="content-wrapper animate-fade-in">
      <div className="page-header-row">
        <div>
          <h1 className="dashboard-title" style={{ marginBottom: 4 }}>My Shipments</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Track and manage all your transport bookings</p>
        </div>
        <button className="btn-primary btn-book" onClick={onBookNow}>
          <IconPlus /> Book New Transport
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass delay-1 animate-fade-in">
          <div className="stat-card-icon"><IconPackage /></div>
          <div className="stat-title">Active Shipments</div>
          <div className="stat-value">{shipments.filter(s => s.status !== 'delivered').length}</div>
          <div className="stat-change positive">
            {shipments.filter(s => s.type === 'national').length} National, {shipments.filter(s => s.type === 'international').length} Intl
          </div>
        </div>
        <div className="stat-card glass delay-2 animate-fade-in">
          <div className="stat-card-icon"><IconDollar /></div>
          <div className="stat-title">Total Spent (YTD)</div>
          <div className="stat-value">₹ 12.5 L</div>
          <div className="stat-change positive">Plus $12,500 Int'l</div>
        </div>

        {/* CTA card */}
        <div className="stat-card cta-card delay-3 animate-fade-in" onClick={onBookNow} style={{ cursor: 'pointer' }}>
          <h3 className="cta-heading">Need to move material?</h3>
          <p className="cta-sub">Book domestic trucks or international cargo instantly.</p>
          <button className="cta-btn" onClick={e => { e.stopPropagation(); onBookNow(); }}>
            🚛 Book Transport Now
          </button>
        </div>
      </div>

      <div className="section-card glass delay-3 animate-fade-in">
        <div className="section-header">
          <h2 className="section-title">My Recent Consignments</h2>
          <button className="btn-primary" onClick={onBookNow}>
            <IconPlus /> New Booking
          </button>
        </div>
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr><th>Tracking ID</th><th>Material / Cargo</th><th>Route</th><th>Status</th><th>Pickup Date</th><th>Cost</th></tr>
            </thead>
            <tbody>
              {shipments.map((req, i) => (
                <tr key={i} className={i === 0 && req.id.startsWith('TRQ-') ? 'row-new' : ''}>
                  <td style={{ fontWeight: 600 }}>{req.id}</td>
                  <td>{req.material}</td>
                  <td>
                    <div>{req.route}</div>
                    <RouteTypeBadge type={req.type} />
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

const PlaceholderContent = ({ title, onBookNow }: { title: string, onBookNow?: () => void }) => (
  <div className="content-wrapper animate-fade-in">
    <h1 className="dashboard-title">{title}</h1>
    <div className="section-card glass" style={{ minHeight: '380px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px' }}>
      <div style={{ color: 'var(--accent-color)', opacity: 0.4, transform: 'scale(2)' }}>
        <IconPackage />
      </div>
      <h3 style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Features for <strong>{title}</strong> coming soon.</h3>
      {title === 'Book Transport' && onBookNow && (
        <button className="btn-primary" style={{ marginTop: '8px' }} onClick={onBookNow}>
          <IconPlus /> Open Booking Form
        </button>
      )}
    </div>
  </div>
);

// ============================================================
// MAIN APP
// ============================================================
function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [role, setRole] = useState<Role>('customer'); // default to customer to show feature
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [newShipment, setNewShipment] = useState<Shipment | null>(null);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('transmat-theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('transmat-theme', theme);
  }, [theme]);

  const handleOpenBooking = () => {
    setShowBookingModal(true);
  };

  const handleBookingSuccess = (shipment: Shipment) => {
    setNewShipment(shipment);
    setShowBookingModal(false);
    // Navigate to dashboard to see the new shipment
    setActiveTab('dashboard');
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role={role} />
      <main className="main-content">
        <Header theme={theme} setTheme={setTheme} role={role} setRole={(r) => { setRole(r); setActiveTab('dashboard'); }} setActiveTab={setActiveTab} />

        {/* Admin Views */}
        {activeTab === 'dashboard' && role === 'admin' && <AdminDashboard />}
        {activeTab === 'dashboard' && role === 'owner' && <OwnerDashboard />}

        {/* Customer Dashboard */}
        {activeTab === 'dashboard' && role === 'customer' && (
          <CustomerDashboardWrapper
            onBookNow={handleOpenBooking}
            newShipment={newShipment}
            onShipmentAdded={() => setNewShipment(null)}
          />
        )}

        {/* ── Billing & Invoices page ── */}
        {activeTab === 'invoices' && <InvoicesPage role={role} />}
        {activeTab === 'rates' && <InvoicesPage role={role} />}

        {/* All other tabs */}
        {activeTab !== 'dashboard' && activeTab !== 'invoices' && activeTab !== 'rates' && (
          <PlaceholderContent
            title={ROLE_CONFIGS[role].nav.find(n => n.id === activeTab)?.label || 'Page'}
            onBookNow={handleOpenBooking}
          />
        )}
      </main>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          onClose={() => setShowBookingModal(false)}
          onSuccess={handleBookingSuccess}
        />
      )}
    </div>
  );
}

// Wrapper to inject newShipment into CustomerDashboard via state
const CustomerDashboardWrapper = ({
  onBookNow,
  newShipment,
  onShipmentAdded
}: {
  onBookNow: () => void;
  newShipment: Shipment | null;
  onShipmentAdded: () => void;
}) => {
  const [shipments, setShipments] = useState<Shipment[]>([
    { id: 'TRQ-8955', material: 'Textile Garments', route: 'Surat → New York (USA)', type: 'international', status: 'pending', date: '2026-07-09', cost: '$ 4,500' },
    { id: 'TRQ-8901', material: 'Electronics & Mobiles', route: 'Noida → Bangalore', type: 'national', status: 'in-transit', date: '2026-07-08', cost: '₹ 1,45,000' },
  ]);

  useEffect(() => {
    if (newShipment) {
      setShipments(prev => [newShipment, ...prev]);
      onShipmentAdded();
    }
  }, [newShipment]);

  return (
    <div className="content-wrapper animate-fade-in">
      <div className="page-header-row">
        <div>
          <h1 className="dashboard-title" style={{ marginBottom: 4 }}>My Shipments</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Track and manage all your transport bookings</p>
        </div>
        <button className="btn-primary btn-book" onClick={onBookNow}>
          <IconPlus /> Book New Transport
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass delay-1 animate-fade-in">
          <div className="stat-card-icon"><IconPackage /></div>
          <div className="stat-title">Active Shipments</div>
          <div className="stat-value">{shipments.filter(s => s.status !== 'delivered').length}</div>
          <div className="stat-change positive">
            {shipments.filter(s => s.type === 'national').length} National, {shipments.filter(s => s.type === 'international').length} Intl
          </div>
        </div>
        <div className="stat-card glass delay-2 animate-fade-in">
          <div className="stat-card-icon"><IconDollar /></div>
          <div className="stat-title">Total Spent (YTD)</div>
          <div className="stat-value">₹ 12.5 L</div>
          <div className="stat-change positive">Plus $12,500 Int'l</div>
        </div>

        {/* CTA Gradient Card */}
        <div className="stat-card cta-card delay-3 animate-fade-in" onClick={onBookNow}>
          <h3 className="cta-heading">Need to move material?</h3>
          <p className="cta-sub">Book domestic trucks or international cargo instantly.</p>
          <button className="cta-btn" onClick={e => { e.stopPropagation(); onBookNow(); }}>
            🚛 Book Transport Now
          </button>
        </div>
      </div>

      <div className="section-card glass delay-3 animate-fade-in">
        <div className="section-header">
          <h2 className="section-title">My Recent Consignments</h2>
          <button className="btn-primary" onClick={onBookNow}><IconPlus /> New Booking</button>
        </div>
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr><th>Tracking ID</th><th>Material / Cargo</th><th>Route</th><th>Status</th><th>Pickup Date</th><th>Cost</th></tr>
            </thead>
            <tbody>
              {shipments.map((req, i) => (
                <tr key={`${req.id}-${i}`} style={i === 0 && shipments.length > 2 ? { background: 'rgba(37,99,235,0.06)', animation: 'rowSlideIn 0.5s ease forwards' } : {}}>
                  <td style={{ fontWeight: 600 }}>{req.id}</td>
                  <td>{req.material}</td>
                  <td>
                    <div>{req.route}</div>
                    <RouteTypeBadge type={req.type} />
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

export default App;
