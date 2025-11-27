'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Report, StatusHistory, CATEGORIES } from '@/lib/types';
import StatusBadge from '@/components/StatusBadge';
import { formatDate, formatRelativeTime } from '@/lib/utils';
import dynamic from 'next/dynamic';

// Dynamically import map to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then(mod => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then(mod => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then(mod => mod.Marker),
  { ssr: false }
);

export default function ReportDetailPage() {
  const params = useParams();
  const [report, setReport] = useState<Report | null>(null);
  const [statusHistory, setStatusHistory] = useState<StatusHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (params.id) {
      fetchReport();
    }
  }, [params.id]);

  const fetchReport = async () => {
    try {
      const response = await fetch(`/api/reports/${params.id}`);
      const data = await response.json();
      setReport(data.report);
      setStatusHistory(data.statusHistory || []);
    } catch (error) {
      console.error('Error fetching report:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="page">
        <div className="container">
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando chamado...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="page">
        <div className="container">
          <div className="error-state">
            <h1>Chamado não encontrado</h1>
            <Link href="/meus-chamados" className="btn btn-primary">
              Voltar para Meus Chamados
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const category = CATEGORIES.find(c => c.id === report.category);

  return (
    <div className="page">
      <div className="container">
        <div className="detail-header">
          <div className="header-top">
            <Link href="/meus-chamados" className="back-link">
              Voltar
            </Link>
            <span className="protocol">Protocolo #{report.id}</span>
          </div>
          <h1>{category?.name}</h1>
          <div className="header-meta">
            <StatusBadge status={report.status} />
            <span className="created-time">
              Criado {formatRelativeTime(report.created_at)}
            </span>
          </div>
        </div>

        <div className="detail-grid">
          <div className="main-content">
            {report.photo && (
              <div className="photo-section">
                <img src={report.photo} alt="Foto do problema" />
              </div>
            )}

            <div className="info-card">
              <h2>Descrição</h2>
              <p>{report.description}</p>
            </div>

            <div className="info-card">
              <h2>Localização</h2>
              <p className="address">📍 {report.address || 'Endereço não disponível'}</p>
              {report.district && (
                <p className="district">Bairro: {report.district}</p>
              )}

              {mounted && (
                <div className="map-container">
                  <MapContainer
                    center={[report.latitude, report.longitude]}
                    zoom={16}
                    style={{ height: '300px', width: '100%', borderRadius: 'var(--radius-md)' }}
                  >
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={[report.latitude, report.longitude]} />
                  </MapContainer>
                </div>
              )}
            </div>
          </div>

          <div className="sidebar">
            <div className="info-card">
              <h2>Informações</h2>
              <div className="info-item">
                <strong>Categoria:</strong>
                <div className="category-display">
                  <span style={{ fontSize: '1.5rem' }}>{category?.icon}</span>
                  {category?.name}
                </div>
              </div>
              <div className="info-item">
                <strong>Status:</strong>
                <StatusBadge status={report.status} />
              </div>
              <div className="info-item">
                <strong>Criado em:</strong>
                <span>{formatDate(report.created_at)}</span>
              </div>
              <div className="info-item">
                <strong>Atualizado em:</strong>
                <span>{formatDate(report.updated_at)}</span>
              </div>
            </div>

            <div className="info-card">
              <h2>Histórico de Status</h2>
              <div className="timeline">
                {statusHistory.map((history, index) => (
                  <div key={history.id} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <StatusBadge status={history.status} />
                      <p className="timeline-time">
                        {formatDate(history.changed_at)}
                      </p>
                      {history.comment && (
                        <p className="timeline-comment">{history.comment}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .detail-header {
          background-color: var(--color-white);
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          margin-bottom: var(--spacing-xl);
        }

        .header-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-md);
        }

        .back-link {
          color: var(--color-primary);
          text-decoration: none;
          font-weight: var(--font-weight-medium);
        }

        .back-link:hover {
          text-decoration: underline;
        }

        .protocol {
          font-size: var(--font-size-sm);
          color: var(--color-gray-4);
          font-weight: var(--font-weight-medium);
        }

        .detail-header h1 {
          color: var(--color-secondary);
          margin-bottom: var(--spacing-md);
        }

        .header-meta {
          display: flex;
          gap: var(--spacing-md);
          align-items: center;
        }

        .created-time {
          color: var(--color-gray-4);
          font-size: var(--font-size-sm);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: var(--spacing-xl);
        }

        .main-content,
        .sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .photo-section {
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
        }

        .photo-section img {
          width: 100%;
          height: auto;
          display: block;
        }

        .info-card {
          background-color: var(--color-white);
          padding: var(--spacing-lg);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }

        .info-card h2 {
          font-size: var(--font-size-lg);
          color: var(--color-secondary);
          margin-bottom: var(--spacing-md);
          padding-bottom: var(--spacing-sm);
          border-bottom: 2px solid var(--color-gray-2);
        }

        .info-card p {
          color: var(--color-gray-5);
          line-height: 1.6;
        }

        .address,
        .district {
          margin-bottom: var(--spacing-sm);
        }

        .map-container {
          margin-top: var(--spacing-md);
        }

        .info-item {
          padding: var(--spacing-sm) 0;
          border-bottom: 1px solid var(--color-gray-2);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xs);
        }

        .info-item:last-child {
          border-bottom: none;
        }

        .info-item strong {
          color: var(--color-secondary);
          font-size: var(--font-size-sm);
        }

        .category-display {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .timeline {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .timeline-item {
          display: flex;
          gap: var(--spacing-md);
          position: relative;
        }

        .timeline-item:not(:last-child)::before {
          content: '';
          position: absolute;
          left: 7px;
          top: 24px;
          bottom: -16px;
          width: 2px;
          background-color: var(--color-gray-2);
        }

        .timeline-dot {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: var(--color-primary);
          flex-shrink: 0;
          margin-top: 4px;
        }

        .timeline-content {
          flex: 1;
        }

        .timeline-time {
          font-size: var(--font-size-xs);
          color: var(--color-gray-4);
          margin: var(--spacing-xs) 0;
        }

        .timeline-comment {
          font-size: var(--font-size-sm);
          color: var(--color-gray-5);
          font-style: italic;
        }

        .loading-container,
        .error-state {
          text-align: center;
          padding: var(--spacing-2xl);
        }

        @media (max-width: 968px) {
          .detail-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
