/**
 * Punto de entrada principal de la aplicación React
 * 
 * Este archivo es el primero en ejecutarse cuando se inicia la aplicación
 * Su función principal es:
 * 1. Importar React y ReactDOM
 * 2. Importar el componente principal App
 * 3. Renderizar App en el DOM
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

/**
 * Obtener el elemento del DOM donde se montará la aplicación
 * Este elemento está definido en public/index.html con id="root"
 */
const root = ReactDOM.createRoot(document.getElementById('root'));

/**
 * Renderizar la aplicación
 * 
 * React.StrictMode es un componente auxiliar que:
 * - Identifica componentes con ciclos de vida inseguros
 * - Advierte sobre el uso de APIs obsoletas
 * - Detecta efectos secundarios inesperados
 * 
 * Solo funciona en modo desarrollo, no afecta producción
 */
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/**
 * Nota: Si quieres medir el rendimiento de tu aplicación,
 * puedes pasar una función para registrar resultados:
 * 
 * reportWebVitals(console.log)
 * 
 * o enviar a un endpoint de analíticas.
 * Más información: https://bit.ly/CRA-vitals
 */