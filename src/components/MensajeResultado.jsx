import React from 'react';

/**
 * Componente MensajeResultado
 * 
 * Este componente muestra mensajes de éxito o error al usuario
 * después de realizar una acción (como registrar un usuario)
 * 
 * Props:
 * @param {string} tipo - Tipo de mensaje: 'success' o 'error'
 * @param {string} mensaje - Texto del mensaje a mostrar
 * @param {Function} onCerrar - Función callback que se ejecuta al cerrar el mensaje
 * 
 * Ejemplo de uso:
 * <MensajeResultado 
 *   tipo="success" 
 *   mensaje="Usuario registrado exitosamente"
 *   onCerrar={() => console.log('Mensaje cerrado')}
 * />
 */
const MensajeResultado = ({ tipo, mensaje, onCerrar }) => {
  
  // Si no hay mensaje, no renderizar nada (early return)
  if (!mensaje) return null;

  return (
    // Overlay con fondo semi-transparente
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    }}>
      {/* Contenedor del mensaje */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        maxWidth: '400px',
        width: '90%',
        textAlign: 'center'
      }}>
        {/* Título del mensaje con icono */}
        <h3 style={{
          color: tipo === 'success' ? '#155724' : '#721c24',
          marginBottom: '15px',
          fontSize: '1.5rem'
        }}>
          {tipo === 'success' ? '✓ Éxito' : '✗ Error'}
        </h3>

        {/* Texto del mensaje */}
        <p style={{
          color: '#333',
          marginBottom: '20px',
          fontSize: '1rem'
        }}>
          {mensaje}
        </p>

        {/* Botón para cerrar el mensaje */}
        <button
          onClick={onCerrar}
          style={{
            backgroundColor: tipo === 'success' ? '#28a745' : '#dc3545',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '1rem',
            transition: 'background-color 0.3s ease'
          }}
          onMouseOver={(e) => e.target.style.opacity = '0.8'}
          onMouseOut={(e) => e.target.style.opacity = '1'}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default MensajeResultado;