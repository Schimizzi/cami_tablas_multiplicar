// ===== ESTADO GLOBAL =====
const Estado = {
  estrellas: parseInt(localStorage.getItem('camila_estrellas') || '0'),
  medallas: JSON.parse(localStorage.getItem('camila_medallas') || '[]'),
  progresoTablas: JSON.parse(localStorage.getItem('camila_progreso') || '{}'),
  rachaActual: 0,
  mejorRachaGlobal: parseInt(localStorage.getItem('camila_mejor_racha') || '0'),

  guardar() {
    localStorage.setItem('camila_estrellas', this.estrellas);
    localStorage.setItem('camila_medallas', JSON.stringify(this.medallas));
    localStorage.setItem('camila_progreso', JSON.stringify(this.progresoTablas));
    localStorage.setItem('camila_mejor_racha', this.mejorRachaGlobal);
  }
};

// ===== MEDALLAS DISPONIBLES =====
const MEDALLAS = [
  { id: 'primera_vez', nombre: '¡Primera Vez!', icono: '🌟', desc: 'Completaste tu primer ejercicio', condicion: () => Estado.estrellas >= 1 },
  { id: 'tabla_dos', nombre: 'Reina del 2', icono: '👑', desc: 'Completaste la tabla del 2', condicion: () => esTablaCompleta(2) },
  { id: 'tabla_cinco', nombre: 'Maestra del 5', icono: '🖐️', desc: 'Completaste la tabla del 5', condicion: () => esTablaCompleta(5) },
  { id: 'cinco_estrellas', nombre: 'Cinco Estrellas', icono: '⭐', desc: 'Ganaste 5 estrellas en un quiz', condicion: () => Estado.estrellas >= 5 },
  { id: 'diez_estrellas', nombre: 'Diez Estrellas', icono: '🌟', desc: 'Acumulaste 10 estrellas', condicion: () => Estado.estrellas >= 10 },
  { id: 'veinte_estrellas', nombre: 'Superestrella', icono: '💫', desc: 'Acumulaste 20 estrellas', condicion: () => Estado.estrellas >= 20 },
  { id: 'velocidad_5', nombre: 'Veloz', icono: '⚡', desc: 'Respondiste 5 correctas en velocidad', condicion: () => (localStorage.getItem('camila_mejor_velocidad') || 0) >= 5 },
  { id: 'velocidad_10', nombre: 'Relámpago', icono: '🌩️', desc: 'Respondiste 10 correctas en velocidad', condicion: () => (localStorage.getItem('camila_mejor_velocidad') || 0) >= 10 },
  { id: 'memoria_1', nombre: 'Memoria de Oro', icono: '🧠', desc: 'Completaste el juego de memoria', condicion: () => localStorage.getItem('camila_memorias_completadas') === 'true' },
  { id: 'todas_tablas', nombre: 'Campeona Total', icono: '🏆', desc: '¡Completaste TODAS las tablas!', condicion: () => [2,3,4,5,6,7,8,9].every(n => esTablaCompleta(n)) },
  { id: 'racha_10', nombre: 'Imparable', icono: '🔥', desc: 'Racha de 10 respuestas correctas', condicion: () => Estado.mejorRachaGlobal >= 10 },
  { id: 'racha_20', nombre: 'Imparable+', icono: '💥', desc: 'Racha de 20 respuestas correctas', condicion: () => Estado.mejorRachaGlobal >= 20 },
];

function esTablaCompleta(num) {
  const p = Estado.progresoTablas[num] || {};
  return (p.aciertos || 0) >= 10 && (p.totalIntentos || 0) >= 10;
}

// ===== MENSAJES MOTIVACIONALES =====
const MENSAJES_CORRECTO = [
  '¡Excelente, Camila! 🎉',
  '¡Muy bien, lo hiciste genial! ✨',
  '¡Súper! ¡Eres increíble! 💪',
  '¡Correcto! ¡Zorro está orgulloso de vos! 🦊',
  '¡Bravo! ¡Seguí así! 🌈',
  '¡Fantástico! ¡Eres una campeona! 👏',
  '¡Genial, geniaaaal! 🎊',
  '¡Wow! ¡Qué大脑! 🧠✨',
  '¡Perfecto! ¡No hay quien te pare! 🚀',
  '¡Así se hace! ¡Eres la mejor! 💖'
];

