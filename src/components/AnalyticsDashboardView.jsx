import React from 'react';
import { 
  BarChart3, 
  CheckCircle2, 
  AlertTriangle, 
  FileSpreadsheet, 
  TrendingUp, 
  Calculator, 
  Sparkles,
  PieChart
} from 'lucide-react';
import { analyzeDataset } from '../engine/dataAnalyzer';

export default function AnalyticsDashboardView({ rawData, datasetName, setActiveTab }) {
  const stats = analyzeDataset(rawData);

  if (!stats) {
    return (
      <div className="glass-card" style={{ padding: '32px', textAlign: 'center' }}>
        <p>No se encontraron datos para analizar. Por favor carga un archivo CSV primero.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="glass-card" style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(129, 140, 248, 0.1) 100%)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span className="badge badge-cyan">Cálculos Estadísticos en Tiempo Real</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Archivo: <strong>{datasetName}</strong></span>
            </div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '800' }}>Resultados del Análisis Estadístico</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
              Procesamiento de {stats.totalRows} filas y {stats.totalCols} columnas completado.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-secondary" onClick={() => setActiveTab('cleaner')}>
              <Sparkles size={16} /> Limpiar Datos
            </button>
            <button className="btn btn-cyan" onClick={() => setActiveTab('report')}>
              Generar Reporte PDF
            </button>
          </div>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid-4">
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Total de Registros (Filas)</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#fff' }}>{stats.totalRows}</div>
          <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{stats.totalCols} columnas procesadas</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Índice de Salud de Datos</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: stats.healthScore > 80 ? '#34d399' : '#fbbf24' }}>
            {stats.healthScore}%
          </div>
          <span style={{ fontSize: '0.75rem', color: stats.healthScore > 80 ? '#34d399' : '#fbbf24' }}>
            {stats.healthScore > 80 ? 'Calidad Excelente' : 'Requiere Limpieza'}
          </span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Filas Duplicadas</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: stats.duplicateCount > 0 ? '#f43f5e' : '#34d399' }}>
            {stats.duplicateCount}
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{stats.duplicateCount > 0 ? 'Detección automática' : 'Sin duplicados'}</span>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Campos Nulos / Vacíos</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: stats.missingValuesCount > 0 ? '#fbbf24' : '#34d399' }}>
            {stats.missingValuesCount}
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Celdas vacías encontradas</span>
        </div>
      </div>

      {/* Column Breakdown Cards */}
      <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginTop: '8px' }}>
        Estadísticas Descriptivas por Columna
      </h3>

      <div className="grid-2">
        {Object.entries(stats.columnStats).map(([colName, col]) => (
          <div key={colName} className="glass-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <h4 style={{ fontWeight: '700', fontSize: '1rem', color: '#38bdf8' }}>{colName}</h4>
              <span className={col.type === 'numeric' ? 'badge badge-cyan' : 'badge badge-emerald'}>
                {col.type === 'numeric' ? 'Numérico / Calculable' : 'Categoría / Texto'}
              </span>
            </div>

            {col.type === 'numeric' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', fontSize: '0.85rem' }}>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '8px 12px', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Suma Total</span>
                  <strong style={{ fontSize: '1rem', color: '#fff' }}>{col.sum.toLocaleString()}</strong>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '8px 12px', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Promedio (Media)</span>
                  <strong style={{ fontSize: '1rem', color: '#34d399' }}>{col.mean}</strong>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '8px 12px', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Mediana</span>
                  <strong style={{ fontSize: '1rem', color: '#fff' }}>{col.median}</strong>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '8px 12px', borderRadius: '6px' }}>
                  <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem' }}>Rango (Mín / Máx)</span>
                  <strong style={{ fontSize: '0.85rem', color: '#fff' }}>{col.min} a {col.max}</strong>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Top Categorías Representadas:</div>
                {col.topCategories.map((cat, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem', background: 'rgba(255,255,255,0.03)', padding: '6px 10px', borderRadius: '6px' }}>
                    <span>{cat.name || '(Vacío)'}</span>
                    <strong style={{ color: '#818cf8' }}>{cat.count} ({cat.percentage}%)</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
