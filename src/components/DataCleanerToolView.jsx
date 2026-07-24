import React, { useState } from 'react';
import { Sparkles, Download, CheckCircle2, RefreshCw, Trash2, Filter } from 'lucide-react';
import { cleanDataset } from '../engine/dataCleaner';

export default function DataCleanerToolView({ rawData, datasetName, onDataCleaned }) {
  const [options, setOptions] = useState({
    removeDuplicates: true,
    trimSpaces: true,
    removeEmptyRows: true,
    normalizeEmails: true,
  });

  const [cleanedResult, setCleanedResult] = useState(null);

  const handleClean = () => {
    const res = cleanDataset(rawData, options);
    setCleanedResult(res);
    if (onDataCleaned) onDataCleaned(res.cleanedData);
  };

  const handleDownload = () => {
    if (!cleanedResult) return;
    const blob = new Blob([cleanedResult.csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `CLEANED_${datasetName}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>Transformación Automática</span>
        <h1 style={{ fontSize: '1.9rem', fontWeight: '800' }}>Herramienta de Limpieza de Datos CSV</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Selecciona las reglas de sanitización y ejecuta la limpieza automática en 1 solo clic.
        </p>
      </div>

      <div className="grid-2">
        {/* Cleaner Control Panel */}
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
            Reglas de Sanitización
          </h3>

          {[
            { key: 'removeDuplicates', label: 'Eliminar filas 100% duplicadas', desc: 'Detecta e ignora registros idénticos' },
            { key: 'trimSpaces', label: 'Recortar espacios sobrantes', desc: 'Limpia espacios en blanco antes y después del texto' },
            { key: 'removeEmptyRows', label: 'Eliminar filas completamente vacías', desc: 'Descarta filas sin información válida' },
            { key: 'normalizeEmails', label: 'Estandarizar correos a minúsculas', desc: 'Convierte Emails a formato estándar lowercase' },
          ].map((item) => (
            <label key={item.key} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px' }}>
              <input
                type="checkbox"
                checked={options[item.key]}
                onChange={(e) => setOptions({ ...options, [item.key]: e.target.checked })}
                style={{ width: '18px', height: '18px', marginTop: '2px', accentColor: '#10b981' }}
              />
              <div>
                <strong style={{ fontSize: '0.9rem', color: '#fff', display: 'block' }}>{item.label}</strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.desc}</span>
              </div>
            </label>
          ))}

          <button className="btn btn-emerald" onClick={handleClean} style={{ marginTop: '12px', width: '100%' }}>
            <Sparkles size={18} /> Ejecutar Limpieza Automática
          </button>
        </div>

        {/* Results & Download Box */}
        <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '16px' }}>
              Resultado del Proceso
            </h3>

            {cleanedResult ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.4)', padding: '16px', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <CheckCircle2 size={20} color="#34d399" />
                    <strong style={{ fontSize: '1.05rem', color: '#34d399' }}>Limpieza Completada con Éxito</strong>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Se eliminaron <strong>{cleanedResult.removedCount}</strong> filas duplicadas o defectuosas.
                  </p>
                </div>

                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  Dataset original: {rawData.length} filas → <strong style={{ color: '#fff' }}>Dataset limpio: {cleanedResult.cleanedData.length} filas</strong>
                </div>
              </div>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Haz clic en "Ejecutar Limpieza Automática" para procesar el archivo y generar el nuevo CSV sanitizado.
              </p>
            )}
          </div>

          {cleanedResult && (
            <button className="btn btn-cyan" onClick={handleDownload} style={{ width: '100%', marginTop: '20px' }}>
              <Download size={18} /> Descargar CSV Limpio Sanear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
