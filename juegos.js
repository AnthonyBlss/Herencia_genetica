/* GENÉTICA LAB · Aprender jugando, edición de minijuegos interactivos.
   Diseño original para este proyecto. No depende de Educaplay ni envía datos.
   Los juegos sirven para practicar modelos; no pronostican rasgos individuales.
*/
(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  const missions = [
    {
      id: 1, icon: '🌸', title: 'El jardín de Mendel',
      topic: 'Herencia genética y leyes de Mendel',
      kind: 'Construir + clasificar',
      intro: 'Forma los descendientes de dos plantas Pp y descubre qué flores pueden producir.',
      science: 'Los progenitores Pp forman gametos P y p. Para este carácter del guisante, P es dominante sobre p. Las proporciones son probabilidades teóricas, no cantidades garantizadas.',
      takeaway: 'En Pp × Pp: 25 % PP, 50 % Pp y 25 % pp. Para este carácter: 75 % de flores púrpuras y 25 % blancas.',
      rounds: [
        {type: 'fill', title: 'Arma el cuadro de Punnett', instruction: 'Selecciona un genotipo y luego toca una casilla vacía. También puedes arrastrarlo. Los gametos están señalados en los bordes.',
          bank: ['PP','Pp','pp'],
          slots: [
            {id:'c1',label:'P + P',answer:'PP',why:'P + P forma PP: homocigoto dominante.'},
            {id:'c2',label:'P + p',answer:'Pp',why:'P + p forma Pp: heterocigoto.'},
            {id:'c3',label:'p + P',answer:'Pp',why:'p + P también forma Pp, independientemente del origen de los alelos.'},
            {id:'c4',label:'p + p',answer:'pp',why:'p + p forma pp: homocigoto recesivo.'}
          ],
          visual:'punnett'
        },
        {type:'sort', title:'Colorea el jardín', instruction:'Selecciona un genotipo y luego el fenotipo que tendrá la planta en este modelo.',
          bins:['Flores púrpuras 💜','Flores blancas 🤍'],
          items:[
            {id:'j1',text:'PP',answer:'Flores púrpuras 💜',why:'PP tiene dos alelos dominantes.'},
            {id:'j2',text:'Pp',answer:'Flores púrpuras 💜',why:'P determina el fenotipo en Pp.'},
            {id:'j3',text:'pp',answer:'Flores blancas 🤍',why:'pp no contiene el alelo dominante P.'}
          ]
        }
      ]
    },
    {
      id: 2, icon: '🧬', title: 'La estación de cromosomas',
      topic: 'Teoría cromosómica, genes, homocigotos y heterocigotos',
      kind: 'Clasificar + completar',
      intro: 'Ordena los genotipos y ayuda a repartir los alelos al formar gametos.',
      science: 'Los genes se encuentran en cromosomas. En la meiosis se separan los cromosomas homólogos y cada gameto recibe un alelo de cada locus autosómico considerado.',
      takeaway: 'PP y pp son homocigotos; Pp es heterocigoto. Un progenitor Pp produce gametos con P o con p (50 % de cada tipo en este modelo).',
      rounds:[
        {type:'sort',title:'¿Iguales o diferentes?', instruction:'Coloca los genotipos en el grupo adecuado.',
          bins:['Homocigoto','Heterocigoto'],
          items:[
            {id:'h1',text:'PP',answer:'Homocigoto',why:'Las dos variantes son iguales: P y P.'},
            {id:'h2',text:'Pp',answer:'Heterocigoto',why:'Tiene dos variantes diferentes: P y p.'},
            {id:'h3',text:'pp',answer:'Homocigoto',why:'Las dos variantes son iguales: p y p.'},
            {id:'h4',text:'Aa',answer:'Heterocigoto',why:'A y a son alelos diferentes del mismo locus.'}
          ]
        },
        {type:'fill',title:'Empaca dos tipos de gametos',instruction:'Un progenitor Pp puede formar dos tipos de gametos. Completa las dos bolsas.',
          bank:['P','p','Pp'],
          slots:[
            {id:'g1',label:'Gameto tipo 1',answer:'P',why:'Un gameto recibe P.'},
            {id:'g2',label:'Gameto tipo 2',answer:'p',why:'El otro tipo de gameto recibe p.'}
          ], visual:'gametes'
        }
      ]
    },
    {
      id: 3, icon:'🌺',title:'Memoria de alelos',
      topic:'Herencia intermedia, codominancia y alelos múltiples',
      kind:'Juego de memoria',
      intro:'Encuentra parejas de cartas: un concepto genético y el ejemplo que lo representa.',
      science:'La dominancia incompleta produce un fenotipo intermedio; en la codominancia se expresan ambas variantes; alelos múltiples significa que existen más de dos variantes de un locus en la población.',
      takeaway:'No todos los heterocigotos se expresan igual. Además, una persona diploide porta hasta dos alelos de cada locus autosómico, aunque haya más en la población.',
      rounds:[
        {type:'memory',title:'Descubre las parejas',instruction:'Da vuelta a dos cartas. Si el concepto coincide con el ejemplo, quedan descubiertas. Las posiciones cambian en cada partida.',
          pairs:[
            {a:'Dominancia incompleta',b:'Flor Rr rosada',why:'El fenotipo heterocigoto es intermedio entre rojo y blanco en este modelo.'},
            {a:'Codominancia',b:'MN expresa M y N',why:'Los dos antígenos se expresan a la vez en una persona MN.'},
            {a:'Alelos múltiples',b:'Sistema ABO: Iᴬ, Iᴮ, i',why:'Existen tres alelos comunes en la población para el sistema ABO.'},
            {a:'Dominancia completa',b:'Pp: flor púrpura',why:'En el ejemplo de guisante, P determina el fenotipo de Pp.'},
            {a:'Homocigoto',b:'Genotipo pp',why:'Tiene dos copias iguales del alelo.'},
            {a:'Heterocigoto',b:'Genotipo Pp',why:'Tiene dos alelos diferentes del mismo gen.'}
          ]
        }
      ]
    },
    {
      id:4,icon:'🪰',title:'La ruta del cromosoma X',
      topic:'Herencia ligada al sexo en animales y humanos; rasgos influidos por el sexo',
      kind:'Construir + relacionar',
      intro:'Combina cromosomas de una madre XᴺXⁿ y un padre XᴺY en un modelo recesivo ligado al X.',
      science:'Las variantes de genes situados en el X pueden transmitirse de forma distinta según los cromosomas sexuales. Un rasgo influido por el sexo puede estar en un autosoma y expresarse de forma distinta por factores hormonales.',
      takeaway:'Los cuatro genotipos posibles del modelo tienen 25 % de probabilidad cada uno. Herencia ligada al X y herencia influida por el sexo son conceptos distintos.',
      rounds:[
        {type:'fill',title:'Completa los cromosomas de la descendencia', instruction:'Elige la combinación correcta para cada unión de gametos. Toca una ficha y luego su casilla.',
          bank:['XᴺXᴺ','XᴺY','XᴺXⁿ','XⁿY'], visual:'xpunnett',
          slots:[
            {id:'x1',label:'Xᴺ + Xᴺ',answer:'XᴺXᴺ',why:'Recibe Xᴺ de los dos progenitores.'},
            {id:'x2',label:'Xᴺ + Y',answer:'XᴺY',why:'Recibe Xᴺ materno y Y paterno.'},
            {id:'x3',label:'Xⁿ + Xᴺ',answer:'XᴺXⁿ',why:'Es un descendiente XX heterocigoto en este modelo.'},
            {id:'x4',label:'Xⁿ + Y',answer:'XⁿY',why:'Con un único X que lleva n, en este modelo recesivo se expresa el rasgo.'}
          ]
        },
        {type:'sort', title:'No confundas estos rasgos',instruction:'Clasifica el mecanismo hereditario de cada ejemplo.',
          bins:['Ligado al cromosoma X','Influido por el sexo'],
          items:[
            {id:'xk1',text:'Daltonismo rojo-verde: modelo recesivo ligado al X',answer:'Ligado al cromosoma X',why:'Se relaciona con variantes de genes situados en el cromosoma X.'},
            {id:'xk2',text:'Color de ojos de Drosophila: ejemplo clásico ligado al X',answer:'Ligado al cromosoma X',why:'Los experimentos clásicos mostraron un gen situado en el cromosoma X.'},
            {id:'xk3',text:'Calvicie de patrón: expresión afectada por hormonas',answer:'Influido por el sexo',why:'Es un rasgo complejo y poligénico; la señalización hormonal influye en su expresión. No se representa correctamente con un único gen ligado al X.'}
          ]
        }
      ]
    },
    {
      id:5,icon:'🧪',title:'La fábrica del ADN',
      topic:'Duplicación y transcripción del ADN',
      kind:'Construye secuencias',
      intro:'Completa las bases complementarias y observa la diferencia entre una nueva hebra de ADN y el ARN mensajero.',
      science:'La duplicación utiliza ADN para sintetizar ADN. En la transcripción se sintetiza ARN desde una hebra molde de ADN; en ARN se utiliza U en lugar de T.',
      takeaway:'Con la hebra molde 3′-TACGGA-5′, la complementaria de ADN es 5′-ATGCCT-3′ y el ARNm es 5′-AUGCCU-3′.',
      rounds:[
        {type:'sequence', title:'Duplica la hebra de ADN',instruction:'Toca una base del banco para completar, de izquierda a derecha, la nueva hebra complementaria.', template:'3′—T A C G G A—5′', direction:'Nueva hebra de ADN · 5′ → 3′', alphabet:['A','T','C','G'], answer:'ATGCCT',
          explanations:['T se une con A.','A se une con T en el ADN.','C se une con G.','G se une con C.','G se une con C.','A se une con T en el ADN.']},
        {type:'sequence', title:'Transcribe el ARN mensajero',instruction:'Completa ahora el ARNm desde esa misma hebra molde. Recuerda: en el ARN aparece U en vez de T.',template:'ADN molde · 3′—T A C G G A—5′',direction:'ARNm · 5′ → 3′', alphabet:['A','U','C','G'],answer:'AUGCCU',
          explanations:['T del molde se aparea con A en el ARN.','A del molde se aparea con U en el ARN.','C del molde se aparea con G.','G del molde se aparea con C.','G del molde se aparea con C.','A del molde se aparea con U.']}
      ]
    },
    {
      id:6,icon:'🔤',title:'Construye una proteína',
      topic:'Traducción del ARNm y código genético',
      kind:'Ensambla aminoácidos',
      intro:'Un ribosoma lee los codones del ARN mensajero. Ayúdalo a armar una cadena de aminoácidos.',
      science:'El ribosoma traduce codones del ARNm en aminoácidos. En el código genético estándar, AUG codifica metionina y UGA funciona como señal de parada, no como aminoácido.',
      takeaway:'Para AUG–GCU–AAU–UGA, la cadena es metionina–alanina–asparagina; después aparece STOP.',
      rounds:[
        {type:'fill',title:'Traduce la secuencia',instruction:'Elige la ficha que corresponde a cada codón, en orden. STOP detiene el proceso y no forma parte de la proteína.',
          visual:'codons',bank:['Metionina','Alanina','Asparagina','Leucina','STOP'],
          slots:[
            {id:'t1',label:'AUG',answer:'Metionina',why:'AUG codifica metionina y suele funcionar como codón de inicio.'},
            {id:'t2',label:'GCU',answer:'Alanina',why:'GCU codifica alanina según el código genético estándar.'},
            {id:'t3',label:'AAU',answer:'Asparagina',why:'AAU codifica asparagina.'},
            {id:'t4',label:'UGA',answer:'STOP',why:'UGA es una señal de terminación, no agrega un aminoácido.'}
          ]
        }
      ]
    },
    {
      id:7,icon:'🔎',title:'Laboratorio de mutaciones',
      topic:'Mutaciones génicas, cromosómicas, genómicas y agentes mutagénicos',
      kind:'Clasifica evidencias',
      intro:'Investiga cada tarjeta y arrástrala o colócala en su categoría correcta.',
      science:'Las mutaciones pueden alterar bases, segmentos cromosómicos o el número de cromosomas. Un agente mutagénico es un factor que puede causar daño en el ADN; no es una clase de mutación.',
      takeaway:'Sustituciones, inserciones y deleciones son cambios de secuencia; una inversión es un cambio estructural; una trisomía es numérica. La radiación UV es un agente mutagénico.',
      rounds:[
        {type:'sort',title:'Clasifica las pruebas',instruction:'Selecciona cada tarjeta y después su grupo. Las tarjetas muestran ejemplos esquemáticos.',
          bins:['Mutación génica','Mutación cromosómica','Mutación genómica','Agente mutagénico'],
          items:[
            {id:'m1',text:'ATG → ACG (sustitución)',answer:'Mutación génica',why:'Se sustituye una base por otra.'},
            {id:'m2',text:'ATG → ATCG (inserción)',answer:'Mutación génica',why:'Se añade una base a la secuencia.'},
            {id:'m3',text:'ATG → AG (deleción)',answer:'Mutación génica',why:'Se pierde una base de la secuencia.'},
            {id:'m4',text:'ABCDE → ADCBE (inversión)',answer:'Mutación cromosómica',why:'Un segmento invierte su orientación dentro del cromosoma.'},
            {id:'m5',text:'Un segmento se duplica',answer:'Mutación cromosómica',why:'Es una duplicación de una región cromosómica.'},
            {id:'m6',text:'Tres copias del cromosoma 21',answer:'Mutación genómica',why:'Cambió el número de copias de un cromosoma: trisomía.'},
            {id:'m7',text:'Radiación ultravioleta',answer:'Agente mutagénico',why:'Puede dañar el ADN y aumentar el riesgo de mutación.'}
          ]
        }
      ]
    },
    {
      id:8,icon:'🧫',title:'Ordena la biotecnología',
      topic:'Ingeniería genética, aplicaciones y terapia génica',
      kind:'Ordenar + clasificar',
      intro:'Reorganiza un proceso de producción de insulina recombinante y relaciona aplicaciones de la biotecnología.',
      science:'La ingeniería genética permite modificar material genético con fines de investigación y aplicación. Un proceso real requiere instalaciones especializadas y controles. La terapia génica somática actúa en células del paciente, no en sus gametos.',
      takeaway:'La ingeniería genética se aplica en salud, agricultura e investigación, siempre con evaluación de seguridad. La terapia génica somática no es una cura universal.',
      rounds:[
        {type:'order',title:'El proceso está desordenado',instruction:'Ordena estas etapas conceptuales de producción de insulina. Usa las flechas ↑ y ↓ (también puedes arrastrar las tarjetas) y pulsa Comprobar.',
          steps:[
            {id:'o1',text:'Definir la proteína que se necesita: insulina',why:'Primero se establece el objetivo.'},
            {id:'o2',text:'Identificar la información genética correspondiente',why:'Se requiere la información que codifica la proteína.'},
            {id:'o3',text:'Utilizar un sistema adecuado de producción',why:'El sistema biológico produce la proteína bajo condiciones controladas.'},
            {id:'o4',text:'Recuperar y purificar la proteína',why:'El producto necesita separarse y purificarse.'},
            {id:'o5',text:'Realizar controles de calidad y seguridad',why:'Se evalúan identidad, calidad y seguridad antes de su uso.'}
          ]
        },
        {type:'sort',title:'¿Dónde se aplica?',instruction:'Relaciona cada ejemplo con su campo de aplicación.',
          bins:['Salud','Agricultura','Investigación'],
          items:[
            {id:'b1',text:'Insulina humana recombinante',answer:'Salud',why:'Es un medicamento biotecnológico para el tratamiento de la diabetes.'},
            {id:'b2',text:'Terapia génica somática',answer:'Salud',why:'Busca tratar determinadas enfermedades en células del paciente.'},
            {id:'b3',text:'Cultivo con resistencia a ciertas plagas',answer:'Agricultura',why:'Es una posible aplicación de ingeniería genética en cultivos.'},
            {id:'b4',text:'Estudiar la función de un gen en células',answer:'Investigación',why:'La modificación y observación de genes ayuda a comprender sus funciones.'}
          ]
        }
      ]
    }
  ];

  // Los avances de esta versión se guardan aparte de las antiguas preguntas.
  const STORE = 'genetica-lab-juegos-taller-v2';
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (_) { progress = {}; }

  let missionId = 1;
  let roundIndex = 0;
  let state = {};
  let mistakes = 0;
  let hintsUsed = 0;
  let finalFirstTry = 0;
  let isFinished = false;
  let lastFeedback = '';
  let feedbackType = 'info';
  let memoryTimer = null;
  let lastDrag = null;

  function save() { try { localStorage.setItem(STORE, JSON.stringify(progress)); } catch (_) {} }
  function mission() { return missions.find((m) => m.id === missionId); }
  function round() { return mission().rounds[roundIndex]; }
  function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function startRound() {
    const r = round();
    state = {placed:{},selected:null, matched:[], firstCard:null, secondCard:null, busy:false,
      order:r.type === 'order' ? shuffle(r.steps.map((s) => s.id)) : [],
      cards:r.type === 'memory' ? shuffle(r.pairs.flatMap((p, idx) => ([
        {id:idx+'a',pair:idx,text:p.a},{id:idx+'b',pair:idx,text:p.b}
      ]))) : [], roundDone:false, firstTryCorrect:0, tried:{}, revealedHint:false};
    lastFeedback = '';
    feedbackType = 'info';
  }
  function startMission(id, scroll = true) {
    if (memoryTimer) clearTimeout(memoryTimer);
    missionId = Number(id);
    if (!missions.some((m) => m.id === missionId)) missionId = 1;
    roundIndex = 0; mistakes = 0; hintsUsed = 0; finalFirstTry = 0;
    isFinished = false;
    startRound();
    renderAll();
    if (scroll) $('#gameMain')?.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function setFeedback(text, type='info') { lastFeedback=text; feedbackType=type; }
  function recordMistake(message) { mistakes++; setFeedback(message,'retry'); }
  function noteSuccess(message, id) {
    if (!state.tried[id]) { state.firstTryCorrect++; finalFirstTry++; }
    setFeedback(message,'correct');
  }
  function getScore() { return mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1; }
  function saveCompletion() {
    const old = progress[missionId];
    const current = {stars:getScore(),mistakes,completed:true};
    if (!old || old.stars <= current.stars) progress[missionId] = current;
    save();
  }
  function roundCompleted() {
    state.roundDone = true;
    setFeedback('¡Reto completado! Observa el resultado y avanza al siguiente nivel.','correct');
  }
  function advance() {
    if (!state.roundDone) return;
    if (roundIndex + 1 < mission().rounds.length) {
      roundIndex++;
      startRound();
    } else {
      isFinished = true;
      saveCompletion();
    }
    renderAll();
  }
  function selectToken(value) {
    if (state.roundDone) return;
    state.selected = value;
    setFeedback('Ficha seleccionada: ' + value + '. Ahora toca su destino.');
    renderGame();
  }
  function fillAt(id, value) {
    const r = round();
    const slot = r.slots.find((s) => s.id === id);
    if (!slot || state.placed[id] || state.roundDone) return;
    const answer = value || state.selected;
    if (!answer) { setFeedback('Primero selecciona una ficha del banco.'); renderGame(); return; }
    if (answer !== slot.answer) {
      state.tried[id] = true;
      recordMistake('Todavía no encaja. Pista: ' + (r.visual === 'xpunnett' ? 'combina los cromosomas indicados en la casilla.' : 'revisa las letras o el codón del espacio.'));
    } else {
      state.placed[id] = answer;
      state.selected = null;
      noteSuccess(slot.why,id);
      if (Object.keys(state.placed).length === r.slots.length) roundCompleted();
    }
    renderAll();
  }
  function sortAt(bin, itemId) {
    const r=round();
    const id=itemId || state.selected;
    if (!id || state.roundDone || state.placed[id]) return;
    const item=r.items.find((x) => x.id === id);
    if (!item) return;
    if (item.answer !== bin) {
      state.tried[id]=true;
      recordMistake('Esa categoría no corresponde. Revisa la característica principal de la tarjeta y vuelve a intentarlo.');
    } else {
      state.placed[id]=bin;
      state.selected=null;
      noteSuccess(item.why,id);
      if (Object.keys(state.placed).length === r.items.length) roundCompleted();
    }
    renderAll();
  }
  function sequencePick(value) {
    const r=round();
    if (state.roundDone) return;
    const i=Object.keys(state.placed).length;
    const expected=r.answer[i];
    if (value !== expected) {
      state.tried['s'+i]=true;
      recordMistake('Esa base no es complementaria. Comprueba si estás formando ADN o ARN.');
    } else {
      state.placed['s'+i]=value;
      noteSuccess(r.explanations[i],'s'+i);
      if (i + 1 === r.answer.length) roundCompleted();
    }
    renderAll();
  }
  function memoryFlip(id) {
    const r=round();
    if (state.roundDone || state.busy || state.matched.includes(id) || state.firstCard === id) return;
    const card=state.cards.find((c) => c.id === id);
    if (!card) return;
    if (!state.firstCard) { state.firstCard=id; setFeedback('Busca la carta que corresponde a este concepto.'); renderGame(); return; }
    state.secondCard=id;
    const first=state.cards.find((c) => c.id === state.firstCard);
    if (first.pair === card.pair) {
      const pair = r.pairs[card.pair];
      state.matched.push(first.id, card.id);
      state.firstCard=null; state.secondCard=null;
      noteSuccess(pair.why,'pair'+card.pair);
      if (state.matched.length === state.cards.length) roundCompleted();
      renderAll();
    } else {
      state.busy=true;
      mistakes++;
      setFeedback('No forman pareja. Recuerda dónde estaban y vuelve a buscar.','retry');
      renderAll();
      const currentMission=missionId, currentRound=roundIndex;
      memoryTimer=setTimeout(() => {
        if (missionId!==currentMission || roundIndex!==currentRound || isFinished) return;
        state.firstCard=null; state.secondCard=null; state.busy=false; renderGame();
      },950);
    }
  }
  function moveItem(id,direction) {
    if (state.roundDone) return;
    const pos=state.order.indexOf(id);
    const next=pos+direction;
    if (pos<0 || next<0 || next>=state.order.length) return;
    [state.order[pos],state.order[next]]=[state.order[next],state.order[pos]];
    renderGame();
  }
  function orderDrop(dragged,target) {
    if (state.roundDone) return;
    const first=state.order.indexOf(dragged), second=state.order.indexOf(target);
    if (first<0 || second<0 || first===second) return;
    state.order.splice(first,1);
    state.order.splice(second,0,dragged);
    renderGame();
  }
  function checkOrder() {
    const r=round();
    const desired=r.steps.map((s)=>s.id);
    const correct=state.order.every((id,i)=>id===desired[i]);
    if (correct) {
      noteSuccess('¡Secuencia correcta! El proceso comienza definiendo el objetivo y termina con controles de calidad y seguridad.','order');
      roundCompleted();
    } else {
      const firstWrong=state.order.findIndex((id,i)=>id!==desired[i]);
      recordMistake('El orden aún no es correcto. Revisa qué debe suceder antes de «'+r.steps[firstWrong].text+'» y reorganiza las tarjetas.');
    }
    renderAll();
  }
  function revealHint() {
    if (state.roundDone || state.revealedHint) return;
    state.revealedHint=true;
    hintsUsed++;
    renderGame();
  }
  function hintText() {
    const r=round();
    if (r.type==='memory') return 'Destapa una pareja que compare una palabra con su ejemplo, no dos ejemplos o dos definiciones.';
    if (r.type==='sort') return 'Identifica el criterio de las categorías. Lee con atención qué cambia en cada caso.';
    if (r.type==='sequence') return 'Recuerda: A–T y C–G en ADN; A–U y C–G en ARN.';
    if (r.type==='order') return 'Piensa en el recorrido: objetivo → información → producción → purificación → seguridad.';
    return 'Observa las etiquetas de cada espacio. Cada elemento del banco corresponde a una combinación concreta.';
  }

  function renderOverview() {
    const completed=missions.filter((m)=>progress[m.id]?.completed).length;
    const stars=missions.reduce((sum,m)=>sum+(progress[m.id]?.stars || 0),0);
    $('#gamesOverview').innerHTML = `<div><span class="games-overview-kicker">LABORATORIO DE JUEGOS</span>
        <strong>${completed} de 8 misiones completadas</strong><span>⭐ ${stars} de 24 estrellas · Sin registro, guardado en este navegador.</span></div>
      <div class="games-overview-side"><div class="game-track" role="progressbar" aria-label="Misiones completadas" aria-valuemin="0" aria-valuemax="8" aria-valuenow="${completed}"><span style="width:${completed/8*100}%"></span></div>
      <button type="button" id="clearGameProgress" class="game-clear">↺ Borrar progreso</button></div>`;
    $('#clearGameProgress').onclick = () => {
      if (confirm('¿Borrar las estrellas guardadas en este navegador?')) {
        progress={}; save(); renderOverview(); renderTopics();
      }
    };
  }
  function renderTopics() {
    $('#gameTopicGrid').innerHTML=missions.map((m)=>{
      const complete=progress[m.id]?.completed;
      return `<button class="game-topic ${m.id===missionId?'active':''}" type="button" data-mission="${m.id}" aria-pressed="${m.id===missionId}">
        <span class="game-topic-icon">${m.icon}</span><span class="game-topic-number">TEMA ${m.id}</span><strong>${escapeHTML(m.title)}</strong>
        <small>${escapeHTML(m.topic)}</small><span class="game-topic-kind">${escapeHTML(m.kind)}</span>
        <span class="game-topic-status">${complete?'⭐'.repeat(progress[m.id].stars):'Por descubrir'}</span></button>`;
    }).join('');
  }
  function renderFill(r) {
    const bank=`<div class="play-bank" aria-label="Fichas para completar">${r.bank.map((value)=>`<button class="play-token ${state.selected===value?'is-selected':''}" type="button" draggable="true" data-pick="${escapeHTML(value)}" aria-pressed="${state.selected===value}" ${state.roundDone?'disabled':''}>${escapeHTML(value)}</button>`).join('')}</div>`;
    const slots = r.slots.map((slot,i)=>`<button type="button" class="play-slot ${state.placed[slot.id]?'is-filled':''}" data-slot="${slot.id}" ${state.placed[slot.id] || state.roundDone?'disabled':''} aria-label="${escapeHTML(slot.label)}, ${state.placed[slot.id] || 'sin completar'}"><small>${escapeHTML(slot.label)}</small><strong>${escapeHTML(state.placed[slot.id] || '¿?')}</strong></button>`);
    if (r.visual==='punnett' || r.visual==='xpunnett') {
      const maternal = r.visual==='punnett'? ['P','p'] : ['Xᴺ','Xⁿ'];
      const paternal = r.visual==='punnett'? ['P','p'] : ['Xᴺ','Y'];
      return `<div class="play-punnett"><div class="play-axis">♀ × ♂</div><div class="play-axis">${paternal[0]}</div><div class="play-axis">${paternal[1]}</div>
        <div class="play-axis">${maternal[0]}</div>${slots[0]}${slots[1]}<div class="play-axis">${maternal[1]}</div>${slots[2]}${slots[3]}</div>${bank}`;
    }
    if (r.visual==='codons') return `<div class="play-note">ARNm 5′ → 3′: AUG · GCU · AAU · UGA</div><div class="play-slots">${slots.join('')}</div>${bank}`;
    if (r.visual==='gametes') return `<div class="play-parent">🧬 <strong>P</strong> <strong>p</strong> <span>→ meiosis →</span> 🧫</div><div class="play-slots">${slots.join('')}</div>${bank}`;
    return `<div class="play-slots">${slots.join('')}</div>${bank}`;
  }
  function renderSort(r) {
    const pending=r.items.filter((item)=>!state.placed[item.id]);
    const pool=`<div class="play-sort-pool">${pending.length? pending.map((item)=>`<button type="button" draggable="true" data-pick="${item.id}" class="play-sort-card ${state.selected===item.id?'is-selected':''}" aria-pressed="${state.selected===item.id}">${escapeHTML(item.text)}</button>`).join(''):'<span class="play-pool-empty">¡Clasificaste todas las tarjetas! 🎉</span>'}</div>`;
    const bins = `<div class="play-bins">${r.bins.map((bin)=>{
      const items=r.items.filter((item)=>state.placed[item.id]===bin);
      return `<button class="play-bin" type="button" data-bin="${escapeHTML(bin)}" ${state.roundDone?'disabled':''}><strong>${escapeHTML(bin)}</strong><span>${items.map((item)=>`<i>${escapeHTML(item.text)}</i>`).join('') || 'Deposita aquí una tarjeta'}</span></button>`;
    }).join('')}</div>`;
    return `<div class="play-sort-help">1. Elige una tarjeta &nbsp; → &nbsp; 2. Toca su categoría (o arrástrala).</div>${pool}${bins}`;
  }
  function renderMemory() {
    return `<div class="play-memory" aria-label="Cartas de memoria">${state.cards.map((c,i)=>{
      const visible=state.matched.includes(c.id) || state.firstCard===c.id || state.secondCard===c.id;
      return `<button type="button" data-flip="${c.id}" class="play-memory-card ${visible?'is-up':''} ${state.matched.includes(c.id)?'is-matched':''}" aria-label="Carta ${i+1}: ${visible?escapeHTML(c.text):'oculta'}" ${state.matched.includes(c.id)||state.busy?'disabled':''}><span>${visible?escapeHTML(c.text):'✧'}</span></button>`;
    }).join('')}</div><p class="play-counter">Parejas encontradas: ${state.matched.length/2} / ${state.cards.length/2}</p>`;
  }
  function renderSequence(r) {
    const i=Object.keys(state.placed).length;
    return `<div class="play-sequence-context">${escapeHTML(r.template)}</div>
      <p class="play-sequence-label">${escapeHTML(r.direction)}</p>
      <div class="play-sequence-slots">${[...r.answer].map((_,index)=>`<span class="play-base ${index===i&&!state.roundDone?'is-next':''} ${state.placed['s'+index]?'is-done':''}">${state.placed['s'+index]||'?'}</span>`).join('')}</div>
      <div class="play-bank play-base-bank">${r.alphabet.map((base)=>`<button class="play-token" type="button" data-base="${base}" ${state.roundDone?'disabled':''}>${base}</button>`).join('')}</div>
      <p class="play-counter">Base ${Math.min(i+1,r.answer.length)} de ${r.answer.length} · Construye de izquierda a derecha</p>`;
  }
  function renderOrder(r) {
    return `<ol class="play-order" aria-label="Ordena las fases">${state.order.map((id,pos)=>{
      const step=r.steps.find((s)=>s.id===id);
      return `<li data-order-item="${id}" draggable="${!state.roundDone}"><span class="play-order-num">${pos+1}</span><strong>${escapeHTML(step.text)}</strong>
        <span class="play-order-controls"><button type="button" data-move-up="${id}" ${pos===0||state.roundDone?'disabled':''} aria-label="Subir etapa ${pos+1}">↑</button>
        <button type="button" data-move-down="${id}" ${pos===state.order.length-1||state.roundDone?'disabled':''} aria-label="Bajar etapa ${pos+1}">↓</button></span></li>`;
    }).join('')}</ol><button type="button" class="btn btn-primary play-check" data-check-order ${state.roundDone?'disabled':''}>✓ Comprobar orden</button>`;
  }
  function renderActivity(r) {
    switch(r.type){
      case 'fill':return renderFill(r);
      case 'sort':return renderSort(r);
      case 'memory':return renderMemory(r);
      case 'sequence':return renderSequence(r);
      case 'order':return renderOrder(r);
      default:return '';
    }
  }
  function renderGame() {
    const root=$('#gameMain');
    if (!root) return;
    const m=mission();
    if (isFinished) {
      const stars=getScore();
      root.innerHTML=`<div class="card play-finish"><span class="play-finish-symbol">🏅</span><span class="tag">MISIÓN COMPLETADA</span><h2>¡Terminaste ${escapeHTML(m.title)}!</h2>
        <div class="play-finish-stars">${'⭐'.repeat(stars)}</div><p>Has resuelto ${m.rounds.length} ${m.rounds.length===1?'actividad':'actividades'} con ${mistakes} ${mistakes===1?'intento incorrecto':'intentos incorrectos'}. ¡Puedes repetir para mejorar!</p>
        <div class="play-lesson"><strong>Aprendiste:</strong> ${escapeHTML(m.takeaway)}</div>
        <div class="play-end-actions"><button class="btn btn-dark" type="button" data-game-restart>↺ Repetir misión</button><button class="btn btn-primary" type="button" data-game-next>Continuar con el tema ${missionId===8?1:missionId+1} →</button></div></div>`;
      return;
    }
    const r=round();
    const count=r.type==='memory'?r.pairs.length:r.type==='sort'?r.items.length:r.type==='order'?r.steps.length:r.type==='sequence'?r.answer.length:r.slots.length;
    const done=r.type==='memory'?state.matched.length/2:r.type==='order'?(state.roundDone?count:0):Object.keys(state.placed).length;
    root.innerHTML=`<div class="play-layout">
      <aside class="card play-intro"><span class="tag">TEMA ${m.id} · ${escapeHTML(m.kind)}</span><span class="play-hero-icon">${m.icon}</span><h3>${escapeHTML(m.title)}</h3>
        <p>${escapeHTML(m.intro)}</p><div class="play-science"><strong>🌱 Descubre</strong><p>${escapeHTML(m.science)}</p></div>
        <button type="button" class="game-side-restart" data-game-restart>↺ Reiniciar misión</button></aside>
      <div class="card play-panel"><div class="play-level-heading"><span>ETAPA ${roundIndex+1} DE ${m.rounds.length}</span><span>${done} / ${count} completados</span></div>
        <div class="game-track"><span style="width:${100*done/count}%"></span></div>
        <h3>${escapeHTML(r.title)}</h3><p class="play-instruction">${escapeHTML(r.instruction)}</p>
        <div class="play-activity">${renderActivity(r)}</div>
        ${lastFeedback?`<div class="play-feedback ${feedbackType}" role="status">${escapeHTML(lastFeedback)}</div>`:''}
        ${state.revealedHint?`<div class="play-hint"><strong>💡 Pista:</strong> ${escapeHTML(hintText())}</div>`:''}
        <div class="play-actions"><button type="button" class="game-hint-btn" data-game-hint ${state.revealedHint||state.roundDone?'disabled':''}>💡 Pedir una pista</button>
        ${state.roundDone?`<button type="button" class="btn btn-primary" data-game-advance>${roundIndex+1<m.rounds.length?'Siguiente etapa →':'Ver mi resultado →'}</button>`:'<span>Aprende a tu ritmo, sin cronómetro.</span>'}</div>
      </div></div>`;
  }
  function renderAll(){renderOverview();renderTopics();renderGame();}

  $('#gameTopicGrid').addEventListener('click',(event)=>{
    const el=event.target.closest('[data-mission]');
    if (el) startMission(el.dataset.mission);
  });
  $('#gameMain').addEventListener('click',(event)=>{
    const el=event.target.closest('button');
    if (!el) return;
    const d=el.dataset;
    if ('pick' in d) selectToken(d.pick);
    else if ('slot' in d) fillAt(d.slot);
    else if ('bin' in d) sortAt(d.bin);
    else if ('base' in d) sequencePick(d.base);
    else if ('flip' in d) memoryFlip(d.flip);
    else if ('moveUp' in d) moveItem(d.moveUp,-1);
    else if ('moveDown' in d) moveItem(d.moveDown,1);
    else if ('checkOrder' in d) checkOrder();
    else if ('gameHint' in d) revealHint();
    else if ('gameAdvance' in d) advance();
    else if ('gameRestart' in d) startMission(missionId,false);
    else if ('gameNext' in d) startMission(missionId===8?1:missionId+1);
  });
  const gameRoot=$('#gameMain');
  gameRoot.addEventListener('dragstart',(event)=>{
    const token=event.target.closest('[data-pick]');
    const ordered=event.target.closest('[data-order-item]');
    if (token) lastDrag={kind:'pick',value:token.dataset.pick};
    else if(ordered) lastDrag={kind:'order',value:ordered.dataset.orderItem};
    else lastDrag=null;
    if(lastDrag && event.dataTransfer){event.dataTransfer.setData('text/plain',lastDrag.value);event.dataTransfer.effectAllowed='move';}
  });
  gameRoot.addEventListener('dragover',(event)=>{
    const target=event.target.closest('[data-bin],[data-slot],[data-order-item]');
    if(target && lastDrag){event.preventDefault();if(event.dataTransfer)event.dataTransfer.dropEffect='move';}
  });
  gameRoot.addEventListener('drop',(event)=>{
    const target=event.target.closest('[data-bin],[data-slot],[data-order-item]');
    if(!target||!lastDrag)return;
    event.preventDefault();
    if(lastDrag.kind==='pick' && target.dataset.bin)sortAt(target.dataset.bin,lastDrag.value);
    else if(lastDrag.kind==='pick' && target.dataset.slot)fillAt(target.dataset.slot,lastDrag.value);
    else if(lastDrag.kind==='order' && target.dataset.orderItem)orderDrop(lastDrag.value,target.dataset.orderItem);
    lastDrag=null;
  });
  document.addEventListener('click',(event)=>{
    const shortcut=event.target.closest('[data-game]');
    if (!shortcut) return;
    const id=Number(shortcut.dataset.game);
    if (!Number.isInteger(id)) return;
    if (typeof go==='function') go('juegos');
    startMission(id);
  });
  window.GeneticaGames = {
    open(id){if(typeof go==='function')go('juegos');startMission(id);},
    getProgress(){return {...progress};},
    // Utilidad de comprobación de funcionamiento sin alterar la interfaz.
    getCurrent(){return {missionId,roundIndex,roundType:round().type,completed:isFinished,mistakes};}
  };
  startMission(1,false);
})();
