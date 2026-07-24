import React, { useState } from 'react';
import { CreditCard, ShieldCheck, Check, DollarSign, ExternalLink, Zap, Tag } from 'lucide-react';

export default function PaymentModal() {
  const [selectedPlan, setSelectedPlan] = useState('license');
  const [showSimulatedModal, setShowSimulatedModal] = useState(false);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto' }}>
        <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>Pasarela de Cobro e Integración</span>
        <h1 style={{ fontSize: '2.1rem', fontWeight: '800', marginBottom: '6px' }}>Opciones de Monetización & Venta</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Configura tus botones de PayPal y Stripe para cobrar a tus clientes finales o vender este software completo en marketplaces.
        </p>
      </div>

      <div className="grid-2">
        {/* SaaS User Subscription Plan */}
        <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <span className="badge badge-cyan" style={{ marginBottom: '12px' }}>Modelo SaaS Recurrente</span>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '8px' }}>Cobrar por Servicio de Análisis</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Ofrece la herramienta a empresas, contadores y marketers para limpiar y analizar sus CSVs ilimitadamente.
            </p>
            <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#fff', marginBottom: '20px' }}>
              $19 <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: '400' }}>/mes por cliente</span>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Check size={16} color="#34d399" /> Análisis CSV Ilimitados</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Check size={16} color="#34d399" /> Exportación de CSVs Sanados</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Check size={16} color="#34d399" /> Informes Ejecutivos en PDF</li>
            </ul>
          </div>
          <button className="btn btn-cyan" onClick={() => setShowSimulatedModal(true)} style={{ marginTop: '24px', width: '100%' }}>
            <CreditCard size={18} /> Probar Botón de Pago Stripe
          </button>
        </div>

        {/* Complete Source Code Sale Plan */}
        <div className="glass-card" style={{
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          justify: 'space-between',
          border: '2px solid #10b981',
          background: 'linear-gradient(180deg, rgba(16, 185, 129, 0.12) 0%, rgba(15, 23, 42, 0.8) 100%)'
        }}>
          <div>
            <span className="badge badge-emerald" style={{ marginBottom: '12px' }}>Venta Total del Software</span>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '8px', color: '#34d399' }}>Vender el Código en IndieMaker / CodeCanyon</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Vende la propiedad intelectual completa del software a un comprador o inversor en plataformas de compra/venta.
            </p>
            <div style={{ fontSize: '2.2rem', fontWeight: '800', color: '#34d399', marginBottom: '20px' }}>
              $149 - $299 <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: '400' }}>pago único</span>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Check size={16} color="#34d399" /> Transferencia de Repositorio GitHub</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Check size={16} color="#34d399" /> Derechos de Licencia Comercial</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Check size={16} color="#34d399" /> Guía de Instalación Lista</li>
            </ul>
          </div>
          <button className="btn btn-emerald" onClick={() => alert('Consulta el archivo GUIA_VENTA_EN_INDIEMAKER_Y_CODECANYON.md para publicar el anuncio hoy mismo.')} style={{ marginTop: '24px', width: '100%' }}>
            <Tag size={18} /> Ver Guía de Publicación en IndieMaker
          </button>
        </div>
      </div>

      {/* Stripe Modal Simulation */}
      {showSimulatedModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 999
        }}>
          <div className="glass-card animate-fade-in" style={{ padding: '32px', maxWidth: '440px', width: '100%', border: '1px solid #38bdf8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span className="badge badge-cyan">Stripe / PayPal Payment Flow</span>
              <button onClick={() => setShowSimulatedModal(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '4px' }}>Suscripción a DataPulse SaaS</h3>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: '#38bdf8', marginBottom: '16px' }}>
              $19.00 USD <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>/ mes</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              En producción, este botón redirige automáticamente a la pasarela segura de <strong>Stripe Checkout</strong> o <strong>PayPal Smart Buttons</strong>.
            </p>
            <button className="btn btn-cyan" style={{ width: '100%' }} onClick={() => alert('¡Simulación completada con éxito!')}>
              Confirmar Transacción
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
