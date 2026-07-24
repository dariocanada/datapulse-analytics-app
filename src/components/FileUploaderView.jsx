import React from 'react';
import { Upload, FileSpreadsheet, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import Papa from 'papaparse';

export default function FileUploaderView({ onDataLoaded, activeDatasetName }) {
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        onDataLoaded(results.data, file.name);
      },
      error: (err) => {
        alert('Error al leer el archivo CSV: ' + err.message);
      }
    });
  };

  const loadSampleData = (type) => {
    let sample = [];
    let name = '';

    if (type === 'sales') {
      name = 'E-Commerce_Sales_2026.csv';
      sample = [
        { ID_Venta: 'TX-101', Cliente: 'Carlos Mendoza', Email: 'carlos.m@gmail.com', Categoria: 'Electrónica', Monto_USD: 299.99, Pais: 'México', Estado: 'Completado' },
        { ID_Venta: 'TX-102', Cliente: 'Elena Rostova', Email: 'elena.r@techcorp.io', Categoria: 'Software', Monto_USD: 149.00, Pais: 'España', Estado: 'Completado' },
        { ID_Venta: 'TX-103', Cliente: 'David Gomez', Email: 'david.gomez@gmail.com', Categoria: 'Electrónica', Monto_USD: 850.50, Pais: 'Colombia', Estado: 'Pendiente' },
        { ID_Venta: 'TX-104', Cliente: 'Sofia Lopez', Email: 'sofia.l@design.co', Categoria: 'Servicios', Monto_USD: 450.00, Pais: 'Argentina', Estado: 'Completado' },
        { ID_Venta: 'TX-105', Cliente: 'Marcos Perez', Email: 'm.perez@invalid-email', Categoria: 'Software', Monto_USD: 99.00, Pais: 'Chile', Estado: 'Completado' },
        { ID_Venta: 'TX-105', Cliente: 'Marcos Perez', Email: 'm.perez@invalid-email', Categoria: 'Software', Monto_USD: 99.00, Pais: 'Chile', Estado: 'Completado' }, // Duplicate row intentional
        { ID_Venta: 'TX-106', Cliente: 'Ana Martinez', Email: 'ana.martinez@company.org', Categoria: 'Servicios', Monto_USD: 1200.00, Pais: 'México', Estado: 'Completado' },
        { ID_Venta: 'TX-107', Cliente: 'Roberto Silva', Email: 'roberto@silva.net', Categoria: 'Electrónica', Monto_USD: 340.20, Pais: 'España', Estado: 'Cancelado' },
      ];
    } else if (type === 'leads') {
      name = 'Customer_Leads_Database.csv';
      sample = [
        { Lead_ID: 'L-01', Nombre: 'Empresa Alpha', Email: 'contacto@alpha.com', Cargo: 'CEO', Empleados: 45, Presupuesto_USD: 5000, Scoring: 88 },
        { Lead_ID: 'L-02', Nombre: 'Beta Logistics', Email: 'info@betalog.org', Cargo: 'CTO', Empleados: 120, Presupuesto_USD: 12000, Scoring: 94 },
        { Lead_ID: 'L-03', Nombre: 'Gamma Retail', Email: 'ventas@gamma.store', Cargo: 'Gerente', Empleados: 15, Presupuesto_USD: 2500, Scoring: 65 },
        { Lead_ID: 'L-04', Nombre: 'Delta Finance', Email: 'd.finance@bank.com', Cargo: 'VP Sales', Empleados: 300, Presupuesto_USD: 25000, Scoring: 99 },
      ];
    }

    onDataLoaded(sample, name);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <span className="badge badge-cyan" style={{ marginBottom: '8px' }}>Motor Estadístico Client-Side</span>
        <h1 style={{ fontSize: '1.9rem', fontWeight: '800' }}>Carga y Procesamiento de Archivos CSV</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Sube cualquier archivo CSV o selecciona uno de los conjuntos de datos de demostración para realizar cálculos automáticos.
        </p>
      </div>

      {/* Upload Drag & Drop Box */}
      <div className="glass-card" style={{
        padding: '40px 24px',
        textAlign: 'center',
        border: '2px dashed rgba(56, 189, 248, 0.4)',
        background: 'linear-gradient(180deg, rgba(56, 189, 248, 0.05) 0%, rgba(15, 23, 42, 0.8) 100%)',
        position: 'relative'
      }}>
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0,
            cursor: 'pointer',
            width: '100%',
            height: '100%'
          }}
        />
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'rgba(56, 189, 248, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px',
          boxShadow: '0 0 24px rgba(56, 189, 248, 0.3)'
        }}>
          <Upload size={28} color="#38bdf8" />
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '6px' }}>
          Arrastra tu archivo .CSV aquí o haz clic para examinar
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto 16px' }}>
          Soporta archivos de ventas, bases de clientes, registros financieros y encuestas. Tus datos se procesan 100% de forma privada en tu navegador.
        </p>
        <button className="btn btn-cyan">
          Examinar Archivo CSV
        </button>
      </div>

      {/* Sample Datasets */}
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color="#38bdf8" />
          O carga un dataset de demostración rápido:
        </h3>

        <div className="grid-2">
          <div className="glass-card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <FileSpreadsheet size={18} color="#34d399" />
                <h4 style={{ fontWeight: '700', fontSize: '0.98rem' }}>Ventas E-Commerce 2026.csv</h4>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Contiene montos en USD, países, estados y registros con duplicados para probar limpieza.</p>
            </div>
            <button className="btn btn-secondary" onClick={() => loadSampleData('sales')} style={{ fontSize: '0.82rem' }}>
              Cargar <ArrowRight size={14} />
            </button>
          </div>

          <div className="glass-card" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <FileSpreadsheet size={18} color="#818cf8" />
                <h4 style={{ fontWeight: '700', fontSize: '0.98rem' }}>Leads & Clientes B2B.csv</h4>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Base de datos de prospectos con presupuestos, cargos y scoring numérico.</p>
            </div>
            <button className="btn btn-secondary" onClick={() => loadSampleData('leads')} style={{ fontSize: '0.82rem' }}>
              Cargar <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Current File Status */}
      {activeDatasetName && (
        <div className="glass-card" style={{ padding: '16px 20px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle2 size={20} color="#34d399" />
            <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#f8fafc' }}>
              Archivo Activo: <strong>{activeDatasetName}</strong>
            </span>
          </div>
          <span className="badge badge-emerald">Listo para Análisis</span>
        </div>
      )}
    </div>
  );
}
