/**
 * Componente RegistroUsuario
 * 
 * Este es el componente principal que maneja el formulario de registro de usuarios
 * Utiliza React Hooks para manejar el estado y los efectos secundarios
 * 
 * Características principales:
 * - Formulario controlado con useState
 * - Carga dinámica de roles desde la base de datos
 * - Validaciones en tiempo real
 * - Integración con particles.js para efectos visuales
 * - Conexión con el backend mediante fetch API
 */

import React, { useState, useEffect } from 'react';
import { obtenerRoles, registrarUsuario } from '../services/usuarioService';
import MensajeResultado from './MensajeResultado';
import '../assets/css/registro.css';

// Importar particles.js desde CDN mediante script en index.html
// La librería estará disponible globalmente como window.particlesJS

const RegistroUsuario = () => {
  
  /**
   * useState Hook - Manejo del estado del formulario
   * 
   * formData almacena todos los valores de los campos del formulario
   * Se inicializa con strings vacíos para cada campo
   */
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    correo: '',
    contrasena: '',
    rol_id: ''
  });

  /**
   * useState Hook - Lista de roles
   * 
   * Almacena los roles obtenidos desde la base de datos
   * Se inicializa como array vacío y se llena con useEffect
   */
  const [roles, setRoles] = useState([]);

  /**
   * useState Hook - Estado de carga
   * 
   * Indica si hay una operación asíncrona en progreso
   * Útil para deshabilitar el botón de envío y mostrar feedback
   */
  const [cargando, setCargando] = useState(false);

  /**
   * useState Hook - Mensajes de resultado
   * 
   * Almacena el tipo y texto del mensaje a mostrar al usuario
   * tipo: 'success' o 'error'
   * texto: mensaje descriptivo
   */
  const [mensaje, setMensaje] = useState({
    tipo: '',
    texto: ''
  });

  /**
   * useState Hook - Errores de validación
   * 
   * Almacena los mensajes de error para cada campo del formulario
   * Se actualiza cuando hay errores de validación
   * Ejemplo: { nombres: 'El nombre es obligatorio', correo: 'Correo inválido' }
   */
  const [errores, setErrores] = useState({});

  /**
   * useEffect Hook - Efecto de montaje del componente
   * 
   * Se ejecuta UNA SOLA VEZ cuando el componente se monta en el DOM
   * El array vacío [] como segundo parámetro indica que no tiene dependencias
   * 
   * Propósito:
   * 1. Cargar los roles desde la base de datos
   * 2. Inicializar particles.js para el fondo animado
   */
  useEffect(() => {
    // Llamar a la función que carga los roles
    cargarRoles();
    
    // Inicializar particles.js solo si la librería está disponible
    if (window.particlesJS) {
      window.particlesJS('particles-js', {
        particles: {
          number: { value: 200, density: { enable: true, value_area: 900 } },
          color: { value: "#b61924" },
          shape: { type: "circle" },
          opacity: { value: 0.5 },
          size: { value: 2, random: true },
          line_linked: {
            enable: true,
            distance: 150,
            color: "#b61924",
            opacity: 0.4,
            width: 1
          },
          move: {
            enable: true,
            speed: 6,
            direction: "none",
            random: false,
            out_mode: "out"
          }
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: { enable: false },
            onclick: { enable: true, mode: "push" },
            resize: true
          },
          modes: {
            push: { particles_nb: 4 },
            remove: { particles_nb: 2 }
          }
        },
        retina_detect: true
      });
    }
  }, []); // Array vacío = ejecutar solo una vez al montar

  /**
   * Función asíncrona para cargar los roles desde el backend
   * 
   * Utiliza el servicio usuarioService para obtener los datos
   * Maneja errores mostrando un mensaje al usuario
   */
  const cargarRoles = async () => {
    try {
      // Llamar al servicio que hace la petición HTTP
      const rolesObtenidos = await obtenerRoles();
      
      // Actualizar el estado con los roles obtenidos
      setRoles(rolesObtenidos);
      
      console.log('Roles cargados:', rolesObtenidos); // Debug
      
    } catch (error) {
      // Si hay error, mostrar mensaje al usuario
      console.error('Error al cargar roles:', error);
      
      setMensaje({
        tipo: 'error',
        texto: 'No se pudieron cargar los roles. Por favor, recarga la página.'
      });
    }
  };

  /**
   * Manejador de cambios en los campos del formulario
   * 
   * Se ejecuta cada vez que el usuario escribe en un campo
   * Actualiza el estado formData con el nuevo valor
   * 
   * @param {Event} e - Evento del input que disparó el cambio
   */
  const handleChange = (e) => {
    // Extraer el nombre y valor del campo que cambió
    const { name, value } = e.target;
    
    // Actualizar el estado formData
    // Usamos spread operator (...) para mantener los otros campos
    setFormData({
      ...formData,        // Mantener los valores actuales
      [name]: value       // Actualizar solo el campo que cambió
    });

    // Si el campo tenía un error, limpiarlo al empezar a escribir
    if (errores[name]) {
      setErrores({
        ...errores,
        [name]: ''  // Limpiar el error de este campo
      });
    }
  };

  /**
   * Función de validación del formulario
   * 
   * Valida todos los campos según reglas de negocio
   * Retorna true si todo es válido, false si hay errores
   * 
   * @returns {boolean} - true si el formulario es válido
   */
  const validarFormulario = () => {
    // Objeto para almacenar los nuevos errores
    const nuevosErrores = {};

    // Validación: Nombres
    // - No debe estar vacío
    // - Debe tener al menos 2 caracteres
    if (!formData.nombres.trim()) {
      nuevosErrores.nombres = 'El nombre es obligatorio';
    } else if (formData.nombres.trim().length < 2) {
      nuevosErrores.nombres = 'El nombre debe tener al menos 2 caracteres';
    }

    // Validación: Apellidos
    // - No debe estar vacío
    // - Debe tener al menos 2 caracteres
    if (!formData.apellidos.trim()) {
      nuevosErrores.apellidos = 'Los apellidos son obligatorios';
    } else if (formData.apellidos.trim().length < 2) {
      nuevosErrores.apellidos = 'Los apellidos deben tener al menos 2 caracteres';
    }

    // Validación: Correo electrónico
    // - No debe estar vacío
    // - Debe cumplir con el formato de email (regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.correo.trim()) {
      nuevosErrores.correo = 'El correo es obligatorio';
    } else if (!emailRegex.test(formData.correo)) {
      nuevosErrores.correo = 'El correo no es válido';
    }

    // Validación: Contraseña
    // - No debe estar vacía
    // - Debe tener al menos 6 caracteres (por seguridad)
    if (!formData.contrasena) {
      nuevosErrores.contrasena = 'La contraseña es obligatoria';
    } else if (formData.contrasena.length < 6) {
      nuevosErrores.contrasena = 'La contraseña debe tener al menos 6 caracteres';
    }

    // Validación: Rol
    // - Debe seleccionar un rol
    if (!formData.rol_id) {
      nuevosErrores.rol_id = 'Debe seleccionar un rol';
    }

    // Actualizar el estado de errores
    setErrores(nuevosErrores);

    // Retornar true si no hay errores (objeto vacío)
    // Object.keys() devuelve un array con las claves del objeto
    return Object.keys(nuevosErrores).length === 0;
  };

  /**
   * Manejador del envío del formulario
   * 
   * Se ejecuta cuando el usuario hace clic en "Registrarse"
   * Previene el comportamiento por defecto (recargar página)
   * Valida los datos y los envía al backend
   * 
   * @param {Event} e - Evento del formulario
   */
  const handleSubmit = async (e) => {
    // Prevenir que el formulario recargue la página
    e.preventDefault();

    // Validar el formulario antes de enviar
    if (!validarFormulario()) {
      console.log('Formulario con errores:', errores);
      return; // Detener ejecución si hay errores
    }

    // Indicar que está cargando (deshabilitar botón)
    setCargando(true);

    try {
      // Enviar datos al backend
      console.log('Enviando datos:', formData);
      const resultado = await registrarUsuario(formData);

      // Si llegamos aquí, el registro fue exitoso
      console.log('Registro exitoso:', resultado);

      // Mostrar mensaje de éxito
      setMensaje({
        tipo: 'success',
        texto: `Usuario ${formData.nombres} ${formData.apellidos} registrado exitosamente`
      });

      // Limpiar el formulario
      setFormData({
        nombres: '',
        apellidos: '',
        correo: '',
        contrasena: '',
        rol_id: ''
      });

      // Limpiar errores
      setErrores({});

    } catch (error) {
      // Si hubo un error, mostrarlo al usuario
      console.error('Error al registrar:', error);

      setMensaje({
        tipo: 'error',
        texto: error.message || 'Error al registrar el usuario. Por favor, intente nuevamente.'
      });

    } finally {
      // Siempre ejecutar esto, haya éxito o error
      // Quitar el estado de carga
      setCargando(false);
    }
  };

  /**
   * Función para cerrar el mensaje de resultado
   * Se pasa como prop al componente MensajeResultado
   */
  const cerrarMensaje = () => {
    setMensaje({ tipo: '', texto: '' });
  };

  /**
   * Renderizado del componente
   * 
   * JSX - JavaScript XML
   * Mezcla de JavaScript y HTML que React transforma en elementos del DOM
   */
  return (
    <div className="registro-container">
      {/* Contenedor para las partículas de fondo */}
      <div id="particles-js"></div>

      {/* Contenedor principal con dos secciones */}
      <div className="container">
        
        {/* SECCIÓN IZQUIERDA: Formulario */}
        <div className="form-section">
          <div className="register-container">
            
            {/* Logo de InvenSys */}
            <img 
              src={require('../assets/img/logo-invensys.png')}
              alt="Logo InvenSys" 
              className="register-logo" 
            />
            
            {/* Título del formulario */}
            <h2 className="register-title">Registro De Usuario</h2>

            {/* Formulario - onSubmit llama a handleSubmit */}
            <form onSubmit={handleSubmit}>
              
              {/* Campo: Nombres */}
              <div className="form-group">
                <label htmlFor="nombres">Nombres:</label>
                <input
                  type="text"
                  id="nombres"
                  name="nombres"
                  value={formData.nombres}
                  onChange={handleChange}
                  placeholder="Juan Carlos"
                  className={errores.nombres ? 'input-error' : ''}
                />
                {/* Mostrar error si existe */}
                {errores.nombres && (
                  <small className="error-message">{errores.nombres}</small>
                )}
              </div>

              {/* Campo: Apellidos */}
              <div className="form-group">
                <label htmlFor="apellidos">Apellidos:</label>
                <input
                  type="text"
                  id="apellidos"
                  name="apellidos"
                  value={formData.apellidos}
                  onChange={handleChange}
                  placeholder="Pérez Rodríguez"
                  className={errores.apellidos ? 'input-error' : ''}
                />
                {errores.apellidos && (
                  <small className="error-message">{errores.apellidos}</small>
                )}
              </div>

              {/* Campo: Correo electrónico */}
              <div className="form-group">
                <label htmlFor="correo">Correo electrónico:</label>
                <input
                  type="email"
                  id="correo"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  placeholder="example@example.com"
                  className={errores.correo ? 'input-error' : ''}
                />
                {errores.correo && (
                  <small className="error-message">{errores.correo}</small>
                )}
              </div>

              {/* Campo: Contraseña */}
              <div className="form-group">
                <label htmlFor="contrasena">Contraseña:</label>
                <input
                  type="password"
                  id="contrasena"
                  name="contrasena"
                  value={formData.contrasena}
                  onChange={handleChange}
                  placeholder="Mínimo 6 caracteres"
                  className={errores.contrasena ? 'input-error' : ''}
                />
                {errores.contrasena && (
                  <small className="error-message">{errores.contrasena}</small>
                )}
              </div>

              {/* Campo: Rol (Select dinámico) */}
              <div className="form-group">
                <label htmlFor="rol_id">Rol:</label>
                <select
                  id="rol_id"
                  name="rol_id"
                  value={formData.rol_id}
                  onChange={handleChange}
                  className={errores.rol_id ? 'input-error' : ''}
                >
                  <option value="">Seleccione un rol</option>
                  {/* Mapear el array de roles para crear las opciones */}
                  {/* map() itera sobre cada rol y crea un <option> */}
                  {roles.map((rol) => (
                    <option key={rol.id} value={rol.id}>
                      {rol.nombre_rol}
                    </option>
                  ))}
                </select>
                {errores.rol_id && (
                  <small className="error-message">{errores.rol_id}</small>
                )}
              </div>

              {/* Botón de envío */}
              {/* disabled={cargando} deshabilita el botón mientras se procesa */}
              <button 
                type="submit" 
                className="btn-register"
                disabled={cargando}
              >
                {/* Mostrar texto diferente si está cargando */}
                {cargando ? 'Registrando...' : 'Registrarse'}
              </button>
            </form>

            {/* Enlaces adicionales */}
            <div className="login-links">
              <a href="/login">Volver al inicio de sesión</a>
            </div>
          </div>
        </div>

        {/* SECCIÓN DERECHA: Imagen ilustrativa */}
        <div className="image-section">
          <img 
            src={require('../assets/img/inventario-ilustracion.png')}
            alt="Ilustración Inventario" 
          />
        </div>
      </div>

      {/* Componente de mensaje (modal) */}
      {/* Solo se muestra si hay un mensaje */}
      <MensajeResultado
        tipo={mensaje.tipo}
        mensaje={mensaje.texto}
        onCerrar={cerrarMensaje}
      />
    </div>
  );
};

// Exportar el componente para usarlo en otros archivos
export default RegistroUsuario;