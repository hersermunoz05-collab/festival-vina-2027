// 1. MENÚ MÓVIL
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// 2. COMPARADOR DE ESCENARIO (ANTES Y DESPUÉS)
const compRange = document.getElementById('compRange');
const compBefore = document.getElementById('compBefore');
const compLine = document.getElementById('compLine');
const comparisonBox = document.getElementById('comparisonBox');
const compBeforeImg = compBefore.querySelector('img');

function syncComparisonWidth() {
  if (comparisonBox && compBeforeImg) {
    compBeforeImg.style.width = `${comparisonBox.offsetWidth}px`;
  }
}

window.addEventListener('resize', syncComparisonWidth);
window.addEventListener('load', syncComparisonWidth);

compRange.addEventListener('input', (e) => {
  const val = e.target.value;
  compBefore.style.width = `${val}%`;
  compLine.style.left = `${val}%`;
});

// 3. CUENTA REGRESIVA HACIA EL 22 DE FEBRERO DE 2027
function updateCountdown() {
  const targetDate = new Date('2027-02-22T21:30:00-03:00').getTime();
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<strong>¡El Festival ya comenzó!</strong>';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / 1000 / 60) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById('cd-days').textContent = days;
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// 4. FILTRO DE DÍAS DE LA PARRILLA 2027
const filterBtns = document.querySelectorAll('.filter-btn');
const dayCards = document.querySelectorAll('.day-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const selectedDay = btn.dataset.day;
    dayCards.forEach(card => {
      if (selectedDay === 'all' || card.dataset.day === selectedDay) {
        card.classList.remove('hidden-day');
      } else {
        card.classList.add('hidden-day');
      }
    });
  });
});

// 5. JUEGO INTERACTIVO DE TARJETAS (QUIZ)
const quizData = [
  {
    category: 'Origen del Festival',
    question: '¿En qué año se celebró por primera vez el Festival de Viña del Mar?',
    options: ['1955', '1960', '1967', '1976'],
    correct: 1,
    explanation: 'Comenzó el 21 de febrero de 1960 sobre una sencilla tarima de madera al costado del Palacio Vergara.'
  },
  {
    category: 'Escenario Quinta Vergara',
    question: '¿Cómo se llamaba el icónico techo de madera y acero inaugurado en 1967?',
    options: ['El Domo del Pacífico', 'La Concha Acústica', 'El Arco de Plata', 'La Cúpula Vergara'],
    correct: 1,
    explanation: 'La "Concha Acústica" tenía forma de gaviota en vuelo y acompañó al festival por más de 30 años hasta su demolición en 2001.'
  },
  {
    category: 'Animadores',
    question: '¿Quién fue la primera mujer en conducir el certamen en 1967?',
    options: ['Paulina Nin de Cardona', 'Cecilia Bolocco', 'Laura Gudack', 'Gabriela Velasco'],
    correct: 2,
    explanation: 'Tras siete ediciones conducidas solo por hombres, la modelo Laura Gudack hizo historia en 1967.'
  },
  {
    category: 'Animadores 2027',
    question: '¿Cuántas ediciones suma Rafael Araneda animando Viña con esta versión 2027?',
    options: ['Su 6ª edición', 'Su 9ª edición', 'Su 11ª edición', 'Su 15ª edición'],
    correct: 2,
    explanation: 'Viña 2027 marca la undécima (11ª) ocasión en que Rafael Araneda lidera el escenario, esta vez junto a Karen Doggenweiler.'
  },
  {
    category: 'Premios Gaviotas',
    question: '¿Qué trofeo recibían los ganadores antes de crearse la Gaviota de Plata en 1969?',
    options: ['La Lira de Oro', 'La Antorcha de Plata', 'La Estrella de Mar', 'El Cóndor de Bronce'],
    correct: 0,
    explanation: 'Entre 1960 y 1968 se entregaba la Lira de Oro. En 1969 Claudio Di Girolamo diseñó la primera Gaviota de Plata.'
  },
  {
    category: 'Premios Especiales',
    question: '¿Cuál de estos artistas ha ganado la exclusiva Gaviota de Platino?',
    options: ['Daddy Yankee', 'Los Jaivas', 'Soda Stereo', 'Elton John'],
    correct: 1,
    explanation: 'Solo Luis Miguel, Isabel Pantoja, Los Jaivas y Myriam Hernández han recibido la Gaviota de Platino aprobada por el municipio.'
  },
  {
    category: 'Fechas Confirmadas',
    question: '¿Qué días exactos se realizará el Festival de Viña 2027?',
    options: ['Del 15 al 20 de febrero', 'Del 22 al 27 de febrero', 'Del 20 al 25 de febrero', 'Del 1 al 6 de marzo'],
    correct: 1,
    explanation: 'La edición 66 va del lunes 22 al sábado 27 de febrero de 2027, precedida por la Gala el viernes 19.'
  },
  {
    category: 'Parrilla 2027',
    question: '¿Qué artistas encabezan la noche chilena del jueves 25 de febrero?',
    options: ['Laura Pausini y Reik', 'Arcángel y Damas Gratis', 'La Ley y Gondwana & Quique Neira', 'Pablo Alborán y JIHYO'],
    correct: 2,
    explanation: 'El jueves 25 estará dedicado a la música chilena con el regreso de La Ley y el reggae de Gondwana junto a Quique Neira.'
  }
];

