import { useSyncExternalStore } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { instalarApp, puedeInstalarse, suscribirInstalacion } from '../lib/pwa';
import logoHorizontal from '../assets/logo-horizontal-oscuro.png';

// Trazos de iconos de Lucide (ISC): se pintan con el color del texto
const ICONOS = {
  inicio: ['M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8', 'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'],
  equipo: ['M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z'],
  mercado: ['M8 3 4 7l4 4', 'M4 7h16', 'm16 21 4-4-4-4', 'M20 17H4'],
  tabla: ['M6 9H4.5a2.5 2.5 0 0 1 0-5H6', 'M18 9h1.5a2.5 2.5 0 0 0 0-5H18', 'M4 22h16', 'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22', 'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22', 'M18 2H6v7a6 6 0 0 0 12 0V2Z'],
  actividad: ['M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2', 'M18 14h-8', 'M15 18h-5', 'M10 6h8v4h-8V6Z'],
};

const NAV = [
  { to: '/',           label: 'Inicio',        icon: 'inicio' },
  { to: '/mi-equipo',  label: 'Mi equipo',     icon: 'equipo' },
  { to: '/mercado',    label: 'Mercado',       icon: 'mercado' },
  { to: '/clasificacion', label: 'Tabla',      icon: 'tabla' },
  { to: '/actividad',  label: 'Actividad',     icon: 'actividad' },
];

function Icono({ nombre }) {
  return (
    <svg
      viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    >
      {ICONOS[nombre].map(d => <path key={d} d={d} />)}
    </svg>
  );
}

export default function Layout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const instalable = useSyncExternalStore(suscribirInstalacion, puedeInstalarse);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top bar */}
      <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <Link to="/" className="shrink-0" aria-label="AsturFútbol Fantasy - Inicio">
          <img src={logoHorizontal} alt="AsturFútbol Fantasy" className="h-9 w-auto" />
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {instalable && (
            <button
              onClick={instalarApp}
              className="text-brand-400 font-semibold hover:text-brand-300 transition-colors"
            >
              Instalar app
            </button>
          )}
          {user && (
            <>
              <span className="text-gray-400 hidden sm:block">{user.nombre}</span>
              {user.rol === 'admin' && (
                <Link to="/admin" className="text-yellow-400 font-semibold hover:text-yellow-300">
                  Admin
                </Link>
              )}
              <button onClick={handleLogout} className="text-gray-500 hover:text-gray-300 transition-colors">
                Salir
              </button>
            </>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>

      {/* Bottom nav (mobile) — solo para usuarios normales */}
      {user && user.rol !== 'admin' && (
        <nav className="bg-gray-900 border-t border-gray-800 sticky bottom-0">
          <ul className="flex justify-around">
            {NAV.map(({ to, label, icon }) => {
              const active = location.pathname === to;
              return (
                <li key={to}>
                  <Link
                    to={to}
                    className={`flex flex-col items-center py-2 px-3 text-xs transition-colors ${
                      active ? 'text-brand-400' : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <Icono nombre={icon} />
                    <span className="mt-1">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
