import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica de login aquí
    console.log('Login:', { email, password });
  };

  const handleGoogleLogin = () => {
    // Lógica para Google login
    console.log('Google login');
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Iniciar Sesión</h2>
        <form onSubmit={handleSubmit} className="w-full">
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="tu@email.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Tu contraseña"
            />
          </div>
          <div style={{ marginTop: 6 }}>
            <button type="submit" className="btn-primary">Iniciar Sesión</button>
          </div>
        </form>

        <div className="separator">
          <hr />
          <span>o</span>
          <hr />
        </div>

        <button onClick={handleGoogleLogin} className="btn-google" aria-label="Iniciar sesión con Google">
          <FcGoogle className="w-4 h-4" />
          <span>Iniciar sesión con Google</span>
        </button>
      </div>
    </div>
  );
};

export default Login;