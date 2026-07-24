import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import FileUploaderView from './components/FileUploaderView';
import AnalyticsDashboardView from './components/AnalyticsDashboardView';
import DataCleanerToolView from './components/DataCleanerToolView';
import ReportExporterView from './components/ReportExporterView';
import PaymentModal from './components/PaymentModal';
import { Database, Sparkles, User, FileSpreadsheet } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('uploader');
  const [rawData, setRawData] = useState(null);
  const [datasetName, setDatasetName] = useState('');

  const handleDataLoaded = (parsedData, fileName) => {
    setRawData(parsedData);
    setDatasetName(fileName);
    setActiveTab('analytics');
  };

  const handleDataCleaned = (newCleanedData) => {
    setRawData(newCleanedData);
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} hasData={!!rawData} />

      {/* Main Container */}
      <main className="main-content">
        {/* Top Header */}
        <header style={{
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          marginBottom: '32px',
          paddingBottom: '16px',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Software:</span>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '6px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              fontSize: '0.85rem',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>📊 DataPulse_Studio</span>
              <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>PROD REAL</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {datasetName && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '0.82rem'
              }}>
                <FileSpreadsheet size={14} color="#38bdf8" />
                <span style={{ color: '#38bdf8', fontWeight: '600' }}>{datasetName} ({rawData?.length} filas)</span>
              </div>
            )}

            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              fontSize: '0.85rem',
              color: '#fff',
              boxShadow: '0 0 12px rgba(56, 189, 248, 0.4)'
            }}>
              DEV
            </div>
          </div>
        </header>

        {/* View Router */}
        {activeTab === 'uploader' && <FileUploaderView onDataLoaded={handleDataLoaded} activeDatasetName={datasetName} />}
        {activeTab === 'analytics' && <AnalyticsDashboardView rawData={rawData} datasetName={datasetName} setActiveTab={setActiveTab} />}
        {activeTab === 'cleaner' && <DataCleanerToolView rawData={rawData} datasetName={datasetName} onDataCleaned={handleDataCleaned} />}
        {activeTab === 'report' && <ReportExporterView rawData={rawData} datasetName={datasetName} />}
        {activeTab === 'monetize' && <PaymentModal />}
      </main>
    </div>
  );
}
