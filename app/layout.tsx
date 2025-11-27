'use client';

import '../styles/globals.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <html lang="pt-BR">
      <head>
        <title>Cidade Inteligente - Gestão Urbana</title>
        <meta name="description" content="Sistema de manutenção e gestão urbana para cidadãos e prefeitura" />
        <meta name="keywords" content="cidade inteligente, gestão urbana, manutenção, chamados, prefeitura" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body>
        <header className="site-header">
          <div className="container">
            <div className="header-content">
              <Link href="/" className="logo">
                <h1>Cidade Inteligente</h1>
              </Link>
              <nav className="main-nav">
                <Link href="/" className={pathname === '/' ? 'active' : ''}>
                  Início
                </Link>
                <Link href="/novo-chamado" className={pathname === '/novo-chamado' ? 'active' : ''}>
                  Novo Chamado
                </Link>
                <Link href="/meus-chamados" className={pathname === '/meus-chamados' ? 'active' : ''}>
                  Meus Chamados
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <main>{children}</main>

        {/* Bottom Navigation for Mobile */}
        <nav className="bottom-nav">
          <div className="bottom-nav-content">
            <Link href="/" className={`bottom-nav-item ${pathname === '/' ? 'active' : ''}`}>
              <span className="bottom-nav-icon">🏠</span>
              <span>Início</span>
            </Link>
            <Link href="/novo-chamado" className={`bottom-nav-item ${pathname === '/novo-chamado' ? 'active' : ''}`}>
              <span className="bottom-nav-icon">➕</span>
              <span>Novo</span>
            </Link>
            <Link href="/meus-chamados" className={`bottom-nav-item ${pathname === '/meus-chamados' ? 'active' : ''}`}>
              <span className="bottom-nav-icon">📋</span>
              <span>Chamados</span>
            </Link>
          </div>
        </nav>

        <footer className="site-footer">
          <div className="container">
            <p>&copy; 2024 Cidade Inteligente. Sistema de Gestão Urbana.</p>
          </div>
        </footer>

        <style jsx>{`
          .site-header {
            background-color: var(--color-primary);
            color: var(--color-white);
            padding: var(--spacing-md) 0;
            box-shadow: var(--shadow-md);
            position: sticky;
            top: 0;
            z-index: 999;
          }

          .header-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: var(--spacing-lg);
          }

          .logo {
            display: flex;
            align-items: center;
            gap: var(--spacing-md);
            text-decoration: none;
            color: var(--color-white);
          }

          .logo:hover {
            text-decoration: none;
            opacity: 0.9;
          }

          .logo h1 {
            font-size: var(--font-size-xl);
            font-weight: var(--font-weight-bold);
            margin: 0;
            color: var(--color-white);
          }

          .main-nav {
            display: flex;
            gap: var(--spacing-lg);
          }

          .main-nav a {
            color: var(--color-white);
            text-decoration: none;
            font-weight: var(--font-weight-medium);
            transition: opacity var(--transition-fast);
            padding: var(--spacing-sm) 0;
            border-bottom: 2px solid transparent;
          }

          .main-nav a:hover {
            opacity: 0.8;
            text-decoration: none;
          }

          .main-nav a.active {
            border-bottom-color: var(--color-white);
          }

          .site-footer {
            background-color: var(--color-secondary);
            color: var(--color-white);
            padding: var(--spacing-xl) 0;
            margin-top: var(--spacing-2xl);
            text-align: center;
          }

          .site-footer p {
            margin: 0;
            font-size: var(--font-size-sm);
          }

          @media (max-width: 768px) {
            .header-content {
              flex-direction: column;
              align-items: flex-start;
              gap: var(--spacing-md);
            }

            .logo h1 {
              font-size: var(--font-size-lg);
            }

            .main-nav {
              display: none;
            }

            .site-footer {
              margin-bottom: 0;
              padding-bottom: calc(var(--spacing-xl) + env(safe-area-inset-bottom));
            }
          }
        `}</style>
      </body>
    </html>
  );
}