let currentIdx = 0;
let score = 0;

const flashcard = document.getElementById('flashcard');
const flashcardScene = document.querySelector('.flashcard-scene');
const quizFinal = document.getElementById('quizFinal');
const qCategory = document.getElementById('qCategory');
const qText = document.getElementById('qText');
const optionsGrid = document.getElementById('optionsGrid');
const resultBadge = document.getElementById('resultBadge');
const answerTitle = document.getElementById('answerTitle');
const answerExplanation = document.getElementById('answerExplanation');
const quizProgress = document.getElementById('quizProgress');
const quizScore = document.getElementById('quizScore');

function loadQuestion() {
  const item = quizData[currentIdx];
  flashcard.classList.remove('flipped');
  quizProgress.textContent = `Tarjeta ${currentIdx + 1} de ${quizData.length}`;
  qCategory.textContent = item.category;
  qText.textContent = item.question;
  optionsGrid.innerHTML = '';

  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleAnswer(idx));
    optionsGrid.appendChild(btn);
  });
}

function handleAnswer(selectedIndex) {
  const item = quizData[currentIdx];
  const isCorrect = selectedIndex === item.correct;

  if (isCorrect) {
    score++;
    quizScore.textContent = `Puntaje: ${score} pts`;
    resultBadge.textContent = '¡Correcto! +1 punto';
    resultBadge.className = 'result-badge correct';
  } else {
    resultBadge.textContent = '¡Ups! Casi';
    resultBadge.className = 'result-badge wrong';
  }

  answerTitle.textContent = `Respuesta correcta: ${item.options[item.correct]}`;
  answerExplanation.textContent = item.explanation;
  flashcard.classList.add('flipped');
}

document.getElementById('nextCardBtn').addEventListener('click', () => {
  currentIdx++;
  if (currentIdx < quizData.length) {
    loadQuestion();
  } else {
    showFinalResults();
  }
});

function showFinalResults() {
  flashcardScene.classList.add('hidden');
  quizFinal.classList.remove('hidden');

  const finalRank = document.getElementById('finalRank');
  const finalSummary = document.getElementById('finalSummary');

  finalSummary.textContent = `Lograste ${score} de ${quizData.length} aciertos sobre el Festival de Viña 2027.`;

  if (score === quizData.length) {
    finalRank.textContent = '¡Gaviota de Platino! Conoces toda la historia de Viña';
  } else if (score >= 5) {
    finalRank.textContent = '¡Gaviota de Oro! El Monstruo te ovaciona';
  } else {
    finalRank.textContent = '¡Gaviota de Plata! Buen comienzo en la Quinta';
  }
}

document.getElementById('restartQuizBtn').addEventListener('click', () => {
  currentIdx = 0;
  score = 0;
  quizScore.textContent = 'Puntaje: 0 pts';
  quizFinal.classList.add('hidden');
  flashcardScene.classList.remove('hidden');
  loadQuestion();
});

loadQuestion();
