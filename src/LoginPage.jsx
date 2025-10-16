import React, { useState } from 'react';

const USUARIO_VALIDO = 'testuser';
const PASSWORD_VALIDA = 'password123';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  // Función que simula el proceso de inicio de sesión
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoggedIn(false);

    // Validación simple de credenciales
    if (username === USUARIO_VALIDO && password === PASSWORD_VALIDA) {
      setLoggedIn(true);
    } else {
      // Manejo de errores para Cypress
      if (!username || !password) {
        setError('Por favor, ingresa usuario y contraseña.');
      } else {
        setError('Credenciales inválidas. Intente de nuevo.');
      }
    }
  };

  if (loggedIn) {
    // Esto simula la redirección al dashboard para la prueba de éxito
    return (
      <div className="dashboard-page">
        <h1 className="header-bienvenida">Bienvenido, {USUARIO_VALIDO}!</h1>
        <p>Has iniciado sesión exitosamente. (Dashboard)</p>
      </div>
    );
  }

  return (
    <div className="login-container">
      <h2>Inicio de Sesión</h2>
      
      {/* Mensaje de error para validar con Cypress */}
      {error && <p className="error-message">{error}</p>}
      
      <form onSubmit={handleSubmit} className="login-form">
        <div>
          <label htmlFor="username">Usuario</label>
          <input
            // Selector clave para Cypress: #username
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            // Atributo para mejorar la selección con Cypress si no usas ID
            data-cy="username-input" 
          />
        </div>
        <div>
          <label htmlFor="password">Contraseña</label>
          <input
            // Selector clave para Cypress: #password
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            // Atributo para mejorar la selección con Cypress si no usas ID
            data-cy="password-input"
          />
        </div>
        
        <button 
          // Selector clave para Cypress: #login-button
          id="login-button" 
          type="submit"
          data-cy="login-submit"
        >
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
};

export default LoginPage;