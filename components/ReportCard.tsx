import { Report } from '@/lib/types';
import { CATEGORIES } from '@/lib/types';
import StatusBadge from './StatusBadge';
import { formatRelativeTime } from '@/lib/utils';
import Link from 'next/link';

interface ReportCardProps {
  report: Report;
}

export default function ReportCard({ report }: ReportCardProps) {
  const category = CATEGORIES.find(c => c.id === report.category);

  return (
    <Link href={`/chamado/${report.id}`} className="report-card-link">
      <div className="report-card">
        <div className="report-header">
          <div className="category-badge" style={{ backgroundColor: category?.color }}>
            <span>{category?.icon}</span>
          </div>
          <div className="report-info">
            <h3>{category?.name}</h3>
            <p className="report-time">{formatRelativeTime(report.created_at)}</p>
          </div>
          <StatusBadge status={report.status} />
        </div>

        {report.photo && (
          <div className="report-photo">
            <img src={report.photo} alt="Foto do problema" />
          </div>
        )}

        <div className="report-body">
          <p className="report-description">{report.description}</p>
          {report.address && (
            <p className="report-address">
              📍 {report.address}
            </p>
          )}
        </div>

        <div className="report-footer">
          <span className="report-id">Protocolo #{report.id}</span>
        </div>
      </div>

      <style jsx>{`
        .report-card-link {
          text-decoration: none;
          display: block;
        }
        
        .report-card {
          background-color: var(--color-white);
          border-radius: var(--radius-lg);
          padding: var(--spacing-lg);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
          border: 1px solid var(--color-gray-2);
        }
        
        .report-card:hover {
          box-shadow: var(--shadow-md);
          border-color: var(--color-primary);
        }

        @media (min-width: 769px) {
          .report-card:hover {
            transform: translateY(-2px);
          }
        }
        
        .report-header {
          display: flex;
          align-items: flex-start;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-md);
        }
        
        .category-badge {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        
        .report-info {
          flex: 1;
        }
        
        .report-info h3 {
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-semibold);
          color: var(--color-secondary);
          margin: 0 0 var(--spacing-xs) 0;
        }
        
        .report-time {
          font-size: var(--font-size-sm);
          color: var(--color-gray-4);
          margin: 0;
        }
        
        .report-photo {
          margin-bottom: var(--spacing-md);
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        
        .report-photo img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          display: block;
        }
        
        .report-body {
          margin-bottom: var(--spacing-md);
        }
        
        .report-description {
          font-size: var(--font-size-sm);
          color: var(--color-gray-5);
          margin: 0 0 var(--spacing-sm) 0;
          line-height: 1.5;
        }
        
        .report-address {
          font-size: var(--font-size-sm);
          color: var(--color-gray-4);
          margin: 0;
        }
        
        .report-footer {
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--color-gray-2);
        }
        
        .report-id {
          font-size: var(--font-size-xs);
          color: var(--color-gray-4);
          font-weight: var(--font-weight-medium);
        }
      `}</style>
    </Link>
  );
}
