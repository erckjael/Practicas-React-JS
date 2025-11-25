# InvenSys - Sistema de Registro de Usuarios con React JS

## 📋 Información del Proyecto

- **Nombre:** Sistema de Registro de Usuarios - InvenSys
- **Tecnología:** React JS + Java Servlets + MySQL
- **Componente:** Desarrollo de Frontend con React JS
- **Evidencia:** GA7-220501096-AA4-EV03

## 👨‍💻 Autor

**Nombre:** Erckjael salazar  
**Programa:** Analisis y desarrollo web 
**Centro de Formación:** SENA  
**Fecha:** Noviembre 2025

## 🚀 Descripción

Aplicación web desarrollada en React JS que permite el registro de usuarios para el sistema de gestión de inventario InvenSys. La aplicación se conecta a un backend Java (Servlets) y almacena los datos en una base de datos MySQL.

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React JS 18** - Librería de JavaScript para construir interfaces de usuario
- **React Hooks** - useState, useEffect para manejo de estado
- **Fetch API** - Para peticiones HTTP al backend
- **Particles.js** - Efectos visuales de partículas animadas
- **CSS3** - Estilos y diseño responsivo

### Backend
- **Java Servlets** - API REST para gestionar usuarios
- **MySQL** - Base de datos relacional
- **Gson** - Librería para convertir objetos Java a JSON
- **JDBC** - Conexión a base de datos

## 📁 Estructura del Proyecto
```
invensys-registro/
├── public/
│   └── index.html              # HTML principal
├── src/
│   ├── assets/
│   │   ├── css/
│   │   │   └── registro.css    # Estilos del formulario
│   │   └── img/                # Imágenes del proyecto
│   ├── components/
│   │   ├── RegistroUsuario.jsx # Componente principal
│   │   └── MensajeResultado.jsx # Componente de mensajes
│   ├── services/
│   │   └── usuarioService.js   # Servicios HTTP
│   ├── config/
│   │   └── particlesConfig.js  # Configuración particles.js
│   ├── App.js                  # Componente raíz
│   ├── App.css
│   ├── index.js                # Punto de entrada
│   └── index.css
├── package.json
└── README.md
```

## 💾 Base de Datos

### Tabla: roles
```sql
CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_rol VARCHAR(50) NOT NULL
);

INSERT INTO roles (nombre_rol) VALUES 
('Administrador'),
('Usuario');
```

### Tabla: usuarios
```sql
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo_electronico VARCHAR(150) NOT NULL UNIQUE,
    contrasena VARCHAR(255) NOT NULL,
    rol_id INT,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (rol_id) REFERENCES roles(id)
);
```

## 🔧 Instalación y Configuración

### Requisitos Previos
- Node.js v14.0.0 o superior
- npm v5.6 o superior
- NetBeans IDE
- MySQL Server
- Navegador web moderno

### Pasos de Instalación

1. **Clonar el repositorio:**
```bash
git clone https://github.com/[TuUsuario]/Practicas-React-JS.git
cd Practicas-React-JS/invensys-registro
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Configurar la base de datos:**
- Crear base de datos `inventario` en MySQL
- Ejecutar los scripts SQL de las tablas `roles` y `usuarios`
- Insertar datos iniciales en la tabla `roles`

4. **Configurar el backend:**
- Abrir proyecto NetBeans
- Verificar que el conector MySQL esté agregado
- Agregar librería Gson
- Verificar que `ConexionBD.java` tenga los datos correctos
- Ejecutar el proyecto (debe estar en http://localhost:8080/forms)

5. **Configurar URL del API (si es necesario):**
- Editar `src/services/usuarioService.js`
- Ajustar la constante `API_BASE_URL`

6. **Ejecutar la aplicación:**
```bash
npm start
```

La aplicación se abrirá en `http://localhost:3000`

## ✨ Funcionalidades

### Formulario de Registro
- ✅ Validación en tiempo real de campos
- ✅ Nombres (mínimo 2 caracteres)
- ✅ Apellidos (mínimo 2 caracteres)
- ✅ Correo electrónico (formato válido)
- ✅ Contraseña (mínimo 6 caracteres)
- ✅ Selección de rol (cargado desde BD)

### Características Visuales
- ✅ Efecto de partículas animadas en el fondo
- ✅ Diseño responsivo (móvil, tablet, desktop)
- ✅ Mensajes de éxito/error
- ✅ Retroalimentación visual en validaciones
- ✅ Botón con estado de carga

