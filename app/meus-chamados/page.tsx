'use client';

import { useEffect, useState } from 'react';
import ReportCard from '@/components/ReportCard';
import { Report, STATUS } from '@/lib/types';
import { calculateAverageResolutionTime } from '@/lib/utils';
import Link from 'next/link';

export default function MyReportsPage() {
    const [reports, setReports] = useState<Report[]>([]);
    const [filteredReports, setFilteredReports] = useState<Report[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState<string>('all');

    useEffect(() => {
        fetchReports();
    }, []);

    useEffect(() => {
        if (statusFilter === 'all') {
            setFilteredReports(reports);
        } else {
            setFilteredReports(reports.filter(r => r.status === statusFilter));
        }
    }, [statusFilter, reports]);

    const fetchReports = async () => {
        try {
            // In a real app, we'd filter by user ID
            const response = await fetch('/api/reports');
            const data = await response.json();
            setReports(data.reports || []);
            setFilteredReports(data.reports || []);
        } catch (error) {
            console.error('Error fetching reports:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const avgTime = calculateAverageResolutionTime(reports);

    return (
        <div className="page">
            <div className="container">
                <h1>Meus Chamados</h1>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-value">{reports.length}</div>
                        <div className="stat-label">Total de Chamados</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value">
                            {reports.filter(r => r.status === STATUS.CONCLUIDO).length}
                        </div>
                        <div className="stat-label">Concluídos</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value">
                            {reports.filter(r => r.status === STATUS.EXECUCAO).length}
                        </div>
                        <div className="stat-label">Em Execução</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value">{avgTime}</div>
                        <div className="stat-label">Tempo Médio</div>
                    </div>
                </div>

                <div className="filters">
                    <label className="filter-label">Filtrar por status:</label>
                    <div className="filter-buttons">
                        <button
                            className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`}
                            onClick={() => setStatusFilter('all')}
                        >
                            Todos
                        </button>
                        <button
                            className={`filter-btn ${statusFilter === STATUS.RECEBIDO ? 'active' : ''}`}
                            onClick={() => setStatusFilter(STATUS.RECEBIDO)}
                        >
                            Recebido
                        </button>
                        <button
                            className={`filter-btn ${statusFilter === STATUS.ANALISE ? 'active' : ''}`}
                            onClick={() => setStatusFilter(STATUS.ANALISE)}
                        >
                            Em Análise
                        </button>
                        <button
                            className={`filter-btn ${statusFilter === STATUS.EXECUCAO ? 'active' : ''}`}
                            onClick={() => setStatusFilter(STATUS.EXECUCAO)}
                        >
                            Em Execução
                        </button>
                        <button
                            className={`filter-btn ${statusFilter === STATUS.CONCLUIDO ? 'active' : ''}`}
                            onClick={() => setStatusFilter(STATUS.CONCLUIDO)}
                        >
                            Concluído
                        </button>
                    </div>
                </div>

                {isLoading ? (
                    <div className="loading-container">
                        <div className="loading"></div>
                        <p>Carregando chamados...</p>
                    </div>
                ) : filteredReports.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">
                            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>
                        <h2>Nenhum chamado encontrado</h2>
                        <p>
                            {statusFilter === 'all'
                                ? 'Você ainda não criou nenhum chamado.'
                                : 'Não há chamados com este status.'}
                        </p>
                        <Link href="/novo-chamado" className="btn btn-primary">
                            Criar Primeiro Chamado
                        </Link>
                    </div>
                ) : (
                    <div className="reports-grid">
                        {filteredReports.map(report => (
                            <ReportCard key={report.id} report={report} />
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
        h1 {
          text-align: center;
          color: var(--color-primary);
          margin-bottom: var(--spacing-xl);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-xl);
        }

        .stat-card {
          background-color: var(--color-white);
          padding: var(--spacing-lg);
          border-radius: var(--radius-lg);
          text-align: center;
          box-shadow: var(--shadow-sm);
        }

        .stat-value {
          font-size: var(--font-size-3xl);
          font-weight: var(--font-weight-bold);
          color: var(--color-primary);
          margin-bottom: var(--spacing-xs);
        }

        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-gray-4);
        }

        .filters {
          background-color: var(--color-white);
          padding: var(--spacing-lg);
          border-radius: var(--radius-lg);
          margin-bottom: var(--spacing-xl);
          box-shadow: var(--shadow-sm);
        }

        .filter-label {
          display: block;
          font-weight: var(--font-weight-medium);
          margin-bottom: var(--spacing-md);
          color: var(--color-secondary);
        }

        .filter-buttons {
          display: flex;
          gap: var(--spacing-sm);
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: var(--spacing-sm) var(--spacing-md);
          border: 2px solid var(--color-gray-3);
          background-color: var(--color-white);
          color: var(--color-gray-5);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-base);
          font-weight: var(--font-weight-medium);
          min-height: 40px;
          font-size: var(--font-size-sm);
        }

        .filter-btn:hover {
          border-color: var(--color-primary);
          color: var(--color-primary);
        }

        .filter-btn.active {
          background-color: var(--color-primary);
          border-color: var(--color-primary);
          color: var(--color-white);
        }

        .loading-container {
          text-align: center;
          padding: var(--spacing-2xl);
        }

        .loading-container p {
          color: var(--color-gray-4);
          margin-top: var(--spacing-md);
        }

        .empty-state {
          text-align: center;
          padding: var(--spacing-2xl);
          background-color: var(--color-white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }

        .empty-icon {
          color: var(--color-gray-3);
          margin-bottom: var(--spacing-md);
          display: flex;
          justify-content: center;
        }

        .empty-state h2 {
          color: var(--color-secondary);
          margin-bottom: var(--spacing-sm);
        }

        .empty-state p {
          color: var(--color-gray-4);
          margin-bottom: var(--spacing-lg);
        }

        .reports-grid {
          display: grid;
          gap: var(--spacing-lg);
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .filter-buttons {
            gap: var(--spacing-xs);
          }

          .filter-btn {
            flex: 1;
            min-width: calc(50% - var(--spacing-xs));
          }
        }
      `}</style>
        </div>
    );
}
