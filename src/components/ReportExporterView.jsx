import React from 'react';
import { Printer, Download, FileText, CheckCircle2, ShieldCheck, Database } from 'lucide-react';
import { analyzeDataset } from '../engine/dataAnalyzer';

export default function ReportExporterView({ rawData, datasetName, onUnlockReport }) {
  const stats = analyzeDataset(rawData);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span className="badge badge-cyan" style={{ marginBottom: '8px' }}>Informe Listo para Cliente</span>
          <h1 style={{ fontSize: '1.9rem', fontWeight: '800' }}>Reporte Ejecutivo de Auditoría de Datos</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Imprime o guarda en PDF el resumen ejecutivo para tu cliente o equipo.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-emerald" onClick={handlePrint}>
            <Printer size={18} /> Imprimir / Guardar PDF
          </button>
        </div>
      </div>

      {/* Printable Report Document Card */}
      <div className="glass-card" style={{ padding: '36px', background: '#0b1120', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid rgba(56, 189, 248, 0.4)', paddingBottom: '20px', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff' }}>DATAPULSE EXECUTIVE REPORT</h2>
            <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Auditoría de Calidad y Estadísticas de Datos</span>
          </div>
          <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#94a3b8' }}>
            <div>Fecha: {new Date().toLocaleDateString()}</div>
            <div>Archivo: <strong>{datasetName}</strong></div>
          </div>
        </div>

        {/* Executive Summary */}
        <div style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '10px', color: '#38bdf8' }}>1. Resumen de Salud del Archivo</h3>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: '1.6' }}>
            El conjunto de datos <strong>{datasetName}</strong> ha sido auditado con un volumen total de <strong>{stats?.totalRows} registros</strong> y <strong>{stats?.totalCols} columnas</strong>. El índice de salud calculado es de <strong>{stats?.healthScore}%</strong>.
          </p>
        </div>

        {/* Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Calidad de Datos</span>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#34d399' }}>{stats?.healthScore}%</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Filas Duplicadas</span>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff' }}>{stats?.duplicateCount}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Celdas Vacías</span>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff' }}>{stats?.missingValuesCount}</div>
          </div>
        </div>

        {/* Columns summary table */}
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '12px', color: '#38bdf8' }}>2. Desglose Estadístico por Variable</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', color: '#e2e8f0' }}>
            <thead>
              <tr style={{ background: 'rgba(255,255,255,0.05)', textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '10px' }}>Variable / Columna</th>
                <th style={{ padding: '10px' }}>Tipo</th>
                <th style={{ padding: '10px' }}>Promedio / Frecuencia Principal</th>
                <th style={{ padding: '10px' }}>Suma Total / Únicos</th>
              </tr>
            </thead>
            <tbody>
              {stats && Object.entries(stats.columnStats).map(([name, col]) => (
                <tr key={name} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                  <td style={{ padding: '10px', fontWeight: '600' }}>{name}</td>
                  <td style={{ padding: '10px', color: '#94a3b8' }}>{col.type}</td>
                  <td style={{ padding: '10px' }}>
                    {col.type === 'numeric' ? `Promed: ${col.mean}` : `Top: ${col.topCategories[0]?.name || 'N/A'}`}
                  </td>
                  <td style={{ padding: '10px' }}>
                    {col.type === 'numeric' ? col.sum.toLocaleString() : `${col.uniqueCount} distintos`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
