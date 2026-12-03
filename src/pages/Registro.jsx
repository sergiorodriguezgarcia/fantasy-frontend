import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../lib/auth';

export default function Registro() {
  const { registro } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) { setError('La contraseña debe tener al menos 6 caracteres'); return; }
    setLoading(true);
    try {
      await registro(form.nombre, form.email, form.password);
      navigate('/mi-equipo');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="card w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center mb-6 text-brand-400">
          Crear cuenta
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="registro-nombre" className="block text-sm text-gray-400 mb-1">Nombre</label>
            <input id="registro-nombre" className="input" type="text" value={form.nombre}
              onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))}
              required />
          </div>
          <div>
            <label htmlFor="registro-email" className="block text-sm text-gray-400 mb-1">Email</label>
            <input id="registro-email" className="input" type="email" value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required placeholder="tu@email.com" />
          </div>
          <div>
            <label htmlFor="registro-password" className="block text-sm text-gray-400 mb-1">Contraseña</label>
            <input id="registro-password" className="input" type="password" value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              required aria-describedby="registro-password-ayuda" />
            <p id="registro-password-ayuda" className="text-xs text-gray-500 mt-1">Mínimo 6 caracteres</p>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button className="btn-primary w-full" disabled={loading}>
            {loading ? 'Creando cuenta…' : 'Registrarse'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-brand-400 hover:underline">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