const MENSajes_INCORRECTO = [
  '¡Casi! La respuesta es {respuesta}. ¡La próxima lo lográs! 💪',
  'No te preocupes, ¡se aprende equivocándose! La respuesta era {respuesta} 🌟',
  '¡Ups! Pero no pasa nada. Era {respuesta}. ¡Seguí intentando! 😊',
  '¡Casi casi! La correcta es {respuesta}. ¡Vas muy bien! ✨',
  'No te frustres, ¡esto es parte de aprender! Era {respuesta} 🌈'
];

function mensajeAleatorio(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// ===== NAVEGACIÓN =====
function mostrarPantalla(id) {
  document.querySelectorAll('.pantalla').forEach(p => p.classList.remove('activa'));
  const pantalla = document.getElementById(id);
  if (pantalla) {
    pantalla.classList.add('activa');
  }
}

// ===== ACTUALIZAR UI DEL MENÚ =====
function actualizarMenu() {
  document.getElementById('estrellas-total').textContent = Estado.estrellas;
  
  const medallasDesbloqueadas = MEDALLAS.filter(m => m.condicion());
  document.getElementById('medallas-total').textContent = medallasDesbloqueadas.length;
  document.getElementById('racha-actual').textContent = Estado.rachaActual;

  // Progreso de tablas
  const contenedorTablas = document.getElementById('tablas-progreso');
  contenedorTablas.innerHTML = '';
  for (let i = 2; i <= 9; i++) {
    const p = Estado.progresoTablas[i] || {};
    const completada = esTablaCompleta(i);
    const porcentaje = Math.min(100, ((p.aciertos || 0) / 10) * 100);
    
    contenedorTablas.innerHTML += `
      <div class="tabla-progreso-item ${completada ? 'completada' : ''}">
        ${completada ? '<span class="tabla-check">✅</span>' : ''}
        <div class="tabla-numero">${i}</div>
        <div class="tabla-barra"><div class="tabla-barra-relleno" style="width:${porcentaje}%"></div></div>
      </div>
    `;
  }

  // Medallas
  const contenedorMedallas = document.getElementById('medallas-display');
  contenedorMedallas.innerHTML = '';
  MEDALLAS.forEach(m => {
    const desbloqueada = m.condicion();
    if (desbloqueada && !Estado.medallas.includes(m.id)) {
      Estado.medallas.push(m.id);
      Estado.guardar();
      mostrarModalMedalla(m);
    }
    contenedorMedallas.innerHTML += `
      <div class="medalla-item ${desbloqueada ? 'desbloqueada' : ''}">
        <span class="medalla-icono">${m.icono}</span>
        <span class="medalla-nombre">${m.nombre}</span>
      </div>
    `;
  });
}

// ===== CREAR SELECTOR DE TABLAS =====
function crearSelectorTablas(contenedorId, callback, multiSelect = false) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = '';
  
  for (let i = 2; i <= 9; i++) {
    const btn = document.createElement('button');
    btn.className = 'tabla-btn';
    btn.textContent = i;
    btn.addEventListener('click', () => {
      if (multiSelect) {
        // Multi-select: toggle individual buttons
        btn.classList.toggle('seleccionada');
      } else {
        // Single select: only one at a time
        contenedor.querySelectorAll('.tabla-btn').forEach(b => b.classList.remove('seleccionada'));
        btn.classList.add('seleccionada');
      }
      if (callback) callback(i);
    });
    contenedor.appendChild(btn);
  }
}

// ===== CONFETTI =====
function lanzarConfetti() {
  const overlay = document.getElementById('confetti-overlay');
  overlay.classList.remove('oculto');
  overlay.innerHTML = '';
  
  const colores = ['#f5576c', '#43e97b', '#38f9d7', '#f093fb', '#ffecd2', '#8ec5fc', '#ffd700'];
  
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.backgroundColor = colores[Math.floor(Math.random() * colores.length)];
    piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
    piece.style.animationDelay = Math.random() * 1.5 + 's';
    piece.style.width = (Math.random() * 10 + 6) + 'px';
    piece.style.height = (Math.random() * 10 + 6) + 'px';
    overlay.appendChild(piece);
  }
  
  setTimeout(() => {
    overlay.classList.add('oculto');
    overlay.innerHTML = '';
  }, 5000);
}

