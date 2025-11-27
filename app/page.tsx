'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="page">
      <div className="container">
        <section className="hero">
          <h1>Bem-vindo ao Cidade Inteligente</h1>
          <p className="hero-subtitle">
            Ajude a melhorar nossa cidade reportando problemas de forma rápida e fácil.
            Acompanhe o status dos seus chamados em tempo real.
          </p>

          <div className="hero-actions">
            <Link href="/novo-chamado" className="btn btn-primary btn-large">
              Abrir Novo Chamado
            </Link>
            <Link href="/meus-chamados" className="btn btn-secondary btn-large">
              Ver Meus Chamados
            </Link>
          </div>
        </section>

        <section className="features">
          <h2>Como funciona</h2>
          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-number">1</div>
              <h3>Reporte o Problema</h3>
              <p>Escolha a categoria, tire uma foto e adicione a localização do problema.</p>
            </div>

            <div className="feature-card">
              <div className="feature-number">2</div>
              <h3>Acompanhe o Status</h3>
              <p>Receba atualizações em tempo real sobre o andamento do seu chamado.</p>
            </div>

            <div className="feature-card">
              <div className="feature-number">3</div>
              <h3>Problema Resolvido</h3>
              <p>A prefeitura resolve o problema e você é notificado da conclusão.</p>
            </div>
          </div>
        </section>

        <section className="categories-preview">
          <h2>Categorias de Problemas</h2>
          <div className="grid grid-4">
            <div className="category-preview">Iluminação pública</div>
            <div className="category-preview">Buracos na rua</div>
            <div className="category-preview">Vazamento de água</div>
            <div className="category-preview">Acúmulo de lixo</div>
            <div className="category-preview">Animais na via</div>
            <div className="category-preview">Escolas e Postos</div>
            <div className="category-preview">Arborização e poda</div>
            <div className="category-preview">Sinalização</div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .hero {
          text-align: center;
          padding: var(--spacing-2xl) 0;
          margin-bottom: var(--spacing-2xl);
        }

        .hero h1 {
          font-size: var(--font-size-3xl);
          color: var(--color-primary);
          margin-bottom: var(--spacing-md);
        }

        .hero-subtitle {
          font-size: var(--font-size-lg);
          color: var(--color-gray-5);
          max-width: 600px;
          margin: 0 auto var(--spacing-xl);
        }

        .hero-actions {
          display: flex;
          gap: var(--spacing-md);
          justify-content: center;
          flex-wrap: wrap;
        }

        .features {
          margin-bottom: var(--spacing-2xl);
        }

        .features h2 {
          text-align: center;
          margin-bottom: var(--spacing-xl);
        }

        .feature-card {
          background-color: var(--color-white);
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          text-align: center;
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
        }

        .feature-card:hover {
          box-shadow: var(--shadow-md);
        }

        @media (min-width: 769px) {
          .feature-card:hover {
            transform: translateY(-4px);
          }
        }

        .feature-number {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: var(--color-primary);
          color: var(--color-white);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-2xl);
          font-weight: var(--font-weight-bold);
          margin: 0 auto var(--spacing-md);
        }

        .feature-card h3 {
          color: var(--color-primary);
          margin-bottom: var(--spacing-sm);
        }

        .feature-card p {
          color: var(--color-gray-5);
          margin: 0;
        }

        .categories-preview {
          margin-bottom: var(--spacing-2xl);
        }

        .categories-preview h2 {
          text-align: center;
          margin-bottom: var(--spacing-xl);
        }

        .category-preview {
          background-color: var(--color-white);
          padding: var(--spacing-lg);
          border-radius: var(--radius-md);
          text-align: center;
          font-weight: var(--font-weight-medium);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-base);
          min-height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .category-preview:hover {
          box-shadow: var(--shadow-md);
          color: var(--color-primary);
        }

        @media (min-width: 769px) {
          .category-preview:hover {
            transform: translateY(-2px);
          }
        }

        @media (max-width: 768px) {
          .hero h1 {
            font-size: var(--font-size-2xl);
          }

          .hero-subtitle {
            font-size: var(--font-size-base);
          }

          .hero-actions {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>
    </div>
  );
}
