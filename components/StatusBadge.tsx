import { STATUS_LABELS, STATUS_COLORS, StatusType } from '@/lib/types';

interface StatusBadgeProps {
    status: StatusType;
    showLabel?: boolean;
}

export default function StatusBadge({ status, showLabel = true }: StatusBadgeProps) {
    const label = STATUS_LABELS[status];
    const color = STATUS_COLORS[status];

    return (
        <span className={`badge badge-${status}`}>
            <span className="badge-dot" style={{ backgroundColor: color }}></span>
            {showLabel && label}

            <style jsx>{`
        .badge {
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-xs);
          padding: var(--spacing-xs) var(--spacing-md);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          border-radius: var(--radius-full);
          white-space: nowrap;
        }
        
        .badge-recebido {
          background-color: #F0F0F0;
          color: var(--color-gray-6);
        }
        
        .badge-analise {
          background-color: #E8F0FE;
          color: var(--color-primary-dark);
        }
        
        .badge-execucao {
          background-color: #FFF4E5;
          color: #CC7000;
        }
        
        .badge-concluido {
          background-color: #E8F5E9;
          color: #0D5E15;
        }
        
        .badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
      `}</style>
        </span>
    );
}
