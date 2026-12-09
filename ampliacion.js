/* Ampliación de Genética Lab: ocho temas, cuatro prácticas adicionales.
   Conserva el motor mendeliano, las lecciones y las estadísticas existentes. */
(() => {
  'use strict';
  const one = (s) => document.querySelector(s);
  const all = (s) => Array.from(document.querySelectorAll(s));
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const TOPICS = [
    {n:1,title:'Herencia genética y Mendel',desc:'Leyes de Mendel, genotipos y fenotipos.',lesson:'Las leyes de Mendel',lab:'cruces'},
    {n:2,title:'Teoría cromosómica',desc:'Cromosomas, genes, homocigotos, heterocigotos y dominancia.',lesson:'Teoría cromosómica de la herencia',lab:'cromosomas'},
    {n:3,title:'Interacciones alélicas',desc:'Herencia intermedia, codominancia y alelos múltiples.',lesson:'Modelos no clásicos',lab:'alelos'},
    {n:4,title:'Herencia ligada al sexo',desc:'Ejemplos animales y humanos; caracteres influidos por el sexo.',lesson:'Caracteres influidos por el sexo en humanos',lab:'sexo'},
    {n:5,title:'Duplicación y transcripción',desc:'Cómo se copia el ADN y cómo se forma ARN.',lesson:'Duplicación y transcripción del ADN',lab:'duplicacion'},
    {n:6,title:'Traducción y código genético',desc:'Cómo se leen codones del ARNm para formar proteínas.',lesson:'Traducción y código genético',lab:'traduccion'},
    {n:7,title:'Las mutaciones',desc:'Cambios génicos, cromosómicos, genómicos y mutágenos.',lesson:'Mutaciones y agentes mutagénicos',lab:'mutacion'},
    {n:8,title:'Ingeniería genética',desc:'Aplicaciones científicas y terapia génica.',lesson:'Ingeniería genética y terapia génica',lab:'ingenieria'}
  ];
  one('#temarioGrid').innerHTML = TOPICS.map(t => `<article class="curriculum-card"><span class="curriculum-num">TEMA ${t.n.toString().padStart(2,'0')}</span><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p><div class="curriculum-actions"><button type="button" data-lesson-title="${esc(t.lesson)}">📖 Ver lección</button><button type="button" data-practice="${esc(t.lab)}">⚗ Practicar</button><button type="button" class="curriculum-play" data-game="${t.n}">🎮 Jugar</button></div></article>`).join('');
  all('[data-lesson-title]').forEach(b => b.addEventListener('click', () => {
    STATE.lessonLevel='todos';all('[data-level]').forEach(x=>x.classList.toggle('active',x.dataset.level==='todos'));
    renderLessons();
    const title=b.dataset.lessonTitle, card=all('#learnGrid .learn-card').find(x=>x.querySelector('h3')?.textContent===title);
    if(card){card.scrollIntoView({behavior:'smooth',block:'center'});card.classList.add('open');const btn=card.querySelector('.learn-more');if(btn){btn.setAttribute('aria-expanded','true');btn.textContent='− Mostrar menos'}}
  }));
  function switchPanel(id){
    if(!one('#mol-'+id))return;
    all('.molecular-panel').forEach(p=>{let active=p.id==='mol-'+id;p.classList.toggle('active',active);p.hidden=!active});
    all('[data-mol-tab]').forEach(b=>{const a=b.dataset.molTab===id;b.classList.toggle('active',a);b.setAttribute('aria-selected',String(a));b.tabIndex=a?0:-1});
  }
  function practice(which){
    if(which==='alelos'){go('modelos');return}
    if(which==='sexo'){chooseMode('x');go('laboratorio');return}
    if(which==='cruces'){go('laboratorio');one('#modelSelect').focus();return}
    const panel=which==='duplicacion'||which==='traduccion'?'adn':which;
    go('laboratorio');switchPanel(panel);
    if(which==='duplicacion')one('#dnaStage').value='duplicacion';
    if(which==='traduccion')one('#dnaStage').value='traduccion';
    if(panel==='adn')renderDna();
    one('#molecularSection').scrollIntoView({behavior:'smooth',block:'start'});
  }
  all('[data-practice]').forEach(b=>b.addEventListener('click',()=>practice(b.dataset.practice)));
  all('[data-mol-tab]').forEach(b=>b.addEventListener('click',()=>switchPanel(b.dataset.molTab)));
  all('[data-go-genetic-mode]').forEach(b=>b.addEventListener('click',()=>{chooseMode(b.dataset.goGeneticMode);go('laboratorio')}));
  // Código genético estándar del ARNm; se excluyen códigos mitocondriales alternativos.
  const CODES={};
  const groups={
    'Fenilalanina':'UUU UUC','Leucina':'UUA UUG CUU CUC CUA CUG',
    'Isoleucina':'AUU AUC AUA','Metionina':'AUG', 'Valina':'GUU GUC GUA GUG',
    'Serina':'UCU UCC UCA UCG AGU AGC','Prolina':'CCU CCC CCA CCG',
    'Treonina':'ACU ACC ACA ACG','Alanina':'GCU GCC GCA GCG',
    'Tirosina':'UAU UAC','Histidina':'CAU CAC','Glutamina':'CAA CAG',
    'Asparagina':'AAU AAC','Lisina':'AAA AAG','Ácido aspártico':'GAU GAC',
    'Ácido glutámico':'GAA GAG','Cisteína':'UGU UGC','Triptófano':'UGG',
    'Arginina':'CGU CGC CGA CGG AGA AGG','Glicina':'GGU GGC GGA GGG',
    'STOP':'UAA UAG UGA'
  };
  Object.entries(groups).forEach(([amino,seq])=>seq.split(' ').forEach(c=>CODES[c]=amino));
  if(Object.keys(CODES).length!==64)throw Error('El código genético debe contener 64 codones.');
  const DCOMP={A:'T',T:'A',C:'G',G:'C'},RNACOMP={A:'U',T:'A',G:'C',C:'G'};
  const compDna=s=>[...s].map(c=>DCOMP[c]).join('');
  const transcribe=s=>[...s].map(c=>RNACOMP[c]).join('');
  const fromCoding=s=>s.replace(/T/g,'U');
  const cleanInput=(s,kind='dna')=>s.toUpperCase().replace(/\s/g,'');
  function validateSequence(s,alphabet='ATCG'){
    if(!s||s.length>60)throw Error('Escribe una secuencia entre 1 y 60 bases.');
    if([...s].some(c=>!alphabet.includes(c)))throw Error(`Usa solamente las letras ${alphabet.split('').join(', ')}.`);
    return s;
  }
  function splitTriplets(seq){let parts=[];for(let i=0;i<seq.length;i+=3)parts.push(seq.slice(i,i+3));return parts}
  function translate(seq){
    const codons=splitTriplets(seq),read=[],amino=[];let stopped=false;
    for(const codon of codons){
      if(codon.length<3){read.push({codon,aa:'Incompleto',kind:'partial'});break}
      const aa=CODES[codon];read.push({codon,aa,kind:aa==='STOP'?'stop':'normal'});
      if(aa==='STOP'){stopped=true;break}amino.push(aa);
    }
    return {codons:read,amino,stopped,hasStart:seq.startsWith('AUG')};
  }
  const sequence=(label,s,cls='')=>`<div class="sequence-row ${cls}"><span class="sequence-label">${esc(label)}</span><code>${esc(splitTriplets(s).join('  '))}</code></div>`;
  const translated=(rna)=>{const t=translate(rna);return `<div class="mol-codon-table">${t.codons.map(c=>`<div class="codon-chip ${c.kind==='stop'?'stop':''}"><strong>${esc(c.codon)}</strong><span>${esc(c.aa)}</span></div>`).join('')}</div><div class="mol-good"><strong>Cadena representada:</strong> ${esc(t.amino.join(' — ')||'Ningún aminoácido antes de la señal de parada')}${t.stopped?' · STOP':''}</div>${t.hasStart?'':'<div class="mol-note">La secuencia no comienza con AUG. Mostramos la lectura del marco seleccionado para practicar codones; en una célula la iniciación requiere señales y factores específicos.</div>'}${t.codons.some(x=>x.kind==='partial')?'<p class="mol-small">Las bases sueltas del último grupo no forman un codón completo.</p>':''}`};
  function renderDna(){
    const el=one('#dnaOutput');try{
      const template=validateSequence(cleanInput(one('#dnaTemplate').value));
      const coding=compDna(template),rna=transcribe(template),stage=one('#dnaStage').value;
      let html='';
      if(stage==='duplicacion'){
        html=`<span class="tag">Duplicación · ADN → ADN</span><h3>Dos moléculas de ADN a partir de una</h3><p>Las hebras se separan y cada una sirve de molde para sintetizar su complemento. En el modelo semiconservativo, cada doble hélice hija contiene una hebra antigua y otra recién sintetizada.</p>${sequence('Hebra original 1 · 5′→3′',coding)}${sequence('Hebra original 2 · 3′→5′',template,'alt')}<div class="mol-steps"><div class="mol-step"><small>Molécula hija 1</small><strong>Original 1 + nueva complementaria</strong></div><div class="mol-step"><small>Molécula hija 2</small><strong>Original 2 + nueva complementaria</strong></div></div><div class="mol-good">Cada molécula resultante contiene la misma secuencia complementaria de bases, suponiendo que la copia ocurre sin errores.</div>`;
      } else if(stage==='transcripcion'){
        html=`<span class="tag">Transcripción · ADN → ARN</span><h3>Del ADN molde al ARN mensajero</h3><p>La ARN polimerasa utiliza la hebra molde de ADN orientada 3′→5′ y sintetiza ARN 5′→3′, emparejando A–U, T–A, C–G y G–C.</p>${sequence('ADN molde · 3′→5′',template)}${sequence('ARN mensajero · 5′→3′',rna,'alt')}<div class="mol-steps"><div class="mol-step"><small>En ADN</small><strong>Se utiliza T (timina)</strong></div><div class="mol-step"><small>En ARN</small><strong>Se utiliza U (uracilo)</strong></div></div><p class="mol-small">Este ejemplo muestra la síntesis de un transcrito corto; en eucariotas, muchos ARNm requieren procesamiento adicional.</p>`;
      } else {
        html=`<span class="tag purple">Traducción · ARNm → proteína</span><h3>Lee los codones y forma una cadena</h3><p>En el ribosoma, cada triplete del ARN mensajero se interpreta según el código genético estándar. El codón AUG suele iniciar la traducción y especifica metionina; UAA, UAG y UGA son señales de terminación.</p>${sequence('ADN molde · 3′→5′',template)}${sequence('ARN mensajero · 5′→3′',rna,'alt')}${translated(rna)}<div class="codon-finder"><label for="codonFinder">🔎 Consulta cualquier codón del código genético estándar</label><select id="codonFinder">${Object.keys(CODES).sort().map(c=>`<option value="${c}" ${c==='AUG'?'selected':''}>${c}</option>`).join('')}</select><span class="codon-answer" id="codonAnswer">Metionina</span></div><p class="mol-small">Se muestra la lectura del ARNm desde el primer triplete, hasta el primer codón de parada o el final de la secuencia.</p>`;
      }
      el.innerHTML=html;
      const finder=one('#codonFinder');
      if(finder)finder.addEventListener('change',()=>{one('#codonAnswer').textContent=CODES[finder.value]||'Codón no reconocido'});
    }catch(e){el.innerHTML=`<div class="mol-error" role="alert">${esc(e.message)}</div>`}
  }
  one('#dnaRun').addEventListener('click',renderDna);one('#dnaStage').addEventListener('change',renderDna);
  one('#dnaReset').addEventListener('click',()=>{one('#dnaTemplate').value='TACCGATTAACT';one('#dnaStage').value='duplicacion';renderDna()});
  function mutationChange(original,type){
    const at=Math.min(4,original.length-1),base=original[at];
    if(type==='sustitucion'){
      const next={A:'G',G:'A',C:'T',T:'C'}[base];
      return {mutated:original.slice(0,at)+next+original.slice(at+1),description:`En la posición ${at+1}, ${base} fue reemplazada por ${next}.`};
    }
    if(type==='insercion')return {mutated:original.slice(0,at)+'A'+original.slice(at),description:`Se insertó una A en la posición ${at+1}.`};
    return {mutated:original.slice(0,at)+original.slice(at+1),description:`Se eliminó la base ${base} de la posición ${at+1}.`};
  }
  function chromosomeChips(seq,highlight){return `<div class="chrom-row">${seq.map((s,i)=>`<span class="chrom-segment ${highlight?.includes(i)?'affected':''}">${esc(s)}</span>`).join('')}</div>`}
  function chromosomeStructural(kind){
    const normal=['A','B','C','D','E','F'];let changed=[],detail='',second='';
    if(kind==='cromo_delecion'){changed=['A','B','D','E','F'];detail='Se pierde el segmento C. Puede perderse información genética.'}
    if(kind==='cromo_duplicacion'){changed=['A','B','C','C','D','E','F'];detail='El segmento C aparece dos veces. Hay material adicional.'}
    if(kind==='cromo_inversion'){changed=['A','B','E','D','C','F'];detail='El tramo C–D–E cambia su orientación dentro del cromosoma.'}
    if(kind==='cromo_translocacion'){
      changed=['A','B','C','4','5','6'];second=`<p>Segundo cromosoma: segmentos ilustrativos intercambiados</p>${chromosomeChips(['1','2','3','D','E','F'],[3,4,5])}`;
      detail='Dos cromosomas intercambian fragmentos. Una translocación puede ser equilibrada o no; sus consecuencias dependen de los puntos de ruptura.'
    }
    return `<span class="tag purple">Mutación cromosómica · estructura</span><h3>Comparación de segmentos</h3><p>Las letras representan segmentos imaginarios de un cromosoma, no genes reales.</p><span class="sequence-label">ANTES</span>${chromosomeChips(normal)}<span class="sequence-label">DESPUÉS</span>${chromosomeChips(changed,kind==='cromo_delecion'?[2]:[2,3,4])}${second}<div class="mol-good">${esc(detail)}</div><p class="mol-small">Estas alteraciones modifican la estructura cromosómica y no se describen mediante una traducción de codones aislada.</p>`;
  }
  function genomicChange(kind){
    const t=kind==='gen_trisomia',n=t?3:1;
    return `<span class="tag purple">Mutación genómica · número de cromosomas</span><h3>${t?'Trisomía':'Monosomía'}</h3><p>En este esquema se representa un cromosoma particular en una célula diploide. Lo habitual son dos copias homólogas de ese cromosoma; una aneuploidía cambia su número.</p><div class="chrom-homolog"><strong>Situación de referencia: 2 copias</strong><div class="chrom-row"><span class="chrom-segment">1</span><span class="chrom-segment">2</span></div></div><div class="chrom-homolog"><strong>Situación ilustrada: ${n} ${n===1?'copia':'copias'}</strong><div class="chrom-row">${Array.from({length:n},(_,i)=>`<span class="chrom-segment ${i===2?'affected':''}">${i+1}</span>`).join('')}</div></div><div class="mol-good">${t?'Trisomía: hay una tercera copia de ese cromosoma.':'Monosomía: falta una de las dos copias de ese cromosoma.'} Un error en la segregación cromosómica puede originar aneuploidías.</div><p class="mol-small">No todas las aneuploidías son compatibles con el desarrollo; el efecto depende del cromosoma implicado.</p>`;
  }
  function renderMutation(){
    const output=one('#mutationOutput'),kind=one('#mutationKind').value;
    if(kind.startsWith('cromo_')){output.innerHTML=chromosomeStructural(kind);return}
    if(kind.startsWith('gen_')){output.innerHTML=genomicChange(kind);return}
    try{
      const coding=validateSequence(cleanInput(one('#mutationDna').value));
      const changed=mutationChange(coding,kind),rna=fromCoding(coding),mutRna=fromCoding(changed.mutated),before=translate(rna),after=translate(mutRna),label={sustitucion:'Sustitución',insercion:'Inserción',delecion:'Deleción'}[kind];
      output.innerHTML=`<span class="tag">Mutación génica · ${esc(label)}</span><h3>¿Qué cambió en la secuencia?</h3><p>${esc(changed.description)} Compara la lectura del mismo marco en ambos casos.</p>${sequence('ADN original · 5′→3′',coding)}${sequence('ADN modificado · 5′→3′',changed.mutated,'warn')}<div class="mol-steps"><div class="mol-step"><small>ARNm inicial</small><strong>${esc(splitTriplets(rna).join(' · '))}</strong></div><div class="mol-step"><small>ARNm modificado</small><strong>${esc(splitTriplets(mutRna).join(' · '))}</strong></div></div><div class="mol-good"><strong>Antes:</strong> ${esc(before.amino.join(' — ')||'Sin aminoácidos')} ${before.stopped?'· STOP':''}<br><strong>Después:</strong> ${esc(after.amino.join(' — ')||'Sin aminoácidos')} ${after.stopped?'· STOP':''}</div>${kind==='sustitucion'?'<div class="mol-note">Una sustitución puede cambiar un aminoácido, no cambiarlo o generar una señal de terminación. Depende del codón afectado.</div>':'<div class="mol-note">Una inserción o deleción de una base en una región codificante suele desplazar el marco de lectura. El efecto puede ser muy diferente del original.</div>'}<p class="mol-small">Este ejemplo emplea una secuencia codificante continua y el código genético estándar. No refleja automáticamente el efecto biológico de una variante en un organismo.</p>`;
    }catch(e){output.innerHTML=`<div class="mol-error" role="alert">${esc(e.message)}</div>`}
  }
  one('#mutationRun').addEventListener('click',renderMutation);one('#mutationKind').addEventListener('change',renderMutation);
  function renderChromosome(){
    const genotype=one('#chromosomeGenotype').value;
    const counts=[...genotype].reduce((obj,c)=>(obj[c]=(obj[c]||0)+1,obj),{});
    const gametes=Object.entries(counts).map(([allele,n])=>({allele,pct:Math.round(n/2*100)}));
    one('#chromosomeOutput').innerHTML=`<span class="tag">Teoría cromosómica · segregación</span><h3>Dos cromosomas homólogos, dos alelos</h3><p>Para un locus autosómico de un individuo diploide, representamos las dos copias homólogas. Cada gameto recibe una copia de ese cromosoma y, por tanto, un solo alelo de este locus.</p><div class="chrom-homolog"><span class="sequence-label">Par homólogo (individuo ${genotype[0]===genotype[1]?'homocigoto':'heterocigoto'})</span>${chromosomeChips([...genotype],genotype==='Pp'?[1]:[])}</div><div class="mol-arrow">↓ Meiosis (segregación de alelos)</div><div class="gamete-icons">${gametes.map(g=>`<div><b>${esc(g.allele)}</b><span>${g.pct} % de los gametos</span></div>`).join('')}</div><div class="mol-good">${genotype==='Pp'?'Un heterocigoto produce aproximadamente la mitad de gametos con P y la mitad con p en este modelo.':'Al ser homocigoto, todos los gametos representados llevan el mismo alelo de ese locus.'}</div><p class="mol-small">Las frecuencias mostradas son teóricas bajo segregación mendeliana regular; no representan el reparto del genoma completo.</p>`;
  }
  one('#chromosomeRun').addEventListener('click',renderChromosome);one('#chromosomeGenotype').addEventListener('change',renderChromosome);
  one('#chromosomeTryCross').addEventListener('click',()=>{chooseMode('flor');go('laboratorio')});
  const APPLICATIONS={
    insulina:{
      title:'Producción de insulina recombinante',
      desc:'Se emplean sistemas biológicos modificados para fabricar una proteína de interés médico. Después, se purifica y se controla su calidad.',
      steps:['Identificar la proteína buscada','Diseñar un sistema de expresión','Producir y purificar','Comprobar calidad y seguridad'],
      details:[
        'La insulina es una proteína que participa en el control de la glucosa. Para producir una versión humana mediante biotecnología, se identifica la información genética que la codifica.',
        'Especialistas eligen un sistema biológico capaz de expresar esa información genética. Se trata de una etapa de diseño y evaluación, no de una mezcla que pueda hacerse en casa.',
        'El sistema productor fabrica la proteína en condiciones controladas. Luego se procesa y purifica para separar la insulina de otras sustancias.',
        'Antes de utilizarse como medicamento, se comprueban la identidad, la calidad, la eficacia y la seguridad conforme a los controles correspondientes.'
      ],
      questions:[
        '¿Por qué es importante identificar qué proteína se necesita?',
        '¿Por qué no basta con colocar información genética en cualquier célula?',
        '¿Por qué hay que purificar una proteína antes de usarla como medicamento?',
        '¿Por qué se realizan controles de calidad y seguridad?'
      ],
      benefit:'Puede permitir la producción de medicamentos como la insulina humana.',
      limit:'Requiere procedimientos industriales y estrictos controles de calidad; esta actividad no los reproduce.'
    },
    agricultura:{
      title:'Cultivos con características modificadas',
      desc:'La biotecnología permite estudiar y modificar ciertas características de las plantas, por ejemplo su respuesta frente a determinadas plagas.',
      steps:['Definir la característica','Elegir una estrategia genética','Obtener y evaluar plantas','Evaluar efectos y cumplir normas'],
      details:[
        'Primero se define qué característica agrícola se desea estudiar, como la resistencia frente a una plaga concreta. La característica debe poder medirse.',
        'Los investigadores consideran distintas estrategias para conseguir el cambio. La elección depende del cultivo, del rasgo y de la evidencia científica disponible.',
        'Se estudian las plantas obtenidas para comprobar si presentan la característica buscada y si mantienen otras propiedades importantes.',
        'Se evalúan riesgos, beneficios y posibles efectos ambientales o alimentarios; la autorización depende de las normas aplicables.'
      ],
      questions:[
        '¿Por qué conviene definir claramente la característica que se busca?',
        '¿Todas las variedades y características necesitan la misma técnica?',
        '¿Qué debería comprobarse además de la característica principal?',
        '¿Por qué se necesitan evaluaciones antes de usar una variedad a gran escala?'
      ],
      benefit:'Puede contribuir al desarrollo de variedades con propiedades agrícolas útiles.',
      limit:'Cada cultivo y característica requiere evaluaciones ambientales, alimentarias y regulatorias según el caso.'
    },
    terapia:{
      title:'Terapia génica somática',
      desc:'Busca tratar ciertas enfermedades introduciendo, reemplazando o modificando material genético en células de la persona tratada.',
      steps:['Identificar la causa y las células objetivo','Seleccionar una estrategia terapéutica','Aplicar bajo supervisión clínica','Evaluar eficacia y seguridad'],
      details:[
        'Se estudia la enfermedad y se identifica qué células podrían beneficiarse de la intervención. No todas las enfermedades tienen una causa genética única.',
        'El equipo clínico e investigador selecciona una estrategia basada en la enfermedad, las células y las pruebas disponibles. No existe una única terapia génica válida para todo.',
        'La intervención se realiza únicamente en entornos médicos autorizados, por profesionales especializados y con controles clínicos.',
        'Se estudia si el tratamiento produjo el efecto buscado y se vigilan posibles efectos adversos, incluso durante el seguimiento posterior.'
      ],
      questions:[
        '¿Por qué es importante saber qué células están implicadas?',
        '¿Una misma estrategia puede tratar cualquier enfermedad?',
        '¿Por qué esta intervención necesita supervisión especializada?',
        '¿Qué se debe revisar además de la posible mejoría del paciente?'
      ],
      benefit:'Existen terapias aprobadas para algunas enfermedades; otras continúan en investigación.',
      limit:'No es una cura universal. Puede tener riesgos y no debe confundirse con modificaciones hereditarias de embriones.'
    }
  };
  // El contenido introductorio ya estaba dibujado al cargar la página. Antes,
  // el botón lo volvía a dibujar sin cambiar nada. Ahora controla un recorrido
  // educativo de cuatro etapas con progreso, explicación y repaso.
  let engineeringStep=-1;
  function renderEngineering(){
    const data=APPLICATIONS[one('#engineeringCase').value];
    const total=data.steps.length;
    const active=engineeringStep>=0&&engineeringStep<total;
    const complete=engineeringStep===total;
    const status=engineeringStep<0
      ?'<p class="engineering-invite">Selecciona <strong>Explorar aplicación</strong> para comenzar un recorrido interactivo por sus cuatro etapas.</p>'
      :`<div class="engineering-progress-wrap"><div class="engineering-progress-copy"><strong>${complete?'Recorrido completado':`Etapa ${engineeringStep+1} de ${total}`}</strong><span>${complete?'¡Repasaste las cuatro etapas!':'Explora cada etapa con el botón de la izquierda'}</span></div><div class="engineering-progress" role="progressbar" aria-label="Progreso del recorrido" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${complete?total:engineeringStep+1}"><span style="width:${100*(complete?total:engineeringStep+1)/total}%"></span></div></div>`;
    const detail=active
      ?`<div class="engineering-focus" id="engineeringJourney"><span class="engineering-focus-label">ETAPA ${engineeringStep+1} DE ${total}</span><h4>${esc(data.steps[engineeringStep])}</h4><p>${esc(data.details[engineeringStep])}</p><p class="engineering-question"><strong>💡 Para pensar:</strong> ${esc(data.questions[engineeringStep])}</p></div>`
      :complete
        ?`<div class="engineering-focus engineering-finished" id="engineeringJourney"><span class="engineering-focus-label">✓ RECORRIDO COMPLETADO</span><h4>¿Qué aprendiste?</h4><p>La ingeniería genética requiere identificar un objetivo, seleccionar un enfoque, evaluar los resultados y comprobar la seguridad. Los pasos reales dependen de cada aplicación.</p><p class="engineering-question"><strong>Repasa:</strong> ¿Cuál fue el paso más importante para controlar la seguridad en este ejemplo?</p></div>`
        :'<div id="engineeringJourney" class="engineering-journey-placeholder" hidden></div>';
    one('#engineeringOutput').innerHTML=`<span class="tag purple">Aplicación real · esquema conceptual</span><h3>${esc(data.title)}</h3>${status}<p>${esc(data.desc)}</p><div class="engineering-flow">${data.steps.map((s,i)=>`<div class="phase ${engineeringStep===i?'active':''} ${engineeringStep>i?'done':''}" ${engineeringStep===i?'aria-current="step"':''}><small>${engineeringStep>i?'✓ Completado':`Paso ${i+1}`}</small><strong>${esc(s)}</strong></div>`).join('')}</div>${detail}<div class="mol-good"><strong>¿Para qué sirve?</strong> ${esc(data.benefit)}</div><div class="mol-note"><strong>Límites:</strong> ${esc(data.limit)}</div><p class="mol-small">Este recorrido es conceptual; no reproduce procedimientos de laboratorio ni tratamientos médicos.</p>`;
    const run=one('#engineeringRun'),prev=one('#engineeringPrev');
    run.textContent=complete?'↻ Reiniciar recorrido':engineeringStep<0?'▶ Explorar aplicación':engineeringStep===total-1?'✓ Terminar recorrido':'▶ Siguiente paso';
    run.setAttribute('aria-expanded',String(engineeringStep>=0));
    prev.hidden=engineeringStep<1||complete;
  }
  one('#engineeringRun').addEventListener('click',()=>{
    const total=APPLICATIONS[one('#engineeringCase').value].steps.length;
    engineeringStep=engineeringStep>=total?-1:engineeringStep+1;
    renderEngineering();
  });
  one('#engineeringPrev').addEventListener('click',()=>{
    if(engineeringStep>0){engineeringStep--;renderEngineering()}
  });
  one('#engineeringCase').addEventListener('change',()=>{engineeringStep=-1;renderEngineering()});
  // Complementa el cuestionario existente sin repetir los conceptos ya preguntados.
  QUIZZES.basico.push({q:'¿Cuál de estos procesos copia el ADN antes de la división celular?',a:['Traducción','Duplicación o replicación','Transcripción','Fecundación'],correct:1,why:'Durante la replicación se sintetizan nuevas hebras complementarias de ADN. La transcripción produce ARN.'});
  QUIZZES.intermedio.push(
    {q:'¿Qué molécula lee el ribosoma para ensamblar una proteína?',a:['ARN mensajero','ADN molde directamente','Membrana celular','Cromosoma completo'],correct:0,why:'El ribosoma interpreta los codones del ARNm; la información no se traduce directamente del ADN.'},
    {q:'¿Qué representan Iᴬ, Iᴮ e i en el sistema ABO?',a:['Tres cromosomas diferentes','Tres alelos de un mismo locus en la población','Tres genes que cada persona posee juntos','Tres tipos de mutación cromosómica'],correct:1,why:'En la población existen al menos tres alelos comunes del sistema ABO; cada persona diploide tiene dos copias del locus.'}
  );
  QUIZZES.avanzado.push(
    {q:'¿Qué significa una trisomía?',a:['Tres copias de un cromosoma específico','Tres mutaciones puntuales','Pérdida de tres genes concretos','Tres gametos iguales'],correct:0,why:'Una trisomía implica tres copias de un cromosoma en vez de las dos habituales en una célula diploide.'},
    {q:'¿Qué tipo de cambio puede desplazar el marco de lectura de una secuencia codificante?',a:['Una inversión cromosómica siempre','Una inserción de una base','Cualquier sustitución, obligatoriamente','Codominancia'],correct:1,why:'Una inserción de una base en la región codificante suele alterar el agrupamiento de tripletes desde ese punto.'},
    {q:'¿Qué caracteriza a una terapia génica somática?',a:['Siempre modifica a los descendientes','Busca actuar sobre células de la persona tratada','Cura todas las enfermedades','No necesita controles clínicos'],correct:1,why:'La terapia génica somática se dirige a células del paciente y no implica necesariamente cambios transmitidos a sus descendientes.'}
  );
  // Al agregarse preguntas, vuelve a dibujarse el cuestionario sin perder su interfaz.
  renderQuiz();
  renderDna();renderMutation();renderChromosome();renderEngineering();
})();