// ===== ESTRELLA FLOTANTE =====
function crearEstrellaFlotante(x, y) {
  const estrella = document.createElement('div');
  estrella.className = 'estrella-flotante';
  estrella.textContent = '⭐';
  estrella.style.left = x + 'px';
  estrella.style.top = y + 'px';
  document.body.appendChild(estrella);
  setTimeout(() => estrella.remove(), 1500);
}

// ===== MODAL DE MEDALLA =====
function mostrarModalMedalla(medalla) {
  const modal = document.getElementById('modal-medalla');
  document.getElementById('medalla-icono').textContent = medalla.icono;
  document.getElementById('medalla-titulo').textContent = '¡Nueva Medalla!';
  document.getElementById('medalla-nombre').innerHTML = `<strong>${medalla.nombre}</strong><br>${medalla.desc}`;
  modal.classList.remove('oculto');
}

document.getElementById('btn-cerrar-medalla')?.addEventListener('click', () => {
  document.getElementById('modal-medalla').classList.add('oculto');
});

// ===== SISTEMA DE PROGRESO =====
function registrarAcierto(tabla) {
  if (!Estado.progresoTablas[tabla]) {
    Estado.progresoTablas[tabla] = { aciertos: 0, totalIntentos: 0 };
  }
  Estado.progresoTablas[tabla].aciertos++;
  Estado.progresoTablas[tabla].totalIntentos++;
  
  // Verificar si completó la tabla (10 aciertos)
  if (Estado.progresoTablas[tabla].aciertos === 10 && esTablaCompleta(tabla)) {
    lanzarConfetti();
  }
}

function registrarFallo(tabla) {
  if (!Estado.progresoTablas[tabla]) {
    Estado.progresoTablas[tabla] = { aciertos: 0, totalIntentos: 0 };
  }
  Estado.progresoTablas[tabla].totalIntentos++;
}

function sumarEstrellas(cantidad) {
  Estado.estrellas += cantidad;
  Estado.guardar();
  
  // Crear estrellas flotantes
  for (let i = 0; i < cantidad; i++) {
    setTimeout(() => {
      crearEstrellaFlotante(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.5 + 100
      );
    }, i * 200);
  }
}

function actualizarRacha(esCorrecto) {
  if (esCorrecto) {
    Estado.rachaActual++;
    if (Estado.rachaActual > Estado.mejorRachaGlobal) {
      Estado.mejorRachaGlobal = Estado.rachaActual;
    }
  } else {
    Estado.rachaActual = 0;
  }
  Estado.guardar();
}

// ===== MODO PRÁCTICA =====
let practicaEstado = { tabla: null, numero: 0, total: 10 };

function iniciarPractica(tabla) {
  practicaEstado.tabla = tabla;
  practicaEstado.numero = 0;
  practicaEstado.total = 10;
  
  document.getElementById('nombre-tabla-actual').textContent = tabla;
  document.getElementById('practica-total').textContent = practicaEstado.total;
  document.getElementById('practica-hechas').textContent = '0';
  
  document.getElementById('selector-tabla-practica').classList.add('oculto');
  document.getElementById('ejercicio-practica').classList.remove('oculto');
  
  generarPreguntaPractica();
}

function generarPreguntaPractica() {
  if (practicaEstado.numero >= practicaEstado.total) {
    // Completó la práctica
    lanzarConfetti();
    document.getElementById('selector-tabla-practica').classList.remove('oculto');
    document.getElementById('ejercicio-practica').classList.add('oculto');
    actualizarMenu();
    return;
  }

  const multiplicador = practicaEstado.numero + 1;
  const resultado = practicaEstado.tabla * multiplicador;
  
  document.getElementById('pregunta-practica').textContent = `${practicaEstado.tabla} × ${multiplicador} = ?`;
  document.getElementById('respuesta-practica').value = '';
  document.getElementById('feedback-practica').classList.add('oculto');
  document.getElementById('respuesta-practica').focus();
}

