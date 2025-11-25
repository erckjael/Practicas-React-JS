/**
 * Servicio para gestionar las operaciones relacionadas con usuarios
 * Este archivo centraliza todas las peticiones HTTP al backend
 * Utiliza Fetch API para comunicarse con los servlets Java
 */

// URL base del backend - Ajustar según tu configuración de NetBeans
const API_BASE_URL = 'http://localhost:8080/forms';

/**
 * Función para obtener todos los roles disponibles desde la base de datos
 * 
 * @returns {Promise<Array>} Promesa que resuelve con un array de roles
 * @throws {Error} Si hay un error en la petición HTTP
 * 
 * Ejemplo de uso:
 * const roles = await obtenerRoles();
 * console.log(roles); // [{ id: 1, nombre_rol: "Administrador" }, ...]
 */
export const obtenerRoles = async () => {
  try {
    // Realizar petición GET al servlet ObtenerRoles
    const response = await fetch(`${API_BASE_URL}/ObtenerRoles`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    // Verificar si la respuesta fue exitosa
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    // Convertir la respuesta a JSON
    const data = await response.json();
    return data;

  } catch (error) {
    // Registrar el error en la consola para debugging
    console.error('Error al obtener roles:', error);
    throw error; // Re-lanzar el error para manejarlo en el componente
  }
};

/**
 * Función para registrar un nuevo usuario en el sistema
 * Envía los datos del formulario al servlet RecibeDatos mediante POST
 * 
 * @param {Object} usuario - Objeto con los datos del usuario
 * @param {string} usuario.nombres - Nombres del usuario
 * @param {string} usuario.apellidos - Apellidos del usuario
 * @param {string} usuario.correo - Correo electrónico del usuario
 * @param {string} usuario.contrasena - Contraseña del usuario
 * @param {number} usuario.rol_id - ID del rol seleccionado
 * 
 * @returns {Promise<Object>} Promesa que resuelve con la respuesta del servidor
 * @throws {Error} Si hay un error en la petición HTTP
 * 
 * Ejemplo de uso:
 * const nuevoUsuario = {
 *   nombres: "Juan",
 *   apellidos: "Pérez",
 *   correo: "juan@example.com",
 *   contrasena: "123456",
 *   rol_id: 2
 * };
 * const resultado = await registrarUsuario(nuevoUsuario);
 */
export const registrarUsuario = async (usuario) => {
  try {
    // Crear FormData para enviar los datos como formulario
    // Esto es compatible con el servlet que espera application/x-www-form-urlencoded
    const formData = new URLSearchParams();
    formData.append('nombres', usuario.nombres);
    formData.append('apellidos', usuario.apellidos);
    formData.append('correo', usuario.correo);
    formData.append('contrasena', usuario.contrasena);
    formData.append('rol_id', usuario.rol_id);

    // Realizar petición POST al servlet RecibeDatos
    const response = await fetch(`${API_BASE_URL}/RecibeDatos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString()
    });

    // Verificar si la respuesta fue exitosa
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    // Obtener la respuesta como texto (el servlet devuelve HTML)
    const resultado = await response.text();
    
    // Verificar si hubo un error SQL (como correo duplicado)
    if (resultado.includes('Error SQL') || resultado.includes('Duplicate entry')) {
      throw new Error('El correo electrónico ya está registrado');
    }

    return {
      success: true,
      mensaje: 'Usuario registrado exitosamente',
      data: resultado
    };

  } catch (error) {
    // Registrar el error en la consola para debugging
    console.error('Error al registrar usuario:', error);
    throw error; // Re-lanzar el error para manejarlo en el componente
  }
};