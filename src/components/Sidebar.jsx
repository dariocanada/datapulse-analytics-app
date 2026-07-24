import React from 'react';
import { 
  FileSpreadsheet, 
  BarChart3, 
  Sparkles, 
  FileText, 
  CreditCard, 
  Database, 
  Download, 
  Zap,
  Tag
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, hasData }) {
  const navItems = [
    { id: 'uploader', label: 'Cargar & Archivos CSV', icon: FileSpreadsheet },
    { id: 'analytics', label: 'Cálculos & Analítica', icon: BarChart3, requiresData: true },
    { id: 'cleaner', label: 'Limpiador de Datos', icon: Sparkles, requiresData: true, badge: 'Auto' },
    { id: 'report', label: 'Reporte Ejecutivo PDF', icon: FileText, requiresData: true },
    { id: 'monetize', label: 'Venta & Pasarelas', icon: CreditCard, badge: 'Stripe' },
  ];

  return (
    <aside className="sidebar">
      <div>
        {/* Brand Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', paddingLeft: '8px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)'
          }}>
            <Database size={22} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
              Data<span style={{ color: '#38bdf8' }}>Pulse</span>
            </h2>
            <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>ANALYTICS ENGINE</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const disabled = item.requiresData && !hasData;

            return (
              <button
                key={item.id}
                onClick={() => !disabled && setActiveTab(item.id)}
                disabled={disabled}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: isActive ? '1px solid rgba(56, 189, 248, 0.4)' : '1px solid transparent',
                  background: isActive ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                  color: disabled ? 'rgba(255,255,255,0.25)' : (isActive ? '#ffffff' : 'var(--text-muted)'),
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  fontWeight: isActive ? '600' : '500',
                  fontSize: '0.88rem',
                  transition: 'all 0.2s ease',
                  opacity: disabled ? 0.5 : 1
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Icon size={18} color={isActive ? '#38bdf8' : '#94a3b8'} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={item.badge === 'Stripe' ? 'badge badge-emerald' : 'badge badge-cyan'}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Privacy & Security Badge Box */}
      <div className="glass-card" style={{ padding: '16px', borderRadius: '14px', background: 'rgba(56, 189, 248, 0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <Zap size={16} color="#38bdf8" />
          <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#f8fafc' }}>Procesamiento Privado</span>
        </div>
        <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#34d399' }}>
          100% Client-Side
        </div>
        <p style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '4px' }}>
          Tus archivos CSV nunca salen de tu navegador. Seguridad y privacidad garantizada.
        </p>
      </div>
    </aside>
  );
}