function verificarPractica() {
  const input = document.getElementById('respuesta-practica');
  const respuesta = parseInt(input.value);
  const multiplicador = practicaEstado.numero + 1;
  const resultadoCorrecto = practicaEstado.tabla * multiplicador;
  
  if (isNaN(respuesta)) return;

  const feedback = document.getElementById('feedback-practica');
  feedback.classList.remove('oculto', 'correcto', 'incorrecto');

  if (respuesta === resultadoCorrecto) {
    feedback.textContent = mensajeAleatorio(MENSAJES_CORRECTO);
    feedback.classList.add('correcto');
    input.classList.add('jump');
    setTimeout(() => input.classList.remove('jump'), 500);
    
    registrarAcierto(practicaEstado.tabla);
    sumarEstrellas(1);
    actualizarRacha(true);
    practicaEstado.numero++;
    document.getElementById('practica-hechas').textContent = practicaEstado.numero;
    
    setTimeout(generarPreguntaPractica, 3500);
  } else {
    feedback.textContent = mensajeAleatorio(MENSajes_INCORRECTO).replace('{respuesta}', resultadoCorrecto);
    feedback.classList.add('incorrecto');
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 400);
    
    registrarFallo(practicaEstado.tabla);
    actualizarRacha(false);
    input.value = '';
    input.focus();
  }
}

// ===== MODO QUIZ =====
let quizEstado = { tablas: [], numero: 0, puntos: 0, preguntas: [] };

function iniciarQuiz(tablas) {
  quizEstado.tablas = tablas;
  quizEstado.numero = 0;
  quizEstado.puntos = 0;
  quizEstado.preguntas = generarPreguntasAleatorias(10);
  
  document.getElementById('quiz-puntos').textContent = '0';
  document.getElementById('resultado-quiz').classList.add('oculto');
  document.getElementById('selector-tabla-quiz').classList.add('oculto');
  document.getElementById('ejercicio-quiz').classList.remove('oculto');
  
  generarPreguntaQuiz();
}

function generarPreguntasAleatorias(cantidad) {
  const preguntas = [];
  for (let i = 0; i < cantidad; i++) {
    const tabla = quizEstado.tablas[Math.floor(Math.random() * quizEstado.tablas.length)];
    const multiplicador = Math.floor(Math.random() * 10) + 1;
    preguntas.push({
      a: tabla,
      b: multiplicador,
      respuesta: tabla * multiplicador
    });
  }
  return preguntas;
}

function generarPreguntaQuiz() {
  if (quizEstado.numero >= quizEstado.preguntas.length) {
    finalizarQuiz();
    return;
  }

  const p = quizEstado.preguntas[quizEstado.numero];
  document.getElementById('pregunta-quiz').textContent = `${p.a} × ${p.b} = ?`;
  document.getElementById('quiz-numero').textContent = quizEstado.numero + 1;
  document.getElementById('respuesta-quiz').value = '';
  document.getElementById('feedback-quiz').classList.add('oculto');
  document.getElementById('respuesta-quiz').focus();
}

function verificarQuiz() {
  const input = document.getElementById('respuesta-quiz');
  const respuesta = parseInt(input.value);
  const p = quizEstado.preguntas[quizEstado.numero];
  
  if (isNaN(respuesta)) return;

  const feedback = document.getElementById('feedback-quiz');
  feedback.classList.remove('oculto', 'correcto', 'incorrecto');

  if (respuesta === p.respuesta) {
    feedback.textContent = mensajeAleatorio(MENSAJES_CORRECTO);
    feedback.classList.add('correcto');
    input.classList.add('jump');
    setTimeout(() => input.classList.remove('jump'), 500);
    
    quizEstado.puntos++;
    document.getElementById('quiz-puntos').textContent = quizEstado.puntos;
    registrarAcierto(p.a);
    actualizarRacha(true);
    quizEstado.numero++;
    
    setTimeout(generarPreguntaQuiz, 3500);
  } else {
    feedback.textContent = mensajeAleatorio(MENSajes_INCORRECTO).replace('{respuesta}', p.respuesta);
    feedback.classList.add('incorrecto');
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 400);
    
    registrarFallo(p.a);
    actualizarRacha(false);
    quizEstado.numero++;
    
    setTimeout(generarPreguntaQuiz, 3500);
  }
}

