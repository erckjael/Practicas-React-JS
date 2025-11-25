/**
 * Componente principal de la aplicación
 * 
 * App.js es el punto de entrada de la aplicación React
 * Aquí se importan y renderizan los componentes principales
 */

import React from 'react';
import RegistroUsuario from './components/RegistroUsuario';
import './App.css';

/**
 * Componente App
 * 
 * Este es el componente raíz que contiene toda la aplicación
 * Por ahora solo renderiza el componente RegistroUsuario
 * 
 * En el futuro se pueden agregar:
 * - Enrutamiento con React Router
 * - Otros componentes como Login, Dashboard, etc.
 */
function App() {
  return (
    <div className="App">
      {/* Renderizar el componente de registro */}
      <RegistroUsuario />
    </div>
  );
}

// Exportar el componente App como default
export default App;