/**
 * Configuración de Particles.js para el efecto de fondo animado
 * Este archivo contiene todos los parámetros visuales de las partículas
 * que se mostrarán en el fondo de la aplicación
 */

const particlesConfig = {
  particles: {
    // Configuración del número de partículas
    number: {
      value: 200, // Cantidad total de partículas en pantalla
      density: {
        enable: true, // Habilitar densidad adaptativa
        value_area: 900 // Área de referencia para calcular densidad
      }
    },
    
    // Color de las partículas
    color: {
      value: "#b61924" // Color rojo característico de InvenSys
    },
    
    // Forma de las partículas
    shape: {
      type: "circle", // Tipo de forma: círculo
      stroke: {
        width: 0, // Sin borde
        color: "#000000"
      }
    },
    
    // Opacidad de las partículas
    opacity: {
      value: 0.5, // Opacidad al 50%
      random: false, // No usar opacidad aleatoria
      anim: {
        enable: false // Sin animación de opacidad
      }
    },
    
    // Tamaño de las partículas
    size: {
      value: 2, // Tamaño base de 2px
      random: true, // Tamaños variados
      anim: {
        enable: false // Sin animación de tamaño
      }
    },
    
    // Líneas que conectan las partículas
    line_linked: {
      enable: true, // Habilitar líneas de conexión
      distance: 150, // Distancia máxima para conectar partículas
      color: "#b61924", // Color de las líneas
      opacity: 0.4, // Opacidad de las líneas
      width: 1 // Grosor de las líneas
    },
    
    // Movimiento de las partículas
    move: {
      enable: true, // Habilitar movimiento
      speed: 6, // Velocidad del movimiento
      direction: "none", // Sin dirección específica
      random: false, // Movimiento no aleatorio
      straight: false, // Movimiento no rectilíneo
      out_mode: "out", // Comportamiento al salir del canvas
      bounce: false // Sin rebote en los bordes
    }
  },
  
  // Configuración de interactividad con el usuario
  interactivity: {
    detect_on: "canvas", // Detectar eventos en el canvas
    events: {
      onhover: {
        enable: false // Desactivar efecto hover
      },
      onclick: {
        enable: true, // Activar efecto al hacer clic
        mode: "push" // Agregar partículas al hacer clic
      },
      resize: true // Adaptar al cambiar tamaño de ventana
    },
    modes: {
      push: {
        particles_nb: 4 // Agregar 4 partículas por clic
      },
      remove: {
        particles_nb: 2 // Remover 2 partículas
      }
    }
  },
  
  retina_detect: true // Detectar pantallas retina para mejor calidad
};

export default particlesConfig;