function finalizarQuiz() {
  document.getElementById('ejercicio-quiz').classList.add('oculto');
  const resultado = document.getElementById('resultado-quiz');
  resultado.classList.remove('oculto');
  
  const estrellasGanadas = quizEstado.puntos;
  sumarEstrellas(estrellasGanadas);

  let titulo, mensaje, estrellasHTML;
  
  if (estrellasGanadas === 10) {
    titulo = '🏆 ¡PERFECTO! 🏆';
    mensaje = '¡Camila, acertaste TODAS las preguntas! ¡Eres una campeona absoluta!';
    estrellasHTML = '⭐'.repeat(5);
    lanzarConfetti();
  } else if (estrellasGanadas >= 8) {
    titulo = '🌟 ¡Increíble! 🌟';
    mensaje = `¡Acertaste ${estrellasGanadas} de 10! ¡Casi perfecta, estás muy cerca!`;
    estrellasHTML = '⭐'.repeat(4);
    lanzarConfetti();
  } else if (estrellasGanadas >= 6) {
    titulo = '👏 ¡Muy bien! 👏';
    mensaje = `Acertaste ${estrellasGanadas} de 10. ¡Seguí practicando y lo vas a lograr!`;
    estrellasHTML = '⭐'.repeat(3);
  } else if (estrellasGanadas >= 4) {
    titulo = '😊 ¡Buen intento!';
    mensaje = `Acertaste ${estrellasGanadas} de 10. ¡No te rindas, cada vez vas mejor!`;
    estrellasHTML = '⭐'.repeat(2);
  } else {
    titulo = '💪 ¡Seguí intentando!';
    mensaje = `Acertaste ${estrellasGanadas} de 10. ¡La práctica hace al maestro! Volvé a intentar.`;
    estrellasHTML = '⭐'.repeat(Math.max(1, Math.floor(estrellasGanadas / 2)));
  }

  document.getElementById('titulo-resultado-quiz').textContent = titulo;
  document.getElementById('mensaje-resultado-quiz').textContent = mensaje;
  document.getElementById('estrellas-resultado').textContent = estrellasHTML;
  document.getElementById('puntos-resultado-quiz').textContent = `+${estrellasGanadas} ⭐`;
  
  actualizarMenu();
}

// ===== MODO VELOCIDAD =====
let velocidadEstado = { tabla: null, timer: null, tiempoRestante: 60, aciertos: 0, racha: 0, mejorRacha: 0 };

function iniciarVelocidad(tabla) {
  velocidadEstado.tabla = tabla;
  velocidadEstado.tiempoRestante = 60;
  velocidadEstado.aciertos = 0;
  velocidadEstado.racha = 0;
  velocidadEstado.mejorRacha = 0;

  document.getElementById('selector-tabla-velocidad').classList.add('oculto');
  document.getElementById('cuenta-regresiva').classList.remove('oculto');
  
  let countdown = 3;
  const countdownEl = document.getElementById('countdown-numero');
  countdownEl.textContent = countdown;

  const countdownInterval = setInterval(() => {
    countdown--;
    if (countdown > 0) {
      countdownEl.textContent = countdown;
    } else if (countdown === 0) {
      countdownEl.textContent = '¡YA!';
    } else {
      clearInterval(countdownInterval);
      document.getElementById('cuenta-regresiva').classList.add('oculto');
      document.getElementById('ejercicio-velocidad').classList.remove('oculto');
      iniciarCuentaRegresiva();
      generarPreguntaVelocidad();
    }
  }, 800);
}

function iniciarCuentaRegresiva() {
  const timerEl = document.getElementById('tiempo-restante');
  
  velocidadEstado.timer = setInterval(() => {
    velocidadEstado.tiempoRestante--;
    timerEl.textContent = velocidadEstado.tiempoRestante;
    
    if (velocidadEstado.tiempoRestante <= 10) {
      timerEl.style.color = '#e84393';
    }
    
    if (velocidadEstado.tiempoRestante <= 0) {
      finalizarVelocidad();
    }
  }, 1000);
}

function generarPreguntaVelocidad() {
  const multiplicador = Math.floor(Math.random() * 10) + 1;
  document.getElementById('pregunta-velocidad').textContent = `${velocidadEstado.tabla} × ${multiplicador} = ?`;
  document.getElementById('respuesta-velocidad').value = '';
  document.getElementById('respuesta-velocidad').focus();
}

