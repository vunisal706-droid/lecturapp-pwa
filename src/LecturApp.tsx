import React, { useState, useEffect } from 'react';
import { BookOpen, Settings, Star, Check, X, RotateCcw, Home, Sparkles, Clock, Target, Book, Languages } from 'lucide-react';

const LecturApp = () => {
  const [screen, setScreen] = useState('home');
  const [config, setConfig] = useState({
    modo: '',
    curso: '',
    idioma: 'español',
    tipoTexto: '',
    tematica: '',
    tono: '',
    personajes: ['', '', '']
  });
  const [currentText, setCurrentText] = useState(null);
  const [actividadesAntes, setActividadesAntes] = useState(null);
  const [actividadesDespues, setActividadesDespues] = useState(null);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [progress, setProgress] = useState({ totalTexts: 0, correctAnswers: 0, totalQuestions: 0 });
  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState('base');
  const [timer, setTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  const cursos = ['1º Primaria', '2º Primaria', '3º Primaria', '4º Primaria', '5º Primaria', '6º Primaria'];
  const tiposTexto = ['Narrativo', 'Descriptivo', 'Expositivo', 'Instructivo', 'Poético', 'Dialogado', 'Informativo'];
  const tonos = ['Humor', 'Misterio', 'Drama educativo', 'Poesía', 'Aventura', 'Fantástico'];

  useEffect(() => {
    let interval;
    if (timerActive) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getIdiomasDisponibles = () => {
    const nivel = parseInt(config.curso?.charAt(0) || '1');
    if (nivel >= 5) return ['español', 'inglés', 'francés'];
    if (nivel >= 3) return ['español', 'inglés'];
    return ['español'];
  };

  const generarActividadesAntes = () => {
    const actividades = {
      vocabularioPrevio: [
        { palabra: 'explorar', definicion: 'Buscar y descubrir cosas nuevas', ejemplo: '¿Has explorado algún lugar nuevo?' },
        { palabra: 'misterio', definicion: 'Algo difícil de entender o explicar', ejemplo: '¿Te gustan las historias de misterio?' },
        { palabra: 'aventura', definicion: 'Experiencia emocionante', ejemplo: '¿Cuál ha sido tu mayor aventura?' }
      ],
      predicciones: [
        '¿De qué crees que tratará la historia?',
        '¿Qué personajes crees que aparecerán?',
        '¿Dónde crees que ocurrirá la historia?',
        '¿Qué crees que aprenderás con esta lectura?'
      ],
      activacionConocimientos: `Piensa en lo que ya sabes sobre ${config.tematica}. ¿Has leído algo parecido antes? ¿Qué sabes sobre este tema?`
    };
    
    if (config.idioma === 'inglés') {
      actividades.vocabularioPrevio = [
        { palabra: 'explore', definicion: 'To search and discover new things', ejemplo: 'Have you explored any new place?' },
        { palabra: 'mystery', definicion: 'Something difficult to understand', ejemplo: 'Do you like mystery stories?' },
        { palabra: 'adventure', definicion: 'An exciting experience', ejemplo: 'What has been your greatest adventure?' }
      ];
      actividades.predicciones = [
        'What do you think the story will be about?',
        'What characters do you think will appear?',
        'Where do you think the story will take place?',
        'What do you think you will learn from this reading?'
      ];
      actividades.activacionConocimientos = `Think about what you already know about ${config.tematica}. Have you read something similar before?`;
    } else if (config.idioma === 'francés') {
      actividades.vocabularioPrevio = [
        { palabra: 'explorer', definicion: 'Chercher et découvrir de nouvelles choses', ejemplo: 'As-tu exploré un nouveau lieu?' },
        { palabra: 'mystère', definicion: 'Quelque chose difficile à comprendre', ejemplo: 'Aimes-tu les histoires de mystère?' },
        { palabra: 'aventure', definicion: 'Une expérience passionnante', ejemplo: 'Quelle a été ta plus grande aventure?' }
      ];
      actividades.predicciones = [
        'De quoi penses-tu que l\'histoire parlera?',
        'Quels personnages penses-tu qui apparaîtront?',
        'Où penses-tu que l\'histoire se déroulera?',
        'Que penses-tu apprendre de cette lecture?'
      ];
      actividades.activacionConocimientos = `Pense à ce que tu sais déjà sur ${config.tematica}. As-tu lu quelque chose de similaire avant?`;
    }
    
    setActividadesAntes(actividades);
  };

  const generarActividadesDespues = () => {
    const actividades = {
      reflexion: [
        '¿Cuál fue tu parte favorita de la lectura?',
        '¿Qué personaje te gustó más y por qué?',
        '¿Qué mensaje o enseñanza tiene esta historia?',
        '¿Cambiarías algo de la historia? ¿Qué?'
      ],
      creatividad: 'Dibuja tu escena favorita de la historia o inventa un final alternativo.',
      conexionPersonal: '¿Te ha pasado algo parecido a lo que ocurre en la historia? Comparte tu experiencia.'
    };

    if (config.idioma === 'inglés') {
      actividades.reflexion = [
        'What was your favorite part of the reading?',
        'Which character did you like the most and why?',
        'What message or lesson does this story have?',
        'Would you change anything in the story? What?'
      ];
      actividades.creatividad = 'Draw your favorite scene from the story or create an alternative ending.';
      actividades.conexionPersonal = 'Has something similar to what happens in the story happened to you? Share your experience.';
    } else if (config.idioma === 'francés') {
      actividades.reflexion = [
        'Quelle a été ta partie préférée de la lecture?',
        'Quel personnage as-tu le plus aimé et pourquoi?',
        'Quel message ou leçon cette histoire a-t-elle?',
        'Changerais-tu quelque chose dans l\'histoire? Quoi?'
      ];
      actividades.creatividad = 'Dessine ta scène préférée de l\'histoire ou invente une fin alternative.';
      actividades.conexionPersonal = 'T\'est-il arrivé quelque chose de similaire à ce qui se passe dans l\'histoire? Partage ton expérience.';
    }

    setActividadesDespues(actividades);
  };

  const generarTexto = () => {
    const nombres = config.personajes.filter(n => n.trim()).length > 0 
      ? config.personajes.filter(n => n.trim())
      : ['Luna', 'Marco', 'Sofía'];

    const nivel = parseInt(config.curso.charAt(0));
    
    let texto = '';
    let preguntas = [];
    let vocabularioDestacado = [];

    if (config.idioma === 'inglés') {
      ({ texto, preguntas, vocabularioDestacado } = generarTextoIngles(nombres, config.tematica, config.tono, nivel));
    } else if (config.idioma === 'francés') {
      ({ texto, preguntas, vocabularioDestacado } = generarTextoFrances(nombres, config.tematica, config.tono, nivel));
    } else {
      switch(config.tipoTexto) {
        case 'Narrativo':
          ({ texto, preguntas, vocabularioDestacado } = generarNarrativo(nombres[0], nombres[1], config.tematica, config.tono, nivel));
          break;
        case 'Descriptivo':
          ({ texto, preguntas, vocabularioDestacado } = generarDescriptivo(config.tematica, nivel));
          break;
        case 'Expositivo':
          ({ texto, preguntas, vocabularioDestacado } = generarExpositivo(config.tematica, nivel));
          break;
        case 'Instructivo':
          ({ texto, preguntas, vocabularioDestacado } = generarInstructivo(config.tematica, nivel));
          break;
        case 'Poético':
          ({ texto, preguntas, vocabularioDestacado } = generarPoetico(config.tematica, nivel));
          break;
        case 'Dialogado':
          ({ texto, preguntas, vocabularioDestacado } = generarDialogado(nombres, config.tematica, nivel));
          break;
        case 'Informativo':
          ({ texto, preguntas, vocabularioDestacado } = generarInformativo(config.tematica, nivel));
          break;
        default:
          texto = 'Selecciona un tipo de texto';
      }
    }

    setCurrentText({ texto, preguntas, vocabularioDestacado });
    setAnswers({});
    setShowResults(false);
    setProgress(prev => ({ ...prev, totalTexts: prev.totalTexts + 1 }));

    if (config.modo === 'planificado') {
      generarActividadesAntes();
      generarActividadesDespues();
      setTimer(0);
      setTimerActive(false);
    }
  };

  const generarTextoIngles = (nombres, tematica, tono, nivel) => {
    const nombre1 = nombres[0] || 'Emma';
    const nombre2 = nombres[1] || 'Jack';

    let texto = `The Mystery of ${tematica}

One sunny afternoon, ${nombre1} was walking through the old forest near school. Suddenly, a strange sound came from behind the tallest trees.

"What could that be?" wondered ${nombre1}, feeling curious and a little scared. The curiosity was stronger than fear, so ${nombre1} decided to investigate.

As ${nombre1} got closer, there was a bright light flickering between the branches. It was ${nombre2}, the best friend, who had organized a treasure hunt about ${tematica}. "I was waiting for you!" shouted ${nombre2} with a big smile.

Together they discovered clues hidden among the leaves and stones. Each clue brought them closer to the mysterious treasure. Finally, they found an old box containing books about ${tematica} and a note that said: "The real treasure is learning something new every day."

${nombre1} and ${nombre2} returned home happy, knowing they had lived a great adventure.`;

    const preguntas = [
      {
        pregunta: 'What did ' + nombre1 + ' hear in the forest?',
        opciones: ['A song', 'A strange sound', 'Laughter', 'The wind'],
        correcta: 1
      },
      {
        pregunta: 'What feeling did ' + nombre1 + ' have at first?',
        opciones: ['Joy', 'Sadness', 'Curiosity mixed with fear', 'Boredom'],
        correcta: 2
      },
      {
        pregunta: 'What had ' + nombre2 + ' organized?',
        opciones: ['A party', 'A treasure hunt', 'A game', 'A picnic'],
        correcta: 1
      },
      {
        pregunta: 'What was the real treasure according to the note?',
        opciones: ['Money', 'Friends', 'Learning something new every day', 'Games'],
        correcta: 2
      }
    ];

    const vocabularioDestacado = [
      { palabra: 'curious', definicion: 'Wanting to know or learn something', ejemplo: 'She was curious about the noise' },
      { palabra: 'investigate', definicion: 'To search for information', ejemplo: 'Detectives investigate crimes' },
      { palabra: 'treasure', definicion: 'Something valuable that is hidden', ejemplo: 'Pirates look for treasure' }
    ];

    return { texto, preguntas, vocabularioDestacado };
  };

  const generarTextoFrances = (nombres, tematica, tono, nivel) => {
    const nombre1 = nombres[0] || 'Sophie';
    const nombre2 = nombres[1] || 'Pierre';

    let texto = `Le Mystère de ${tematica}

Un après-midi ensoleillé, ${nombre1} se promenait dans la vieille forêt près de l'école. Soudain, un son étrange venait de derrière les arbres les plus grands.

"Qu'est-ce que ça peut être?" se demandait ${nombre1}, se sentant curieux et un peu effrayé. La curiosité était plus forte que la peur, alors ${nombre1} a décidé d'enquêter.

En s'approchant, il y avait une lumière brillante qui clignotait entre les branches. C'était ${nombre2}, le meilleur ami, qui avait organisé une chasse au trésor sur ${tematica}. "Je t'attendais!" a crié ${nombre2} avec un grand sourire.

Ensemble, ils ont découvert des indices cachés parmi les feuilles et les pierres. Chaque indice les rapprochait du trésor mystérieux. Finalement, ils ont trouvé une vieille boîte contenant des livres sur ${tematica} et une note qui disait: "Le vrai trésor, c'est d'apprendre quelque chose de nouveau chaque jour."

${nombre1} et ${nombre2} sont rentrés chez eux heureux, sachant qu'ils avaient vécu une grande aventure.`;

    const preguntas = [
      {
        pregunta: 'Qu\'a entendu ' + nombre1 + ' dans la forêt?',
        opciones: ['Une chanson', 'Un son étrange', 'Un rire', 'Le vent'],
        correcta: 1
      },
      {
        pregunta: 'Quel sentiment avait ' + nombre1 + ' au début?',
        opciones: ['Joie', 'Tristesse', 'Curiosité mélangée avec peur', 'Ennui'],
        correcta: 2
      },
      {
        pregunta: 'Qu\'avait organisé ' + nombre2 + '?',
        opciones: ['Une fête', 'Une chasse au trésor', 'Un jeu', 'Un pique-nique'],
        correcta: 1
      },
      {
        pregunta: 'Quel était le vrai trésor selon la note?',
        opciones: ['L\'argent', 'Les amis', 'Apprendre quelque chose de nouveau chaque jour', 'Les jeux'],
        correcta: 2
      }
    ];

    const vocabularioDestacado = [
      { palabra: 'curieux', definicion: 'Qui veut savoir quelque chose', ejemplo: 'Il était curieux du bruit' },
      { palabra: 'enquêter', definicion: 'Chercher des informations', ejemplo: 'Le détective enquête' },
      { palabra: 'trésor', definicion: 'Quelque chose de précieux caché', ejemplo: 'Les pirates cherchent des trésors' }
    ];

    return { texto, preguntas, vocabularioDestacado };
  };

  const generarNarrativo = (nombre1, nombre2, tematica, tono, nivel) => {
    let texto = `En una tarde oscura y lluviosa, ${nombre1} caminaba por el antiguo bosque cerca de su casa. De repente, escuchó un sonido extraño que venía de detrás de los árboles más grandes.

"¿Qué puede ser eso?" se preguntó ${nombre1}, sintiendo cómo su corazón latía más rápido. La curiosidad era más fuerte que el miedo, así que decidió investigar.

Mientras se acercaba, vio una luz brillante que parpadeaba entre las ramas. Era ${nombre2}, su mejor amigo, quien había organizado una búsqueda del tesoro relacionada con ${tematica}. "¡Te estaba esperando!" gritó ${nombre2} con una gran sonrisa.

Juntos descubrieron pistas escondidas entre las hojas y las piedras. Cada pista los acercaba más al misterioso tesoro. Al final, encontraron una caja antigua que contenía libros sobre ${tematica} y una nota que decía: "El verdadero tesoro es aprender algo nuevo cada día".

${nombre1} y ${nombre2} volvieron a casa felices, sabiendo que habían vivido una gran aventura.`;

    const preguntas = [
      {
        pregunta: '¿Qué escuchó ' + nombre1 + ' en el bosque?',
        opciones: ['Una canción', 'Un sonido extraño', 'Una risa', 'El viento'],
        correcta: 1
      },
      {
        pregunta: '¿Qué sentimiento tuvo ' + nombre1 + ' al principio?',
        opciones: ['Alegría', 'Tristeza', 'Curiosidad mezclada con miedo', 'Aburrimiento'],
        correcta: 2
      },
      {
        pregunta: '¿Qué había organizado ' + nombre2 + '?',
        opciones: ['Una fiesta', 'Una búsqueda del tesoro', 'Un partido', 'Una merienda'],
        correcta: 1
      },
      {
        pregunta: '¿Cuál era el verdadero tesoro según la nota?',
        opciones: ['El dinero', 'Los amigos', 'Aprender algo nuevo cada día', 'Los juegos'],
        correcta: 2
      }
    ];

    const vocabularioDestacado = [
      { palabra: 'curiosidad', definicion: 'Deseo de saber o aprender algo' },
      { palabra: 'investigar', definicion: 'Buscar información sobre algo' },
      { palabra: 'misterioso', definicion: 'Que es difícil de comprender' }
    ];

    return { texto, preguntas, vocabularioDestacado };
  };

  const generarDescriptivo = (tematica, nivel) => {
    let texto = `${tematica} es un tema fascinante que merece ser explorado con atención.

Cuando observamos ${tematica}, podemos notar muchas características interesantes. Los colores, las formas y los detalles crean un conjunto único que captura nuestra imaginación.

En primer lugar, ${tematica} se caracteriza por su belleza natural. Cada elemento tiene su propia particularidad que lo hace especial. Si prestas atención, descubrirás texturas suaves y otras más rugosas, creando un contraste maravilloso.

La luz juega un papel importante en cómo percibimos ${tematica}. Cuando el sol brilla, los detalles se vuelven más nítidos y los colores más vibrantes.`;

    const preguntas = [
      { pregunta: '¿Qué elementos se mencionan?', opciones: ['Solo colores', 'Colores, formas y detalles', 'Solo sonidos', 'Nada'], correcta: 1 },
      { pregunta: '¿Qué efecto tiene la luz?', opciones: ['Ninguno', 'Hace los detalles más nítidos', 'Oscurece todo', 'Solo funciona de noche'], correcta: 1 }
    ];

    const vocabularioDestacado = [
      { palabra: 'percibir', definicion: 'Captar por los sentidos' },
      { palabra: 'nítido', definicion: 'Claro, que se ve bien' }
    ];

    return { texto, preguntas, vocabularioDestacado };
  };

  const generarExpositivo = (tematica, nivel) => {
    let texto = `¿Qué es ${tematica}?

${tematica} es un concepto importante que debemos entender. En este texto explicaremos sus características principales.

Definición:
${tematica} se refiere a un conjunto de elementos relacionados entre sí. Para comprenderlo mejor, podemos dividirlo en varias partes.

Importancia:
Este tema es relevante porque nos ayuda a entender mejor el mundo que nos rodea.`;

    const preguntas = [
      { pregunta: '¿Qué tipo de texto es?', opciones: ['Cuento', 'Texto expositivo', 'Receta', 'Poema'], correcta: 1 },
      { pregunta: '¿Por qué es importante?', opciones: ['No es importante', 'Ayuda a entender el mundo', 'Solo para exámenes', 'Es un juego'], correcta: 1 }
    ];

    const vocabularioDestacado = [
      { palabra: 'relevante', definicion: 'Importante, que tiene valor' },
      { palabra: 'concepto', definicion: 'Idea o pensamiento' }
    ];

    return { texto, preguntas, vocabularioDestacado };
  };

  const generarInstructivo = (tematica, nivel) => {
    let texto = `Cómo aprender sobre ${tematica}

Paso 1: Preparación
Busca un lugar tranquilo donde puedas concentrarte.

Paso 2: Observación
Observa con atención todo lo relacionado con ${tematica}.

Paso 3: Práctica
Practica regularmente. El aprendizaje requiere tiempo.`;

    const preguntas = [
      { pregunta: '¿Qué tipo de texto es?', opciones: ['Descripción', 'Instructivo', 'Cuento', 'Noticia'], correcta: 1 },
      { pregunta: '¿Cuál es el primer paso?', opciones: ['Compartir', 'Practicar', 'Preparación', 'Dormir'], correcta: 2 }
    ];

    const vocabularioDestacado = [
      { palabra: 'instructivo', definicion: 'Que da instrucciones' },
      { palabra: 'concentrarse', definicion: 'Poner toda la atención' }
    ];

    return { texto, preguntas, vocabularioDestacado };
  };

  const generarPoetico = (tematica, nivel) => {
    let texto = `Poema sobre ${tematica}

En el mundo de ${tematica}
donde la magia se esconde,
hay secretos y belleza
que el corazón responde.

Brilla como una estrella
en el cielo de la noche,
${tematica} nos enseña
que el saber es un derroche.`;

    const preguntas = [
      { pregunta: '¿Qué tipo de texto es?', opciones: ['Noticia', 'Poema', 'Receta', 'Carta'], correcta: 1 },
      { pregunta: '¿Con qué se compara?', opciones: ['Tormenta', 'Estrella', 'Animal', 'Piedra'], correcta: 1 }
    ];

    const vocabularioDestacado = [
      { palabra: 'verso', definicion: 'Línea de un poema' },
      { palabra: 'rima', definicion: 'Sonidos parecidos al final' }
    ];

    return { texto, preguntas, vocabularioDestacado };
  };

  const generarDialogado = (nombres, tematica, nivel) => {
    const nombre1 = nombres[0] || 'Ana';
    const nombre2 = nombres[1] || 'Carlos';
    
    let texto = `Conversación sobre ${tematica}

${nombre1}: ¡Hola ${nombre2}! ¿Has oído hablar sobre ${tematica}?

${nombre2}: Sí, un poco. ¿Por qué lo preguntas?

${nombre1}: Es que tenemos que hacer un trabajo sobre ese tema.

${nombre2}: ¡Genial! Podríamos hacerlo juntos.

${nombre1}: ¡Perfecto! Cuando trabajamos en equipo todo sale mejor.`;

    const preguntas = [
      { pregunta: '¿Qué tipo de texto es?', opciones: ['Descripción', 'Poema', 'Diálogo', 'Noticia'], correcta: 2 },
      { pregunta: '¿Qué mensaje transmite?', opciones: ['Trabajar solo', 'Trabajar en equipo', 'No esforzarse', 'Competir'], correcta: 1 }
    ];

    const vocabularioDestacado = [
      { palabra: 'diálogo', definicion: 'Conversación entre personas' },
      { palabra: 'equipo', definicion: 'Grupo que trabaja junto' }
    ];

    return { texto, preguntas, vocabularioDestacado };
  };

  const generarInformativo = (tematica, nivel) => {
    let texto = `NOTICIAS EDUCATIVAS

Descubrimiento sobre ${tematica}

Los expertos han realizado nuevos hallazgos relacionados con ${tematica}.

Este nuevo conocimiento puede aplicarse en muchos ámbitos: en la escuela, en casa y en el futuro.

Los expertos recomiendan dedicar tiempo a aprender sobre ${tematica}.`;

    const preguntas = [
      { pregunta: '¿Qué tipo de texto es?', opciones: ['Cuento', 'Receta', 'Noticia', 'Poema'], correcta: 2 },
      { pregunta: '¿Qué recomiendan?', opciones: ['No estudiar', 'Dedicar tiempo a aprender', 'Solo jugar', 'Olvidar'], correcta: 1 }
    ];

    const vocabularioDestacado = [
      { palabra: 'hallazgo', definicion: 'Descubrimiento nuevo' },
      { palabra: 'ámbito', definicion: 'Área o campo' }
    ];

    return { texto, preguntas, vocabularioDestacado };
  };

  const comprobarRespuestas = () => {
    setShowResults(true);
    let correct = 0;
    currentText.preguntas.forEach((p, i) => {
      if (answers[i] === p.correcta) correct++;
    });
    setProgress(prev => ({
      ...prev,
      correctAnswers: prev.correctAnswers + correct,
      totalQuestions: prev.totalQuestions + currentText.preguntas.length
    }));
    if (config.modo === 'planificado') {
      setTimerActive(false);
    }
  };

  const getFontSizeClass = () => {
    const sizes = { small: 'text-sm', base: 'text-base', large: 'text-lg', xlarge: 'text-xl' };
    return sizes[fontSize] || 'text-base';
  };

  if (screen === 'home') {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4 flex flex-col`}>
        <div className="flex-1 max-w-2xl mx-auto pt-12 w-full">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <BookOpen className={`w-24 h-24 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
                <Star className={`w-8 h-8 ${darkMode ? 'text-yellow-400' : 'text-yellow-500'} absolute -top-2 -right-2`} fill="currentColor" />
              </div>
            </div>
            <h1 className={`text-5xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>LecturApp</h1>
            <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-1`}>Lee, imagina y aprende a tu ritmo</p>
            <p className={`text-lg font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-8`}>CEIP Capitulaciones</p>
            
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
              <div className="flex items-center justify-center gap-4 mb-4">
                <Sparkles className={`w-6 h-6 ${darkMode ? 'text-purple-400' : 'text-purple-500'}`} />
                <p className={`${darkMode ? 'text-gray-200' : 'text-gray-700'} font-medium`}>Progreso total</p>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className={`text-3xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>{progress.totalTexts}</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Textos</div>
                </div>
                <div>
                  <div className={`text-3xl font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>{progress.correctAnswers}</div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Correctas</div>
                </div>
                <div>
                  <div className={`text-3xl font-bold ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                    {progress.totalQuestions > 0 ? Math.round((progress.correctAnswers / progress.totalQuestions) * 100) : 0}%
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Aciertos</div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setScreen('modo')}
              className={`${darkMode ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'} text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg transform transition hover:scale-105 mb-4`}
            >
              ✨ Comenzar lectura
            </button>

            <button
              onClick={() => setScreen('settings')}
              className={`${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} ${darkMode ? 'text-white' : 'text-gray-700'} px-6 py-3 rounded-lg flex items-center gap-2 mx-auto`}
            >
              <Settings className="w-5 h-5" />
              Configuración
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'modo') {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4 flex flex-col`}>
        <div className="flex-1 max-w-2xl mx-auto pt-8 w-full">
          <button onClick={() => setScreen('home')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            <Home className="w-5 h-5" /> Volver
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'} text-center`}>Elige tu modo de lectura</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => {
                  setConfig({...config, modo: 'libre'});
                  setScreen('curso');
                }}
                className={`${darkMode ? 'bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gradient-to-br from-blue-100 to-purple-100 hover:from-blue-200 hover:to-purple-200'} p-8 rounded-xl text-center transition transform hover:scale-105 shadow-md`}
              >
                <Book className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-white' : 'text-blue-600'}`} />
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Modo Libre</h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-sm`}>
                  Lectura flexible con preguntas de comprensión. Tú decides el ritmo.
                </p>
              </button>

              <button
                onClick={() => {
                  setConfig({...config, modo: 'planificado'});
                  setScreen('curso');
                }}
                className={`${darkMode ? 'bg-gradient-to-br from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700' : 'bg-gradient-to-br from-green-100 to-teal-100 hover:from-green-200 hover:to-teal-200'} p-8 rounded-xl text-center transition transform hover:scale-105 shadow-md`}
              >
                <Clock className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-white' : 'text-green-600'}`} />
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Modo Planificado</h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-sm mb-2`}>
                  Sesión de 30 minutos estructurada
                </p>
                <div className={`${darkMode ? 'bg-green-900' : 'bg-green-50'} rounded-lg p-3 text-xs ${darkMode ? 'text-gray-200' : 'text-gray-700'} text-left`}>
                  <p className="font-semibold mb-1">Fases:</p>
                  <p>• Antes de la lectura</p>
                  <p>• Durante la lectura</p>
                  <p>• Después de la lectura</p>
                </div>
              </button>
            </div>
          </div>
        </div>
        
        <footer className="py-4 text-center">
          <p className={`text-xs flex items-center justify-center gap-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            Made by Víctor with 
            <svg className="w-3 h-3 text-red-500 inline animate-pulse" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </p>
        </footer>
      </div>
    );
  }

  if (screen === 'settings') {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-2xl mx-auto pt-8">
          <button onClick={() => setScreen('home')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            <Home className="w-5 h-5" /> Volver
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Configuración</h2>
            
            <div className="space-y-6">
              <div>
                <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Modo oscuro</label>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`w-full ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} p-3 rounded-lg text-left ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                  {darkMode ? '🌙 Activado' : '☀️ Desactivado'}
                </button>
              </div>

              <div>
                <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Tamaño de letra</label>
                <select
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  className={`w-full ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-100 border-gray-200'} p-3 rounded-lg border-2`}
                >
                  <option value="small">Pequeña</option>
                  <option value="base">Normal</option>
                  <option value="large">Grande</option>
                  <option value="xlarge">Muy grande</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'curso') {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-2xl mx-auto pt-8">
          <button onClick={() => setScreen('modo')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            ← Atrás
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
            <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Selecciona tu curso</h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>Modo: {config.modo === 'libre' ? '📖 Libre' : '⏱️ Planificado'}</p>
            <div className="grid grid-cols-2 gap-4">
              {cursos.map((curso) => (
                <button
                  key={curso}
                  onClick={() => {
                    setConfig({...config, curso});
                    const nivel = parseInt(curso.charAt(0));
                    setScreen(nivel >= 3 ? 'idioma' : 'tipoTexto');
                  }}
                  className={`${darkMode ? 'bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gradient-to-br from-blue-100 to-purple-100 hover:from-blue-200 hover:to-purple-200'} p-6 rounded-xl text-center font-semibold text-lg transition transform hover:scale-105 shadow-md ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                  {curso}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'idioma') {
    const idiomasDisponibles = getIdiomasDisponibles();
    
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-2xl mx-auto pt-8">
          <button onClick={() => setScreen('curso')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            ← Atrás
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <Languages className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Selecciona el idioma</h2>
            </div>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6 text-center`}>{config.curso}</p>
            
            <div className="grid grid-cols-1 gap-4">
              {idiomasDisponibles.map((idioma) => (
                <button
                  key={idioma}
                  onClick={() => {
                    setConfig({...config, idioma});
                    setScreen('tipoTexto');
                  }}
                  className={`${darkMode ? 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700' : 'bg-gradient-to-r from-green-100 to-teal-100 hover:from-green-200 hover:to-teal-200'} p-6 rounded-xl text-center font-semibold text-lg transition transform hover:scale-105 shadow-md ${darkMode ? 'text-white' : 'text-gray-800'} flex items-center justify-center gap-3`}
                >
                  {idioma === 'español' && '🇪🇸'}
                  {idioma === 'inglés' && '🇬🇧'}
                  {idioma === 'francés' && '🇫🇷'}
                  <span className="capitalize">{idioma}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'tipoTexto') {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-2xl mx-auto pt-8">
          <button onClick={() => {
            const nivel = parseInt(config.curso?.charAt(0) || '1');
            setScreen(nivel >= 3 ? 'idioma' : 'curso');
          }} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            ← Atrás
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
            <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Tipo de texto</h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
              {config.curso} • {config.idioma === 'español' ? '🇪🇸' : config.idioma === 'inglés' ? '🇬🇧' : '🇫🇷'} {config.idioma}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {tiposTexto.map((tipo) => (
                <button
                  key={tipo}
                  onClick={() => {
                    setConfig({...config, tipoTexto: tipo});
                    setScreen('tematica');
                  }}
                  className={`${darkMode ? 'bg-gradient-to-br from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700' : 'bg-gradient-to-br from-green-100 to-teal-100 hover:from-green-200 hover:to-teal-200'} p-6 rounded-xl text-center font-semibold transition transform hover:scale-105 shadow-md ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                  📝 {tipo}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'tematica') {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-2xl mx-auto pt-8">
          <button onClick={() => setScreen('tipoTexto')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            ← Atrás
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
            <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>¿Sobre qué tema?</h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
              {config.curso} • {config.tipoTexto}
            </p>
            
            <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
              Escribe la temática:
            </label>
            <input
              type="text"
              value={config.tematica}
              onChange={(e) => setConfig({...config, tematica: e.target.value})}
              placeholder="Ej: Los dinosaurios, El espacio..."
              className={`w-full ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 border-gray-300'} border-2 rounded-lg p-4 mb-6 text-lg`}
            />

            <button
              onClick={() => setScreen('tono')}
              disabled={!config.tematica.trim()}
              className={`w-full ${config.tematica.trim() ? (darkMode ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600') : (darkMode ? 'bg-gray-700' : 'bg-gray-300')} text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition ${config.tematica.trim() ? 'hover:scale-105' : 'cursor-not-allowed'}`}
            >
              Continuar →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'tono') {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-2xl mx-auto pt-8">
          <button onClick={() => setScreen('tematica')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            ← Atrás
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
            <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>¿Qué tono prefieres?</h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>{config.tematica}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              {tonos.map((tono) => (
                <button
                  key={tono}
                  onClick={() => setConfig({...config, tono})}
                  className={`p-4 rounded-xl text-center font-semibold transition transform hover:scale-105 ${
                    config.tono === tono 
                      ? (darkMode ? 'bg-gradient-to-br from-orange-600 to-pink-600 text-white' : 'bg-gradient-to-br from-orange-400 to-pink-400 text-white')
                      : (darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' : 'bg-gray-100 hover:bg-gray-200 text-gray-800')
                  }`}
                >
                  {tono}
                </button>
              ))}
            </div>

            <button
              onClick={() => setScreen('personajes')}
              className={`w-full ${darkMode ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'} text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition hover:scale-105`}
            >
              Continuar →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'personajes') {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-2xl mx-auto pt-8">
          <button onClick={() => setScreen('tono')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            ← Atrás
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
            <h2 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Personajes (opcional)</h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>Deja en blanco para nombres automáticos</p>
            
            <div className="space-y-4 mb-6">
              {[0, 1, 2].map((i) => (
                <div key={i}>
                  <label className={`block font-semibold mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Personaje {i + 1}:</label>
                  <input
                    type="text"
                    value={config.personajes[i]}
                    onChange={(e) => {
                      const newPersonajes = [...config.personajes];
                      newPersonajes[i] = e.target.value;
                      setConfig({...config, personajes: newPersonajes});
                    }}
                    placeholder={`Nombre ${i + 1}`}
                    className={`w-full ${darkMode ? 'bg-gray-700 text-white border-gray-600' : 'bg-gray-50 border-gray-300'} border-2 rounded-lg p-3`}
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                generarTexto();
                setScreen(config.modo === 'planificado' ? 'planificado-antes' : 'texto');
              }}
              className={`w-full ${darkMode ? 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700' : 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600'} text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition hover:scale-105 flex items-center justify-center gap-2`}
            >
              <Sparkles className="w-5 h-5" />
              ¡Generar lectura!
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MODO PLANIFICADO - Antes
  if (screen === 'planificado-antes' && actividadesAntes) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-3xl mx-auto pt-8">
          <button onClick={() => setScreen('home')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            <Home className="w-5 h-5" /> Inicio
          </button>

          <div className={`${darkMode ? 'bg-gradient-to-r from-green-900 to-teal-900' : 'bg-gradient-to-r from-green-100 to-teal-100'} rounded-xl p-4 mb-6`}>
            <div className="flex items-center gap-3">
              <Target className={`w-6 h-6 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
              <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Fase: Antes de la lectura</span>
            </div>
          </div>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Antes de la lectura</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className={`font-bold text-lg mb-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>📚 Vocabulario previo</h3>
                <div className="space-y-3">
                  {actividadesAntes.vocabularioPrevio.map((vocab, i) => (
                    <div key={i} className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} p-4 rounded-lg`}>
                      <p className={`font-bold ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>{vocab.palabra}</p>
                      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-1`}>{vocab.definicion}</p>
                      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm italic`}>{vocab.ejemplo}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className={`font-bold text-lg mb-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>🔮 Predicciones</h3>
                <ul className="space-y-2">
                  {actividadesAntes.predicciones.map((pred, i) => (
                    <li key={i} className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} p-3 rounded-lg ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                      • {pred}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className={`font-bold text-lg mb-3 ${darkMode ? 'text-orange-400' : 'text-orange-600'}`}>💡 Conocimientos previos</h3>
                <div className={`${darkMode ? 'bg-gray-700' : 'bg-orange-50'} p-4 rounded-lg ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {actividadesAntes.activacionConocimientos}
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setScreen('planificado-durante');
                setTimerActive(true);
              }}
              className={`w-full mt-6 ${darkMode ? 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700' : 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600'} text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition hover:scale-105`}
            >
              Comenzar la lectura →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MODO PLANIFICADO - Durante
  if (screen === 'planificado-durante' && currentText) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-3xl mx-auto pt-8">
          <button onClick={() => { setScreen('home'); setTimerActive(false); }} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            <Home className="w-5 h-5" /> Inicio
          </button>

          <div className={`${darkMode ? 'bg-gradient-to-r from-blue-900 to-purple-900' : 'bg-gradient-to-r from-blue-100 to-purple-100'} rounded-xl p-4 mb-6`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Book className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Fase: Durante la lectura</span>
              </div>
              <div className={`flex items-center gap-2 ${darkMode ? 'bg-blue-800' : 'bg-white'} px-4 py-2 rounded-lg`}>
                <Clock className={`w-5 h-5 ${darkMode ? 'text-blue-300' : 'text-blue-600'}`} />
                <span className={`font-mono font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{formatTimer(timer)}</span>
              </div>
            </div>
          </div>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
            <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Tu lectura</h2>
            
            <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-xl p-6 mb-6 ${getFontSizeClass()} leading-relaxed ${darkMode ? 'text-gray-100' : 'text-gray-800'} whitespace-pre-wrap`}>
              {currentText.texto}
            </div>

            {currentText.vocabularioDestacado && currentText.vocabularioDestacado.length > 0 && (
              <div className="mb-6">
                <h3 className={`font-bold text-lg mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>📚 Vocabulario destacado:</h3>
                <div className="grid gap-3">
                  {currentText.vocabularioDestacado.map((vocab, i) => (
                    <div key={i} className={`${darkMode ? 'bg-gradient-to-r from-purple-900 to-blue-900' : 'bg-gradient-to-r from-purple-100 to-blue-100'} p-4 rounded-lg`}>
                      <span className={`font-bold ${darkMode ? 'text-purple-300' : 'text-purple-700'}`}>{vocab.palabra}:</span>
                      <span className={`ml-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{vocab.definicion}</span>
                      {vocab.ejemplo && <p className={`mt-1 text-sm italic ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{vocab.ejemplo}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => setScreen('planificado-despues')}
              className={`w-full ${darkMode ? 'bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700' : 'bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600'} text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition hover:scale-105`}
            >
              Continuar a Después →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MODO PLANIFICADO - Después
  if (screen === 'planificado-despues' && actividadesDespues && currentText) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-3xl mx-auto pt-8">
          <button onClick={() => setScreen('home')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            <Home className="w-5 h-5" /> Inicio
          </button>

          <div className={`${darkMode ? 'bg-gradient-to-r from-orange-900 to-pink-900' : 'bg-gradient-to-r from-orange-100 to-pink-100'} rounded-xl p-4 mb-6`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles className={`w-6 h-6 ${darkMode ? 'text-orange-400' : 'text-orange-600'}`} />
                <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Fase: Después de la lectura</span>
              </div>
              <div className={`flex items-center gap-2 ${darkMode ? 'bg-orange-800' : 'bg-white'} px-4 py-2 rounded-lg`}>
                <Clock className={`w-5 h-5 ${darkMode ? 'text-orange-300' : 'text-orange-600'}`} />
                <span className={`font-mono font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{formatTimer(timer)}</span>
              </div>
            </div>
          </div>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Después de la lectura</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className={`font-bold text-lg mb-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>💭 Preguntas de reflexión</h3>
                <ul className="space-y-2">
                  {actividadesDespues.reflexion.map((pregunta, i) => (
                    <li key={i} className={`${darkMode ? 'bg-gray-700' : 'bg-blue-50'} p-3 rounded-lg ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                      • {pregunta}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className={`font-bold text-lg mb-3 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>🎨 Actividad creativa</h3>
                <div className={`${darkMode ? 'bg-gray-700' : 'bg-purple-50'} p-4 rounded-lg ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {actividadesDespues.creatividad}
                </div>
              </div>

              <div>
                <h3 className={`font-bold text-lg mb-3 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>🔗 Conexión personal</h3>
                <div className={`${darkMode ? 'bg-gray-700' : 'bg-green-50'} p-4 rounded-lg ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {actividadesDespues.conexionPersonal}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setScreen('preguntas')}
                className={`flex-1 ${darkMode ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'} text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition hover:scale-105`}
              >
                Ver preguntas de comprensión
              </button>
              <button
                onClick={() => setScreen('home')}
                className={`flex-1 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} ${darkMode ? 'text-white' : 'text-gray-800'} py-4 rounded-xl text-lg font-semibold transition`}
              >
                Finalizar
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // MODO LIBRE - Texto
  if (screen === 'texto' && currentText) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-3xl mx-auto pt-8">
          <button onClick={() => setScreen('home')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            <Home className="w-5 h-5" /> Inicio
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Tu lectura</h2>
              <BookOpen className={`w-8 h-8 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
            </div>
            
            <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-xl p-6 mb-6 ${getFontSizeClass()} leading-relaxed ${darkMode ? 'text-gray-100' : 'text-gray-800'} whitespace-pre-wrap`}>
              {currentText.texto}
            </div>

            {currentText.vocabularioDestacado && currentText.vocabularioDestacado.length > 0 && (
              <div className="mb-6">
                <h3 className={`font-bold text-lg mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>📚 Vocabulario destacado:</h3>
                <div className="grid gap-3">
                  {currentText.vocabularioDestacado.map((vocab, i) => (
                    <div key={i} className={`${darkMode ? 'bg-gradient-to-r from-purple-900 to-blue-900' : 'bg-gradient-to-r from-purple-100 to-blue-100'} p-4 rounded-lg`}>
                      <span className={`font-bold ${darkMode ? 'text-purple-300' : 'text-purple-700'}`}>{vocab.palabra}:</span>
                      <span className={`ml-2 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{vocab.definicion}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={() => generarTexto()}
                className={`flex-1 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} ${darkMode ? 'text-white' : 'text-gray-800'} py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2`}
              >
                <RotateCcw className="w-5 h-5" />
                Generar otro
              </button>
              <button
                onClick={() => setScreen('preguntas')}
                className={`flex-1 ${darkMode ? 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700' : 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600'} text-white py-3 rounded-lg font-semibold transition hover:scale-105 flex items-center justify-center gap-2`}
              >
                Ver preguntas
                <Sparkles className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Preguntas de comprensión
  if (screen === 'preguntas' && currentText) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'} p-4`}>
        <div className="max-w-3xl mx-auto pt-8">
          <button onClick={() => setScreen(config.modo === 'planificado' ? 'planificado-despues' : 'texto')} className={`${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-6 flex items-center gap-2`}>
            ← Volver
          </button>

          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Preguntas de comprensión</h2>
            
            <div className="space-y-6">
              {currentText.preguntas.map((pregunta, i) => (
                <div key={i} className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} p-6 rounded-xl`}>
                  <h3 className={`font-bold text-lg mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {i + 1}. {pregunta.pregunta}
                  </h3>
                  <div className="space-y-3">
                    {pregunta.opciones.map((opcion, j) => (
                      <button
                        key={j}
                        onClick={() => !showResults && setAnswers({...answers, [i]: j})}
                        disabled={showResults}
                        className={`w-full text-left p-4 rounded-lg transition ${
                          showResults
                            ? j === pregunta.correcta
                              ? (darkMode ? 'bg-green-900 border-2 border-green-500' : 'bg-green-100 border-2 border-green-500')
                              : answers[i] === j
                                ? (darkMode ? 'bg-red-900 border-2 border-red-500' : 'bg-red-100 border-2 border-red-500')
                                : (darkMode ? 'bg-gray-600' : 'bg-gray-200')
                            : answers[i] === j
                              ? (darkMode ? 'bg-blue-900 border-2 border-blue-500' : 'bg-blue-100 border-2 border-blue-500')
                              : (darkMode ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-200 hover:bg-gray-300')
                        } ${darkMode ? 'text-white' : 'text-gray-800'} flex items-center gap-3`}
                      >
                        <span className="flex-1">{opcion}</span>
                        {showResults && j === pregunta.correcta && <Check className="w-5 h-5 text-green-500" />}
                        {showResults && answers[i] === j && j !== pregunta.correcta && <X className="w-5 h-5 text-red-500" />}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {!showResults ? (
              <button
                onClick={comprobarRespuestas}
                disabled={Object.keys(answers).length !== currentText.preguntas.length}
                className={`w-full mt-6 ${
                  Object.keys(answers).length === currentText.preguntas.length 
                    ? (darkMode ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600')
                    : (darkMode ? 'bg-gray-700' : 'bg-gray-300')
                } text-white py-4 rounded-xl text-lg font-semibold shadow-lg transition ${
                  Object.keys(answers).length === currentText.preguntas.length ? 'hover:scale-105' : 'cursor-not-allowed'
                }`}
              >
                Comprobar respuestas
              </button>
            ) : (
              <div className={`mt-6 ${darkMode ? 'bg-gradient-to-r from-purple-900 to-blue-900' : 'bg-gradient-to-r from-purple-100 to-blue-100'} p-6 rounded-xl text-center`}>
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-8 h-8 ${
                        i < Math.round((Object.values(answers).filter((a, idx) => a === currentText.preguntas[idx].correcta).length / currentText.preguntas.length) * 5)
                          ? 'text-yellow-400 fill-yellow-400'
                          : (darkMode ? 'text-gray-600' : 'text-gray-300')
                      }`}
                    />
                  ))}
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {Object.values(answers).filter((a, i) => a === currentText.preguntas[i].correcta).length} de {currentText.preguntas.length} correctas
                </h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
                  {Object.values(answers).filter((a, i) => a === currentText.preguntas[i].correcta).length === currentText.preguntas.length
                    ? '¡Excelente! ¡Has acertado todas! 🎉'
                    : Object.values(answers).filter((a, i) => a === currentText.preguntas[i].correcta).length >= currentText.preguntas.length * 0.7
                      ? '¡Muy bien! Sigue practicando 👏'
                      : '¡Buen intento! Vuelve a leer el texto 📖'}
                </p>
                <button
                  onClick={() => setScreen('home')}
                  className={`w-full ${darkMode ? 'bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700' : 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600'} text-white py-3 rounded-lg font-semibold transition hover:scale-105`}
                >
                  Nueva lectura
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default LecturApp;