### Backend (Servlets)
- ✅ `ObtenerRoles` - GET - Devuelve roles en JSON
- ✅ `RecibeDatos` - POST - Registra usuario
- ✅ Configuración CORS para comunicación con React
- ✅ Manejo de errores (correo duplicado, etc.)

## 🎯 Conceptos de React Aplicados

### 1. Componentes Funcionales
```javascript
const RegistroUsuario = () => {
  // Lógica del componente
  return (<div>...</div>);
};
```

### 2. React Hooks

**useState** - Manejo de estado:
```javascript
const [formData, setFormData] = useState({
  nombres: '',
  apellidos: '',
  correo: '',
  contrasena: '',
  rol_id: ''
});
```

**useEffect** - Efectos secundarios:
```javascript
useEffect(() => {
  cargarRoles(); // Se ejecuta al montar el componente
}, []);
```

### 3. Props
```javascript
<MensajeResultado 
  tipo={mensaje.tipo}
  mensaje={mensaje.texto}
  onCerrar={cerrarMensaje}
/>
```

### 4. Eventos
```javascript
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};
```

### 5. Renderizado Condicional
```javascript
{errores.nombres && (
  <small className="error-message">{errores.nombres}</small>
)}
```

### 6. Listas y Keys
```javascript
{roles.map((rol) => (
  <option key={rol.id} value={rol.id}>
    {rol.nombre_rol}
  </option>
))}
```

## 🔄 Ciclo de Vida del Componente
```
1. Montaje (Mount)
   └── useEffect(() => { cargarRoles() }, [])
   
2. Actualización (Update)
   └── Usuario escribe → handleChange → setFormData → Re-render
   
3. Desmontaje (Unmount)
   └── Componente se destruye
```

## 📡 Flujo de Datos
```
1. Usuario llena formulario
2. handleSubmit valida datos
3. usuarioService.registrarUsuario() → Fetch API
4. Servlet RecibeDatos procesa petición
5. INSERT en base de datos MySQL
6. Respuesta al frontend
7. Mostrar mensaje de éxito/error
8. Limpiar formulario
```

## 🐛 Solución de Problemas

### Error de CORS
```
Access to fetch at 'http://localhost:8080/forms/...' from origin 
'http://localhost:3000' has been blocked by CORS policy
```
**Solución:** Verificar que los servlets tengan configurados los headers CORS.

### No se cargan los roles
**Solución:** 
1. Verificar que el servlet ObtenerRoles esté corriendo
2. Abrir http://localhost:8080/forms/ObtenerRoles en el navegador
3. Verificar que devuelva JSON

### Error al registrar usuario
**Solución:**
1. Verificar conexión a base de datos
2. Revisar consola de NetBeans
3. Verificar que la tabla usuarios exista

## 📚 Estándares de Codificación Aplicados

✅ **Nombres descriptivos** de variables y funciones  
✅ **Comentarios explicativos** en cada sección del código  
✅ **Indentación consistente** (2 espacios)  
✅ **Estructura modular** (componentes separados)  
✅ **Manejo de errores** con try-catch  
✅ **Validaciones** en frontend y backend  
✅ **Separación de responsabilidades** (servicios, componentes, estilos)  

## 📸 Capturas de Pantalla

![Formulario de Registro](screenshots/formulario.png)
![Validaciones](screenshots/validaciones.png)
![Mensaje de Éxito](screenshots/exito.png)

## 📦 Comandos Útiles
```bash
# Iniciar servidor de desarrollo
npm start

# Compilar para producción
npm run build

# Ejecutar tests
npm test

# Ver estructura de carpetas
tree /f
```

## 🔗 Enlaces

- **Repositorio GitHub:** https://github.com/[TuUsuario]/Practicas-React-JS
- **Documentación React:** https://react.dev/
- **Particles.js:** https://vincentgarreau.com/particles.js/

## 📝 Notas del Desarrollador

Este proyecto fue desarrollado como evidencia del componente formativo "Desarrollo de Frontend con React JS" del SENA. Se aplicaron los conceptos aprendidos sobre:

- Componentes y JSX
- Hooks (useState, useEffect)
- Manejo de eventos
- Peticiones HTTP
- Validación de formularios
- Integración frontend-backend
- Control de versiones con Git

## 📄 Licencia

Este proyecto es parte de una actividad académica del SENA.

---

**Desarrollado con ❤️ para el SENA - 2025**