function verificarVelocidad() {
  const input = document.getElementById('respuesta-velocidad');
  const respuesta = parseInt(input.value);
  const multiplicador = parseInt(document.getElementById('pregunta-velocidad').textContent.split('×')[1].split('=')[0].trim());
  const resultadoCorrecto = velocidadEstado.tabla * multiplicador;

  if (isNaN(respuesta)) return;

  if (respuesta === resultadoCorrecto) {
    input.classList.add('jump');
    setTimeout(() => input.classList.remove('jump'), 500);
    
    velocidadEstado.aciertos++;
    velocidadEstado.racha++;
    if (velocidadEstado.racha > velocidadEstado.mejorRacha) {
      velocidadEstado.mejorRacha = velocidadEstado.racha;
    }
    
    document.getElementById('velocidad-aciertos').textContent = velocidadEstado.aciertos;
    document.getElementById('mejor-racha-velocidad').textContent = velocidadEstado.mejorRacha;
    
    registrarAcierto(velocidadEstado.tabla);
    actualizarRacha(true);
  } else {
    input.classList.add('shake');
    setTimeout(() => input.classList.remove('shake'), 400);
    actualizarRacha(false);
    velocidadEstado.racha = 0;
  }

  generarPreguntaVelocidad();
}

function finalizarVelocidad() {
  clearInterval(velocidadEstado.timer);
  
  document.getElementById('ejercicio-velocidad').classList.add('oculto');
  const resultado = document.getElementById('resultado-velocidad');
  resultado.classList.remove('oculto');

  // Guardar mejor velocidad
  const mejorVelocidadAnterior = parseInt(localStorage.getItem('camila_mejor_velocidad') || '0');
  if (velocidadEstado.aciertos > mejorVelocidadAnterior) {
    localStorage.setItem('camila_mejor_velocidad', velocidadEstado.aciertos);
  }

  // Estrellas por resultado
  const estrellasGanadas = Math.floor(velocidadEstado.aciertos / 2);
  sumarEstrellas(estrellasGanadas);

  document.getElementById('total-aciertos-velocidad').textContent = velocidadEstado.aciertos;
  document.getElementById('mejor-racha-final-velocidad').textContent = velocidadEstado.mejorRacha;

  let mensaje;
  if (velocidadEstado.aciertos >= 15) {
    mensaje = '🌟 ¡INCREÍBLE! ¡Eres un relámpago, Camila!';
    lanzarConfetti();
  } else if (velocidadEstado.aciertos >= 10) {
    mensaje = '⚡ ¡Muy rápida! ¡Casi como un rayo!';
    lanzarConfetti();
  } else if (velocidadEstado.aciertos >= 7) {
    mensaje = '👏 ¡Buen trabajo! ¡Seguí practicando para ser más veloz!';
  } else if (velocidadEstado.aciertos >= 4) {
    mensaje = '😊 ¡No está mal! Cada vez vas más rápido.';
  } else {
    mensaje = '💪 ¡Ánimo! La próxima vez vas a acertar más. ¡Tú podés!';
  }

  document.getElementById('mensaje-velocidad').textContent = `${mensaje} +${estrellasGanadas} ⭐`;
  
  actualizarMenu();
}

// ===== MODO MEMORIA =====
let memoriaEstado = { tabla: null, cartas: [], volteadas: [], emparejadas: 0, intentos: 0 };

function iniciarMemoria(tabla) {
  memoriaEstado.tabla = tabla;
  memoriaEstado.emparejadas = 0;
  memoriaEstado.intentos = 0;
  memoriaEstado.volteadas = [];

  // Generar cartas (6 pares para la tabla elegida)
  const numeros = [1, 2, 3, 4, 5, 6];
  const cartas = [];
  
  numeros.forEach(num => {
    const resultado = tabla * num;
    cartas.push({ tipo: 'operacion', texto: `${tabla} × ${num}`, parejaId: resultado });
    cartas.push({ tipo: 'resultado', texto: String(resultado), parejaId: resultado });
  });

  // Mezclar cartas
  for (let i = cartas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
  }

  memoriaEstado.cartas = cartas;

  document.getElementById('memoria-total-parejas').textContent = numeros.length;
  document.getElementById('memoria-parejas').textContent = '0';
  document.getElementById('memoria-intentos').textContent = '0';

  document.getElementById('selector-tabla-memoria').classList.add('oculto');
  document.getElementById('tablero-memoria').classList.remove('oculto');
  document.getElementById('resultado-memoria').classList.add('oculto');

  renderizarTableroMemoria();
}

function renderizarTableroMemoria() {
  const grid = document.getElementById('grid-memoria');
  grid.innerHTML = '';

  memoriaEstado.cartas.forEach((carta, index) => {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card-memoria';
    cardDiv.dataset.index = index;
    
    cardDiv.innerHTML = `
      <div class="card-interior">
        <div class="card-frente">❓</div>
        <div class="card-reverso">${carta.texto}</div>
      </div>
    `;

    cardDiv.addEventListener('click', () => voltearCarta(index));
    grid.appendChild(cardDiv);
  });
}

function voltearCarta(index) {
  const cartas = document.querySelectorAll('.card-memoria');
  const cartaEl = cartas[index];

  // No voltear si ya está volteada, emparejada o hay 2 volteadas
  if (cartaEl.classList.contains('volteada') || 
      cartaEl.classList.contains('emparejada') || 
      memoriaEstado.volteadas.length >= 2) {
    return;
  }

  cartaEl.classList.add('volteada');
  memoriaEstado.volteadas.push(index);

  if (memoriaEstado.volteadas.length === 2) {
    memoriaEstado.intentos++;
    document.getElementById('memoria-intentos').textContent = memoriaEstado.intentos;
    
    const [i1, i2] = memoriaEstado.volteadas;
    const carta1 = memoriaEstado.cartas[i1];
    const carta2 = memoriaEstado.cartas[i2];

    if (carta1.parejaId === carta2.parejaId) {
      // ¡Emparejaron!
      setTimeout(() => {
        cartas[i1].classList.add('emparejada');
        cartas[i2].classList.add('emparejada');
        memoriaEstado.emparejadas++;
        document.getElementById('memoria-parejas').textContent = memoriaEstado.emparejadas;
        
        registrarAcierto(memoriaEstado.tabla);
        sumarEstrellas(1);
        actualizarRacha(true);
        memoriaEstado.volteadas = [];

        if (memoriaEstado.emparejadas === memoriaEstado.cartas.length / 2) {
          finalizarMemoria();
        }
      }, 500);
    } else {
      // No emparejaron
      setTimeout(() => {
        cartas[i1].classList.remove('volteada');
        cartas[i2].classList.remove('volteada');
        memoriaEstado.volteadas = [];
        actualizarRacha(false);
      }, 2500);
    }
  }
}

function finalizarMemoria() {
  lanzarConfetti();
  
  localStorage.setItem('camila_memorias_completadas', 'true');

  setTimeout(() => {
    document.getElementById('tablero-memoria').classList.add('oculto');
    const resultado = document.getElementById('resultado-memoria');
    resultado.classList.remove('oculto');

    let mensaje;
    if (memoriaEstado.intentos <= 8) {
      mensaje = '🌟 ¡Memoria perfecta! ¡Tenés una memoria increíble, Camila!';
    } else if (memoriaEstado.intentos <= 12) {
      mensaje = '👏 ¡Excelente memoria! ¡Lo hiciste genial!';
    } else {
      mensaje = '😊 ¡Bien hecho! ¡Cada vez vas a necesitar menos intentos!';
    }

    document.getElementById('mensaje-memoria').textContent = `${mensaje} +${memoriaEstado.emparejadas} ⭐`;
    
    actualizarMenu();
  }, 800);
}

// ===== EVENT LISTENERS =====

// Pantalla de bienvenida
document.getElementById('btn-empezar').addEventListener('click', () => {
  mostrarPantalla('pantalla-menu');
  actualizarMenu();
});

// Menú principal - tarjetas de juegos
document.querySelectorAll('.juego-card').forEach(card => {
  card.addEventListener('click', () => {
    const juego = card.dataset.juego;
    
    switch(juego) {
      case 'practica':
        mostrarPantalla('pantalla-practica');
        crearSelectorTablas('tablas-selector', (tabla) => {
          iniciarPractica(tabla);
        });
        break;

      case 'quiz':
        mostrarPantalla('pantalla-quiz');
        document.getElementById('selector-tabla-quiz').classList.remove('oculto');
        document.getElementById('ejercicio-quiz').classList.add('oculto');
        document.getElementById('resultado-quiz').classList.add('oculto');

        // Seleccionar todas las tablas por defecto (multi-select)
        crearSelectorTablas('tablas-selector-quiz', null, true);
        const allQuizBtns = document.querySelectorAll('#tablas-selector-quiz .tabla-btn');
        allQuizBtns.forEach(btn => btn.classList.add('seleccionada'));
        
        document.getElementById('btn-iniciar-quiz').disabled = false;
        break;

      case 'velocidad':
        mostrarPantalla('pantalla-velocidad');
        crearSelectorTablas('tablas-selector-velocidad', (tabla) => {
          iniciarVelocidad(tabla);
        });
        break;

      case 'memoria':
        mostrarPantalla('pantalla-memoria');
        crearSelectorTablas('tablas-selector-memoria', (tabla) => {
          iniciarMemoria(tabla);
        });
        break;
    }
  });
});

// Botones de volver al menú
document.getElementById('btn-volver-menu').addEventListener('click', () => {
  mostrarPantalla('pantalla-menu');
  actualizarMenu();
});

document.getElementById('btn-volver-menu-1').addEventListener('click', () => {
  mostrarPantalla('pantalla-menu');
  actualizarMenu();
});

document.getElementById('btn-volver-menu-2').addEventListener('click', () => {
  mostrarPantalla('pantalla-menu');
  actualizarMenu();
});

document.getElementById('btn-volver-menu-3').addEventListener('click', () => {
  if (velocidadEstado.timer) clearInterval(velocidadEstado.timer);
  mostrarPantalla('pantalla-menu');
  actualizarMenu();
});

document.getElementById('btn-volver-menu-4').addEventListener('click', () => {
  mostrarPantalla('pantalla-menu');
  actualizarMenu();
});

// Botones de verificar
document.getElementById('btn-verificar-practica').addEventListener('click', verificarPractica);
document.getElementById('btn-verificar-quiz').addEventListener('click', verificarQuiz);
document.getElementById('btn-verificar-velocidad').addEventListener('click', verificarVelocidad);

// Enter para enviar respuesta
document.getElementById('respuesta-practica').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') verificarPractica();
});

document.getElementById('respuesta-quiz').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') verificarQuiz();
});

document.getElementById('respuesta-velocidad').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') verificarVelocidad();
});

// Botones de jugar de nuevo
document.getElementById('btn-jugar-deNuevo-quiz').addEventListener('click', () => {
  document.getElementById('resultado-quiz').classList.add('oculto');
  document.getElementById('selector-tabla-quiz').classList.remove('oculto');
  
  // Re-seleccionar todas las tablas
  const allBtns = document.querySelectorAll('#tablas-selector-quiz .tabla-btn');
  allBtns.forEach(btn => btn.classList.add('seleccionada'));
  document.getElementById('btn-iniciar-quiz').disabled = false;
});

document.getElementById('btn-jugar-deNuevo-velocidad').addEventListener('click', () => {
  document.getElementById('resultado-velocidad').classList.add('oculto');
  document.getElementById('selector-tabla-velocidad').classList.remove('oculto');
  
  // Re-seleccionar la tabla actual
  if (velocidadEstado.tabla) {
    const btns = document.querySelectorAll('#tablas-selector-velocidad .tabla-btn');
    btns.forEach(b => b.classList.remove('seleccionada'));
    btns[velocidadEstado.tabla - 2].classList.add('seleccionada');
  }
});

document.getElementById('btn-jugar-deNuevo-memoria').addEventListener('click', () => {
  document.getElementById('resultado-memoria').classList.add('oculto');
  document.getElementById('selector-tabla-memoria').classList.remove('oculto');
  
  if (memoriaEstado.tabla) {
    const btns = document.querySelectorAll('#tablas-selector-memoria .tabla-btn');
    btns.forEach(b => b.classList.remove('seleccionada'));
    btns[memoriaEstado.tabla - 2].classList.add('seleccionada');
  }
});

// ===== EVENT LISTENER GLOBAL: Botón iniciar quiz =====
document.getElementById('btn-iniciar-quiz').addEventListener('click', () => {
  const btns = document.querySelectorAll('#tablas-selector-quiz .tabla-btn');
  const tablasSeleccionadas = [];
  btns.forEach((btn, index) => {
    if (btn.classList.contains('seleccionada')) {
      tablasSeleccionadas.push(index + 2);
    }
  });
  
  if (tablasSeleccionadas.length > 0) {
    iniciarQuiz(tablasSeleccionadas);
  }
});

// ===== INICIALIZACIÓN =====
actualizarMenu();
