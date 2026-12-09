// Arquitectura: catálogo de modelos -> generador de gametos -> motor probabilístico
// -> cuadro de Punnett -> agrupación genotípica/fenotípica -> vistas educativas.
const DI_GENOS = ['RRYY','RRYy','RRyy','RrYY','RrYy','Rryy','rrYY','rrYy','rryy'];
const MODELS = {
  flor: {category:'vegetal',name:'Color de flores de guisantes',short:'Dominancia completa · flores',type:'single',alleles:['P','p'],genotypes:['PP','Pp','pp'],defaults:['Pp','Pp'],desc:'P = púrpura (dominante); p = blanca (recesiva). Pp presenta flores púrpuras.',level:'basico',phen:g=>g.includes('P')?'Flores púrpuras':'Flores blancas',note:'En este modelo de un locus, P enmascara el efecto de p en el heterocigoto.'},
  semilla: {category:'vegetal',name:'Forma de semillas de guisantes',short:'Dominancia completa · semillas',type:'single',alleles:['R','r'],genotypes:['RR','Rr','rr'],defaults:['Rr','Rr'],desc:'R = semilla lisa/redonda (dominante); r = rugosa (recesiva).',level:'basico',phen:g=>g.includes('R')?'Semillas lisas':'Semillas rugosas',note:'La forma de semilla de este modelo se determina por el par de alelos R/r.'},
  incompleta: {category:'vegetal',name:'Flores de boca de dragón',short:'Dominancia incompleta',type:'single',alleles:['R','r'],genotypes:['RR','Rr','rr'],defaults:['Rr','Rr'],desc:'RR = flores rojas; Rr = flores rosadas; rr = flores blancas.',level:'intermedio',phen:g=>({'RR':'Flores rojas','Rr':'Flores rosadas','rr':'Flores blancas'})[g],note:'El heterocigoto Rr tiene fenotipo intermedio; esto no implica que los alelos se mezclen o desaparezcan.'},
  mn: {category:'humana',name:'Sistema de grupos sanguíneos MN',short:'Codominancia · sistema MN',type:'single',alleles:['M','N'],genotypes:['MM','MN','NN'],defaults:['MN','MN'],desc:'MM expresa antígeno M; NN expresa N; MN expresa ambos. Es un modelo distinto del sistema ABO.',level:'intermedio',phen:g=>({'MM':'Grupo MN: M','MN':'Grupo MN: MN','NN':'Grupo MN: N'})[g],note:'En MN, ambos alelos se expresan en el heterocigoto. No es un grupo de compatibilidad para transfusiones como ABO.'},
  x: {category:'animal',name:'Color de ojos en Drosophila',short:'Herencia recesiva ligada al X',type:'x',female:['XᴿXᴿ','XᴿXʳ','XʳXʳ'],male:['XᴿY','XʳY'],defaults:['XᴿXʳ','XᴿY'],desc:'Modelo clásico simplificado: Xᴿ = ojos rojos; Xʳ = ojos blancos (recesivo). Hembra XX y macho XY.',level:'avanzado',phen:g=>(g.includes('Y')?'Macho: ':'Hembra: ')+(g==='XʳY'||g==='XʳXʳ'?'ojos blancos':'ojos rojos'),note:'Los machos XY tienen un solo alelo de este gen en el cromosoma X. El padre transmite Y a hijos machos y X a hijas.'},
  dihibrido: {category:'vegetal',name:'Forma y color de semillas',short:'Cruce dihíbrido · guisantes',type:'di',genotypes:DI_GENOS,defaults:['RrYy','RrYy'],desc:'R = lisa; r = rugosa. Y = amarilla; y = verde. Se asume que los dos loci segregan independientemente.',level:'intermedio',phen:g=>(g.slice(0,2).includes('R')?'Lisa':'Rugosa')+' y '+(g.slice(2).includes('Y')?'amarilla':'verde'),note:'La razón clásica 9:3:3:1 solo corresponde a determinados cruces (como RrYy × RrYy), con dominancia completa y distribución independiente.'},
  abo: {name:'Humana · Grupos sanguíneos ABO',short:'Humanos · sistema ABO',category:'humana',type:'single',alleles:['A','B','O'],genotypes:['AA','AO','BB','BO','AB','OO'],defaults:['AO','BO'],desc:'Se emplean códigos simplificados: A = Iᴬ, B = Iᴮ y O = i. Iᴬ y Iᴮ son codominantes; i es recesivo ante ambos. No incluye factor Rh.',level:'intermedio',phen:g=>({'AA':'Grupo sanguíneo A','AO':'Grupo sanguíneo A','BB':'Grupo sanguíneo B','BO':'Grupo sanguíneo B','AB':'Grupo sanguíneo AB','OO':'Grupo sanguíneo O'})[g],note:'Los porcentajes se calculan para estos alelos ABO suponiendo transmisión mendeliana. El grupo sanguíneo observado no identifica por sí solo el genotipo: A puede ser AA o AO y B puede ser BB o BO. Existen fenotipos raros que este modelo no contempla.'},
  abcc11: {name:'Humana · Tipo de cerumen (ABCC11)',short:'Humanos · ABCC11',category:'humana',type:'single',alleles:['G','A'],genotypes:['GG','GA','AA'],defaults:['GA','GA'],desc:'Para la variante rs17822931 del gen ABCC11: GG o GA suelen asociarse con cerumen húmedo; AA, con cerumen seco.',level:'basico',phen:g=>g==='AA'?'Cerumen seco':'Cerumen húmedo',note:'Este SNP es un ejemplo bien estudiado de una variante humana con herencia mendeliana aproximada. No es una prueba de ascendencia, salud ni identidad.'},
  xhumana: {name:'Humana · Visión rojo-verde (modelo ligado al X)',short:'Humanos · Ligada al X',category:'humana',type:'x',alleles:['Xᴺ','Xᵈ'],female:['XᴺXᴺ','XᴺXᵈ','XᵈXᵈ'],male:['XᴺY','XᵈY'],defaults:['XᴺXᵈ','XᴺY'],desc:'Modelo didáctico recesivo ligado al X de una variante que altera la percepción rojo-verde. Xᴺ = variante funcional; Xᵈ = variante estudiada.',level:'avanzado',phen:g=>(g.includes('Y')?'Persona XY: ':'Persona XX: ')+(g==='XᵈY'||g==='XᵈXᵈ'?'alteración rojo-verde':'sin alteración en el modelo'),note:'Existen distintas alteraciones de visión cromática y distintos genes. Esta simulación estudia una única variante ligada al X con herencia recesiva, no predice la visión de personas reales ni agota la diversidad cromosómica.'},
  tyr: {name:'Humana · Albinismo oculocutáneo tipo 1A (TYR)',short:'Humanos · TYR/OCA1A',category:'humana',type:'single',alleles:['T','t'],genotypes:['TT','Tt','tt'],defaults:['Tt','Tt'],desc:'Modelo de dos variantes de pérdida completa de función en TYR: T = copia funcional; t = variante patógena nula. tt representa un caso teórico de OCA1A.',level:'avanzado',phen:g=>g==='tt'?'OCA1A en este modelo':'Sin OCA1A por este genotipo',note:'El albinismo incluye múltiples causas genéticas y grados de pigmentación. OCA1A se asocia a variantes patógenas bialélicas de pérdida completa de función en TYR; otros alelos y tipos pueden producir fenotipos distintos. No es una herramienta de diagnóstico.'}
};
const LESSONS = [
 {title:'Herencia humana y rasgos complejos',level:'intermedio',ico:'🧑',lead:'El color de ojos, el tono de piel, la altura y muchas características del cabello están influidos por múltiples genes.',example:'No basta conocer si la madre tiene ojos marrones y el padre azules para calcular porcentajes de colores de ojos en hijos.',extra:'Un alelo dominante no necesariamente determina todo el rasgo. Una variante puede tener un efecto pequeño y otras variantes, además del ambiente, modificar el resultado.',art:'<span class="gene-chip">Muchos genes</span><span class="gene-chip">+ ambiente</span>'},
 {title:'Grupo sanguíneo ABO en humanos',level:'intermedio',ico:'🩸',lead:'Un locus puede tener más de dos alelos en la población: los más conocidos del sistema ABO son Iᴬ, Iᴮ e i.',example:'En el modelo clásico, un progenitor AO y otro BO pueden tener descendientes A, B, AB u O.',extra:'Cada persona lleva dos alelos para el locus ABO. Iᴬ e Iᴮ son codominantes; i es recesivo frente a ambos. No confundir ABO con el factor Rh.',art:'<span class="gene-chip">AO × BO</span><span class="gene-chip">A · B · AB · O</span>'},

 {title:'ADN y cromosomas',level:'basico',ico:'🧬',lead:'El ADN guarda información biológica. En células eucariotas, gran parte del ADN se organiza en cromosomas.',example:'Piensa en el ADN como un libro de instrucciones y en los cromosomas como grandes tomos organizados.',extra:'El ADN está formado por nucleótidos. Los cromosomas contienen ADN asociado a proteínas. Antes de la división celular se duplica el ADN.',art:'<span class="gene-chip">A—T</span><span class="gene-chip">C—G</span><span class="gene-chip">ADN → cromosomas</span>'},
 {title:'Genes y alelos',level:'basico',ico:'🔬',lead:'Un gen es una secuencia de ADN con una función biológica. Los alelos son variantes de un mismo gen.',example:'En un ejemplo mendeliano, P y p son alelos de un gen relacionado con el color de la flor.',extra:'En organismos diploides, para cada locus autosómico suele haber dos copias, una heredada de cada progenitor. Sus variantes pueden ser iguales o distintas.',art:'<span class="gene-chip">P</span><span class="gene-chip">p</span><span class="tag">Dos variantes</span>'},
 {title:'Genotipo y fenotipo',level:'basico',ico:'🌼',lead:'Genotipo es la combinación de alelos. Fenotipo es una característica observable o medible.',example:'PP y Pp son genotipos distintos, pero en un modelo de dominancia completa ambos pueden producir flores púrpuras.',extra:'El fenotipo puede depender del genotipo, del ambiente y de sus interacciones. No todos los rasgos se pueden predecir con un único gen.',art:'<span class="gene-chip">Pp</span><span style="font-size:1.7rem">→</span><span class="gene-chip">🌸 Púrpura</span>'},
 {title:'Dominancia y recesividad',level:'basico',ico:'⚖️',lead:'En dominancia completa, un alelo dominante determina el fenotipo del heterocigoto.',example:'Para una flor, Pp tiene fenotipo púrpura aunque contenga el alelo p.',extra:'Dominante no significa “más frecuente” ni “mejor”. Recesivo no significa que desaparezca: puede transmitirse a generaciones posteriores.',art:'<span class="gene-chip">PP → 🌸</span><span class="gene-chip">Pp → 🌸</span><span class="gene-chip">pp → ⚪</span>'},
 {title:'Homocigoto y heterocigoto',level:'basico',ico:'🔤',lead:'Homocigoto: dos alelos iguales en un locus. Heterocigoto: dos alelos diferentes.',example:'PP y pp son homocigotos. Pp es heterocigoto.',extra:'La condición de homocigoto o heterocigoto se refiere a un locus determinado; un organismo puede ser heterocigoto en uno y homocigoto en otro.',art:'<span class="gene-chip">PP</span><span class="gene-chip">Pp</span><span class="gene-chip">pp</span>'},
 {title:'Las leyes de Mendel',level:'intermedio',ico:'📊',lead:'La segregación separa alelos durante la formación de gametos. Algunos genes de distintos loci se distribuyen independientemente.',example:'Pp produce gametos P y p. RrYy puede producir RY, Ry, rY y ry en un modelo de loci independientes.',extra:'La distribución independiente no se cumple de manera general para genes ligados cercanos en el mismo cromosoma. Los resultados observados también están sujetos al azar.',art:'<span class="gene-chip">RrYy</span><span style="font-size:1.4rem">→</span><span class="gene-chip">RY · Ry · rY · ry</span>'},
 {title:'Teoría cromosómica de la herencia',level:'intermedio',ico:'🧬',lead:'Los genes ocupan lugares llamados loci en los cromosomas, y el comportamiento de estos durante la meiosis ayuda a explicar las leyes de Mendel.',example:'Al separarse los cromosomas homólogos, también se separan los alelos de un locus; cromosomas distintos pueden repartirse independientemente.',extra:'La teoría, desarrollada a partir de trabajos de Sutton y Boveri, conecta la herencia mendeliana con los cromosomas. Los genes próximos en un mismo cromosoma pueden heredarse juntos; la recombinación puede separarlos.',art:'<span class="gene-chip">Genes</span><span style="font-size:1.4rem">→</span><span class="gene-chip">Cromosomas</span>'},
 {title:'Meiosis y gametos',level:'avanzado',ico:'🔄',lead:'La meiosis produce células haploides y reduce a la mitad el número de cromosomas.',example:'Un individuo Pp produce gametos que llevan P o p, no ambos alelos en el mismo locus.',extra:'La recombinación y la segregación cromosómica contribuyen a la diversidad genética. La unión de gametos en la fecundación restituye la condición diploide.',art:'<span class="gene-chip">Pp</span><span style="font-size:1.4rem">→</span><span class="gene-chip">P</span><span class="gene-chip">p</span>'},
 {title:'Modelos no clásicos',level:'intermedio',ico:'🌈',lead:'La codominancia y la dominancia incompleta muestran que no todos los heterocigotos siguen el patrón dominante/recesivo simple.',example:'En flores de boca de dragón, Rr puede ser rosada. En el sistema MN, MN expresa ambos antígenos.',extra:'Estos fenómenos no contradicen la separación de alelos durante la meiosis; modifican cómo interpretamos la relación entre genotipo y fenotipo.',art:'<span class="gene-chip">Rr → 🌸 rosa</span><span class="gene-chip">MN → M + N</span>'},
 {title:'Ligamiento y variabilidad',level:'avanzado',ico:'🧩',lead:'Los genes cercanos en un mismo cromosoma pueden heredarse juntos con mayor frecuencia.',example:'En un cruce dihíbrido, la proporción 9:3:3:1 no siempre aparece si los genes están ligados.',extra:'La recombinación puede separar alelos ligados. Además, la variación genética en poblaciones puede verse afectada por selección natural, migración, deriva genética y mutaciones.',art:'<span class="gene-chip">Ligamiento</span><span class="gene-chip">Recombinación</span>'},
 {title:'Caracteres influidos por el sexo en humanos',level:'intermedio',ico:'⚖️',lead:'Algunos caracteres dependen de genes autosómicos, pero su expresión puede variar con el entorno hormonal y fisiológico asociado al sexo.',example:'La calvicie de patrón común es un rasgo complejo influido por varios genes y hormonas; no se explica con un único alelo dominante o recesivo.',extra:'Un carácter influido por el sexo no es lo mismo que uno ligado al sexo: en el primero, los genes no tienen que estar en los cromosomas sexuales. La expresión depende de varios factores y no permite predecir por sí sola el rasgo de una persona.',art:'<span class="gene-chip">Genes autosómicos</span><span class="gene-chip">+ hormonas</span>'},
 {title:'Duplicación y transcripción del ADN',level:'intermedio',ico:'🔁',lead:'La replicación copia el ADN antes de la división celular; la transcripción utiliza un tramo de ADN como molde para producir ARN.',example:'Durante la transcripción, la ARN polimerasa sintetiza ARN complementario a una hebra de ADN; en el ARN se usa U en lugar de T.',extra:'La replicación es semiconservativa: cada molécula nueva conserva una hebra original y contiene una recién sintetizada. En células eucariotas, la transcripción de muchos genes ocurre en el núcleo y produce ARN que puede procesarse antes de salir al citoplasma.',art:'<span class="gene-chip">ADN → ADN</span><span class="gene-chip">ADN → ARN</span>'},
 {title:'Traducción y código genético',level:'intermedio',ico:'🔤',lead:'En la traducción, los ribosomas leen codones del ARN mensajero y ensamblan una cadena de aminoácidos.',example:'Cada codón consta de tres nucleótidos; algunos indican un aminoácido y otros señalan inicio o término de la traducción.',extra:'La información se traduce desde el ARN mensajero, no directamente desde el ADN. El código genético es redundante —varios codones pueden especificar el mismo aminoácido— y casi universal, con algunas excepciones.',art:'<span class="gene-chip">ARNm</span><span style="font-size:1.4rem">→</span><span class="gene-chip">Proteína</span>'},
 {title:'Mutaciones y agentes mutagénicos',level:'avanzado',ico:'⚡',lead:'Una mutación es un cambio en el material genético. Puede surgir espontáneamente o asociarse a agentes físicos, químicos o biológicos.',example:'Una sustitución puede cambiar un nucleótido; una deleción puede eliminarlo. El efecto depende del lugar y del contexto.',extra:'Las mutaciones génicas afectan secuencias de genes; las cromosómicas alteran la estructura de uno o más cromosomas; las genómicas cambian el número de cromosomas. Radiación ultravioleta o ionizante, ciertas sustancias químicas y algunos virus pueden actuar como mutágenos. Sus efectos varían: no toda mutación causa enfermedad.',art:'<span class="gene-chip">Secuencia</span><span class="gene-chip">Estructura</span><span class="gene-chip">Número</span>'},
 {title:'Ingeniería genética y terapia génica',level:'avanzado',ico:'🧪',lead:'La ingeniería genética modifica o analiza material genético con herramientas de laboratorio para investigar o desarrollar aplicaciones.',example:'Se usa en investigación, diagnóstico, producción de proteínas como la insulina y algunas aplicaciones agrícolas.',extra:'La terapia génica busca tratar enfermedades al introducir, reemplazar o modificar material genético en células. Sus posibilidades y riesgos dependen de la enfermedad y del tratamiento; no es una cura garantizada. Las intervenciones somáticas afectan a la persona tratada y se distinguen de cambios heredables en la línea germinal.',art:'<span class="gene-chip">ADN</span><span style="font-size:1.4rem">→</span><span class="gene-chip">Aplicaciones</span>'}
];
const QUIZZES={
 basico:[
  {q:'En un cruce Pp × Pp, ¿qué porcentaje teórico tiene el genotipo pp?',a:['0 %','25 %','50 %','75 %'],correct:1,why:'El cuadro contiene PP, Pp, Pp y pp. Una de cuatro combinaciones es pp: 25 %.'},
  {q:'¿Cuál de estos ejemplos describe un genotipo?',a:['Flores púrpuras','Semillas lisas','Pp','Pétalos blancos'],correct:2,why:'Pp describe los alelos que posee el individuo. Los demás son fenotipos.'},
  {q:'¿Qué significa heterocigoto en un locus?',a:['Dos alelos diferentes','Dos alelos iguales','Tener más cromosomas','No producir gametos'],correct:0,why:'Un organismo Pp es heterocigoto; PP y pp son homocigotos.'},
  {q:'¿Podemos calcular el color de ojos de un bebé usando únicamente ojos marrones × ojos azules?',a:['Sí: 75 % marrones','Sí: 50 % azules','No: intervienen varios genes y no conocemos los genotipos','Sí: siempre marrones'],correct:2,why:'El color de ojos es complejo y no sigue una sola regla dominante/recesiva. El aspecto de los padres no basta para calcular una probabilidad fiable.'},
  {q:'Si un progenitor es pp, ¿qué alelo puede aportar a un gameto para ese locus?',a:['Solo P','Solo p','P y p juntos','Ningún alelo'],correct:1,why:'Durante la formación de gametos se separan los alelos; pp siempre aporta p.'}
 ],
 intermedio:[
  {q:'En dominancia incompleta, ¿cómo sería la descendencia de RR × rr (modelo de boca de dragón)?',a:['Toda roja','Toda blanca','Toda rosada (Rr)','Mitad roja y mitad blanca'],correct:2,why:'Todos los descendientes reciben R y r, por lo que tienen Rr y el fenotipo intermedio rosado.'},
  {q:'En el sistema MN, ¿qué expresa un individuo MN?',a:['Solo M','Solo N','Ambos antígenos M y N','Ninguno de los dos'],correct:2,why:'Se trata de codominancia: las dos variantes se expresan en el heterocigoto.'},
  {q:'Un individuo RrYy, con loci independientes, ¿qué gametos puede producir?',a:['Solo RY','RY, Ry, rY y ry','RR, rr, YY y yy','Rr y Yy'],correct:1,why:'Cada gameto recibe un alelo de cada locus. Con distribución independiente, los cuatro tipos tienen 25 %.'},
  {q:'En el modelo ABO, ¿qué grupos teóricos pueden resultar de AO × BO?',a:['Solo A','Solo AB','A, B, AB y O','A y B exclusivamente'],correct:2,why:'Los gametos son A/O y B/O. Las combinaciones AB, AO, BO y OO dan los cuatro grupos sanguíneos posibles en el modelo.'},
  {q:'¿Cuándo puede aparecer la proporción fenotípica 9:3:3:1?',a:['En todo cruce dihíbrido','Solo en cruces ligados al X','En RrYy × RrYy con dominancia completa y loci independientes','En todo cruce monohíbrido'],correct:2,why:'La proporción 9:3:3:1 exige supuestos específicos; no se aplica automáticamente a cualquier par de genes.'}
 ],
 avanzado:[
  {q:'En un modelo recesivo ligado al X, una hembra XᴿXʳ y un macho XᴿY tienen hijos machos. ¿Qué fracción de los machos se espera con ojos blancos?',a:['0 %','25 %','50 %','100 %'],correct:2,why:'Los machos reciben Y del padre y Xᴿ o Xʳ de la madre, con probabilidad 50 % cada uno.'},
  {q:'¿Qué cromosoma sexual transmite un padre XY a sus hijas XX en este modelo?',a:['Y','X','Ambos X e Y','Ninguno'],correct:1,why:'En el modelo XX/XY, las hijas reciben el cromosoma X paterno y un X materno.'},
  {q:'¿Por qué un cruce dihíbrido puede no cumplir una proporción 9:3:3:1?',a:['Porque todo gen es dominante','Porque los genes pueden estar ligados y no distribuirse de forma independiente','Porque los gametos contienen dos alelos de cada locus','Porque todos los cruces son idénticos'],correct:1,why:'Cuando los genes están ligados, las combinaciones de gametos pueden no tener frecuencias iguales.'},
  {q:'En ABCC11, ¿qué genotipo se asocia a cerumen seco en el modelo de rs17822931?',a:['GG','GA','AA','Todos por igual'],correct:2,why:'En la variante ABCC11 estudiada, AA corresponde al tipo seco; GA y GG al húmedo.'},
  {q:'Un cuadro predice 25 % de un fenotipo. Si nacen cuatro descendientes, ¿cuántos deben mostrarlo obligatoriamente?',a:['Exactamente uno','Exactamente dos','Exactamente cuatro','Ninguno de esos valores está garantizado'],correct:3,why:'El 25 % es probabilidad para cada descendiente, no una obligación de uno entre cuatro. El azar interviene.'}
 ]
};
const STATE={mode:'flor',parents:['Pp','Pp'],result:null,history:[],generations:[],sample:null,quizLevel:'basico',quizIndex:0,quizCorrect:0,quizAnswer:null,lessonLevel:'todos',popSample:null};
try{const saved=JSON.parse(localStorage.getItem('geneticalab-history-v1')||'[]');if(Array.isArray(saved))STATE.history=saved.slice(0,30)}catch{}
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const pct=p=>(100*p).toLocaleString('es-PE',{maximumFractionDigits:2})+' %';
const escapeHtml=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function isXFemale(g){return !g.includes('Y')}
function canonPair(a,b,order){return [a,b].sort((x,y)=>order.indexOf(x)-order.indexOf(y)).join('')}
function groupWeighted(items,keyFn){const map=new Map();for(const i of items){const k=keyFn(i);map.set(k,(map.get(k)||0)+i.p)}return [...map].map(([name,p])=>({name,p})).sort((a,b)=>b.p-a.p||a.name.localeCompare(b.name))}
function gametes(model,g){
 if(model.type==='single'){
  const counts={};for(const a of [...g])counts[a]=(counts[a]||0)+.5;
  return Object.entries(counts).map(([label,p])=>({label,p,a:label}));
 }
 if(model.type==='di'){
  const first=gametes({type:'single'},g.slice(0,2));
  const second=gametes({type:'single'},g.slice(2,4));
  return first.flatMap(x=>second.map(y=>({label:x.label+y.label,p:x.p*y.p,a:x.label,b:y.label})));
 }
 const arr=g.includes('Y')?[g.slice(0,2),'Y']:[g.slice(0,2),g.slice(2,4)];
 const counts={};for(const a of arr)counts[a]=(counts[a]||0)+.5;
 return Object.entries(counts).map(([label,p])=>({label,p,a:label}));
}
function makeChild(model,mother,father){
 if(model.type==='single')return canonPair(mother.a,father.a,model.alleles);
 if(model.type==='di')return canonPair(mother.a,father.a,['R','r'])+canonPair(mother.b,father.b,['Y','y']);
 if(father.label==='Y')return mother.label+'Y';
 return [mother.label,father.label].sort((a,b)=>(model.alleles||['Xᴿ','Xʳ']).indexOf(a)-(model.alleles||['Xᴿ','Xʳ']).indexOf(b)).join('');
}
function calculate(modeName,g1,g2){
 const model=MODELS[modeName];
 if(model.type==='x' && (!isXFemale(g1)||isXFemale(g2)))throw Error('En este modelo el primer progenitor debe ser XX y el segundo XY.');
 const gm=gametes(model,g1),gp=gametes(model,g2);
 const cells=[];
 for(const a of gm)for(const b of gp){let genotype=makeChild(model,a,b);cells.push({genotype,phenotype:model.phen(genotype),sex:model.type==='x'?(genotype.includes('Y')?'Macho':'Hembra'):null,maternal:a.label,paternal:b.label,p:a.p*b.p})}
 const genotypes=groupWeighted(cells,c=>c.genotype);
 const phenotypes=groupWeighted(cells,c=>c.phenotype);
 const total=cells.reduce((a,c)=>a+c.p,0);
 if(!Number.isFinite(total)||Math.abs(total-1)>1e-9)throw Error('La suma de probabilidades no es igual a uno.');
 return {mode:modeName,g1,g2,gm,gp,cells,genotypes,phenotypes,total};
}
function saveHistory(){try{localStorage.setItem('geneticalab-history-v1',JSON.stringify(STATE.history))}catch{}}
function runCross(log=true){
 try{STATE.result=calculate(STATE.mode,STATE.parents[0],STATE.parents[1]);STATE.sample=null;STATE.generations=[];
  if(log){STATE.history.unshift({mode:STATE.mode,g1:STATE.parents[0],g2:STATE.parents[1],when:new Date().toLocaleDateString('es-PE')});STATE.history=STATE.history.slice(0,30);saveHistory()}
  renderLab();renderGenerations();renderStats();
 }catch(e){$('#labOutput').innerHTML=`<div class="info-callout warn">No se pudo calcular: ${escapeHtml(e.message)}</div>`}
}
function visualSvg(phenotype,mode){
 let fill='#8c64c4',center='#f9c84d',stroke='#61428a';
 if(/blanc/i.test(phenotype)){fill='#fdfbf2';stroke='#b9c7c1'}else if(/rosad/i.test(phenotype)){fill='#f09cb9';stroke='#d56c8a'}else if(/rojas/i.test(phenotype)){fill='#e75d69';stroke='#bb3d4f'}
 if(mode==='mn'){
  const label=phenotype.split(': ')[1]||'MN';
  return `<svg class="visual-svg" viewBox="0 0 64 64" role="img" aria-label="Antígenos del sistema MN"><path d="M32 5C26 17 11 29 11 41a21 21 0 0 0 42 0C53 29 38 17 32 5Z" fill="#e9797c" stroke="#bc5158" stroke-width="2"/><text x="32" y="45" fill="#fff" text-anchor="middle" font-size="16" font-weight="800">${label}</text></svg>`;
 }
 if(mode==='semilla'||mode==='dihibrido'){
  const wrinkled=/rugos/i.test(phenotype);const green=/verde/i.test(phenotype);const f=green?'#91b95a':'#efd05c';
  return `<svg class="visual-svg" viewBox="0 0 64 64" role="img" aria-label="Ilustración de semilla"><path d="${wrinkled?'M32 10C42 7 46 18 52 22C59 32 49 37 51 44C46 55 37 52 31 55C20 57 13 46 10 37C5 26 16 22 19 15C23 10 27 14 32 10Z':'M32 9C46 9 55 21 55 33C55 47 44 55 31 55C18 55 9 43 9 31C9 19 19 9 32 9Z'}" fill="${f}" stroke="${green?'#598443':'#bc9a36'}" stroke-width="3"/><path d="M23 20c6-5 14-4 18 0" stroke="#fff9" stroke-width="4" stroke-linecap="round"/></svg>`;
 }
 if(mode==='abo'){
  const lbl=phenotype.replace('Grupo sanguíneo ','');return `<svg class="visual-svg" viewBox="0 0 64 64" role="img" aria-label="Ilustración de gota de sangre grupo ${escapeHtml(lbl)}"><path d="M32 5C24 18 11 32 11 43a21 21 0 0 0 42 0C53 32 40 18 32 5Z" fill="#da6066" stroke="#a32f3a" stroke-width="2"/><text x="32" y="47" fill="#fff" text-anchor="middle" font-size="17" font-weight="800">${escapeHtml(lbl)}</text></svg>`;
 }
 if(mode==='abcc11')return `<svg class="visual-svg" viewBox="0 0 64 64" role="img" aria-label="Ilustración de un oído"><path d="M37 56c-7 0-10-6-9-13 1-5 9-7 8-14-1-8-12-6-12 3M19 30c-2-15 7-24 21-21 13 3 16 15 12 27-3 7-9 8-10 19" fill="none" stroke="#a98165" stroke-width="6" stroke-linecap="round"/><circle cx="30" cy="42" r="3" fill="${phenotype.includes('seco')?'#c9a174':'#79b8ae'}"/></svg>`;
 if(mode==='xhumana')return `<svg class="visual-svg" viewBox="0 0 64 64" role="img" aria-label="Ilustración de percepción de color"><path d="M5 32q27-32 54 0-27 32-54 0Z" fill="#f3eee8" stroke="#60788a" stroke-width="2"/><circle cx="32" cy="32" r="16" fill="#87b6ac"/><circle cx="32" cy="32" r="7" fill="#293f4d"/><circle cx="36" cy="27" r="3" fill="white"/></svg>`;
 if(mode==='tyr')return `<svg class="visual-svg" viewBox="0 0 64 64" role="img" aria-label="Ilustración simbólica de TYR"><circle cx="32" cy="32" r="27" fill="#e8e6f8" stroke="#aa9acc" stroke-width="2"/><text x="32" y="38" fill="#6756a4" text-anchor="middle" font-size="15" font-weight="800">TYR</text></svg>`;
 if(mode==='x'){
  const white=/blancos/i.test(phenotype);return `<svg class="visual-svg" viewBox="0 0 64 64" role="img" aria-label="Representación de ojos de mosca"><path d="M9 35c10-20 36-20 46 0-10 19-36 19-46 0Z" fill="#f4ddb0" stroke="#9a7b56" stroke-width="2"/><circle cx="32" cy="35" r="12" fill="${white?'#fff':'#d9564b'}" stroke="${white?'#aeb9b4':'#b23231'}" stroke-width="2"/><circle cx="29" cy="32" r="3" fill="#fff9"/></svg>`;
 }
 let petals='';for(let i=0;i<6;i++)petals+=`<ellipse cx="32" cy="18" rx="9" ry="14" transform="rotate(${i*60} 32 32)" fill="${fill}" stroke="${stroke}" stroke-width="1.3"/>`;
 return `<svg class="visual-svg" viewBox="0 0 64 64" role="img" aria-label="Ilustración de flor">${petals}<circle cx="32" cy="32" r="8" fill="${center}" stroke="#ca9e31" stroke-width="1.2"/></svg>`;
}
function htmlBars(items,purple=false){return `<div class="bars">${items.map(item=>`<div><div class="bar-head"><span>${escapeHtml(item.name)}</span><strong>${pct(item.p)}</strong></div><div class="bar-track"><div class="bar-fill ${purple?'purple':''}" style="width:${100*item.p}%"></div></div></div>`).join('')}</div>`}
function gameteTags(gs){return gs.map(g=>`<span>${escapeHtml(g.label)} · ${pct(g.p)}</span>`).join('')}
function renderLab(){
 const r=STATE.result;if(!r)return;const m=MODELS[r.mode];
 const table=`<div class="punnett-scroll"><table class="punnett" aria-label="Cuadro de Punnett"><thead><tr><th class="corner">♀ / ♂</th>${r.gp.map(g=>`<th scope="col">${escapeHtml(g.label)}<br><small>${pct(g.p)}</small></th>`).join('')}</tr></thead><tbody>${r.gm.map((g,i)=>`<tr><th scope="row">${escapeHtml(g.label)}<br><small>${pct(g.p)}</small></th>${r.gp.map((gp,j)=>{let cell=r.cells[i*r.gp.length+j];return `<td><button class="punnett-cell ${m.type==='di'?'dihybrid':''} ${m.type==='x'?'sex':''}" data-cell="${i*r.gp.length+j}" aria-label="${escapeHtml(cell.genotype)}, probabilidad ${pct(cell.p)}"><b>${escapeHtml(cell.genotype)}</b><span>${pct(cell.p)}</span></button></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;
 const genoPreviews=r.genotypes.map(it=>`<div class="phenotype-tile">${visualSvg(m.phen(it.name),r.mode)}<div><strong>${escapeHtml(it.name)}</strong><small>${escapeHtml(m.phen(it.name))} · ${pct(it.p)}</small></div></div>`).join('');
 const cell=r.cells[0];
 const explanation=`<ol class="explain-list"><li><strong>Formación de gametos.</strong> El progenitor 1 (${escapeHtml(r.g1)}) puede aportar ${r.gm.map(g=>`${g.label} (${pct(g.p)})`).join(', ')}; el progenitor 2 (${escapeHtml(r.g2)}) puede aportar ${r.gp.map(g=>`${g.label} (${pct(g.p)})`).join(', ')}.</li><li><strong>Fecundación.</strong> Cada casilla combina un gameto del primer progenitor con uno del segundo. Su probabilidad se obtiene multiplicando ambas probabilidades, cuando la fecundación es aleatoria.</li><li><strong>Interpretación.</strong> Se suman las probabilidades de las casillas que forman el mismo genotipo o fenotipo. ${escapeHtml(m.note)}</li></ol>`;
 $('#labOutput').innerHTML=`<article class="card result-card"><div class="results-intro"><div><span class="tag">Cruce calculado</span><h3 style="margin-top:11px">Tus progenitores</h3></div><span class="tag navy">${escapeHtml(m.short)}</span></div><div class="parent-pair"><div class="parent-box"><small>${m.type==='x'?'Hembra (XX)':'Progenitor 1'}</small><b>${escapeHtml(r.g1)}</b></div><span class="cross-symbol">×</span><div class="parent-box"><small>${m.type==='x'?'Macho (XY)':'Progenitor 2'}</small><b>${escapeHtml(r.g2)}</b></div></div><div style="margin-top:18px"><strong class="mini-note">Gametos del progenitor 1</strong><div class="gamete-chips">${gameteTags(r.gm)}</div></div><div style="margin-top:13px"><strong class="mini-note">Gametos del progenitor 2</strong><div class="gamete-chips">${gameteTags(r.gp)}</div></div></article>
 <article class="card result-card"><div class="results-intro"><div><h3>Cuadro de Punnett</h3><p class="mini-note" style="margin-bottom:0">Selecciona una casilla para comprender su resultado.</p></div><span class="tag">${r.gm.length} × ${r.gp.length} casillas</span></div>${table}<div class="cell-explain" id="cellExplain"><strong>${escapeHtml(cell.maternal)} × ${escapeHtml(cell.paternal)} → ${escapeHtml(cell.genotype)}</strong> · ${pct(cell.p)} de probabilidad en esta combinación. Fenotipo: ${escapeHtml(cell.phenotype)}.</div></article>
 <div class="distribution-grid"><article class="card result-card"><h3>Distribución de genotipos</h3><p class="mini-note">Combinaciones de alelos</p>${htmlBars(r.genotypes)}</article><article class="card result-card"><h3>Distribución de fenotipos</h3><p class="mini-note">Características que se expresarían en este modelo</p>${htmlBars(r.phenotypes,true)}</article></div>
 <article class="card result-card"><h3>De los alelos al resultado</h3><div class="phenotype-preview">${genoPreviews}</div>${explanation}<div class="info-callout warn" style="margin-top:15px"><strong>Recuerda:</strong> Si el cuadro muestra 25 %, no significa que exactamente uno de cada cuatro descendientes tendrá ese resultado. Cada fecundación es un evento con resultados sujetos al azar.</div><div class="control-actions" style="margin-top:18px"><button class="btn btn-dark btn-small" id="labToGen">Ver siguientes generaciones →</button><button class="btn btn-secondary btn-small" data-route="estadisticas">Comparar con muestra aleatoria</button></div></article>`;
 $$('[data-cell]').forEach(btn=>btn.addEventListener('click',()=>{
  $$('[data-cell]').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');const c=r.cells[Number(btn.dataset.cell)];$('#cellExplain').innerHTML=`<strong>${escapeHtml(c.maternal)} (${pct(r.gm.find(g=>g.label===c.maternal).p)}) × ${escapeHtml(c.paternal)} (${pct(r.gp.find(g=>g.label===c.paternal).p)})</strong> = <strong>${escapeHtml(c.genotype)}</strong>. Multiplicando ambas probabilidades, esta casilla representa <strong>${pct(c.p)}</strong>. Su fenotipo es <strong>${escapeHtml(c.phenotype)}</strong>.`;
 }));
 $('#labToGen').addEventListener('click',()=>{startGenerations();go('generaciones')});
 $$('[data-route]',$('#labOutput')).forEach(bindRouteButton);
}
function populateParents(){
 const m=MODELS[STATE.mode];$('#modelSelect').value=STATE.mode;
 $('#modelBlurb').textContent=m.desc;$('#parent1Role').textContent=m.type==='x'?'(hembra)':'';$('#parent2Role').textContent=m.type==='x'?'(macho)':'';
 const opts1=m.type==='x'?m.female:m.genotypes,opts2=m.type==='x'?m.male:m.genotypes;
 $('#parent1').innerHTML=opts1.map(o=>`<option value="${o}">${o} · ${escapeHtml(m.phen(o))}</option>`).join('');
 $('#parent2').innerHTML=opts2.map(o=>`<option value="${o}">${o} · ${escapeHtml(m.phen(o))}</option>`).join('');
 $('#parent1').value=STATE.parents[0];$('#parent2').value=STATE.parents[1];
}
function chooseMode(mode){STATE.mode=mode;STATE.parents=[...MODELS[mode].defaults];populateParents();runCross(true)}
function renderModelGrid(){
 const entries=[['flor','Dominancia completa','El alelo dominante determina el fenotipo del heterocigoto. En guisantes, Pp produce flores púrpuras.'],['incompleta','Dominancia incompleta','El heterocigoto muestra un fenotipo intermedio: Rr produce flores rosadas.'],['mn','Codominancia','En el sistema sanguíneo MN, el heterocigoto expresa los antígenos M y N.'],['x','Ligada al cromosoma X','La probabilidad del fenotipo depende de qué alelo X se hereda y del sistema XX/XY.'],['semilla','Cruce monohíbrido','Analiza la transmisión de un solo locus: Rr × Rr para la forma de una semilla.'],['dihibrido','Cruce dihíbrido','Analiza dos loci independientes: RrYy × RrYy produce el cuadro clásico 4 × 4.'],['abo','Grupo sanguíneo ABO','Tres alelos: Iᴬ e Iᴮ codominantes, i recesivo.'],['abcc11','Tipo de cerumen','ABCC11: herencia de una variante relacionada con cerumen húmedo o seco.'],['xhumana','Visión rojo-verde','Modelo recesivo ligado al cromosoma X en humanos.'],['tyr','Albinismo tipo 1A · TYR','Ejemplo de herencia autosómica recesiva de variantes nulas de TYR.']];
 $('#modelGrid').innerHTML=entries.map(([id,title,desc],i)=>{const m=MODELS[id];const names=id==='x'?['Hembra: ojos rojos','Macho: ojos blancos']:id==='dihibrido'?['Lisa y amarilla','Rugosa y verde']:id==='mn'?['Grupo MN: M','Grupo MN: MN','Grupo MN: N']:id==='incompleta'?['Flores rojas','Flores rosadas','Flores blancas']:id==='semilla'?['Semillas lisas','Semillas rugosas']:id==='abo'?['Grupo sanguíneo A','Grupo sanguíneo AB','Grupo sanguíneo O']:id==='abcc11'?['Cerumen húmedo','Cerumen seco']:id==='xhumana'?['Persona XX: sin alteración en el modelo']:id==='tyr'?['OCA1A en este modelo']:['Flores púrpuras','Flores blancas'];return `<article class="card model-card"><div class="model-art">${names.map(n=>visualSvg(n,id)).join('')}</div><span class="tag ${m.level==='avanzado'?'purple':m.level==='intermedio'?'amber':''}" style="margin-top:17px">${m.level==='basico'?'Básico':m.level==='intermedio'?'Intermedio':'Avanzado'}</span><h3>${title}</h3><p>${desc}</p><button class="btn btn-secondary btn-small" data-try="${id}">Probar simulación →</button></article>`}).join('');
 $$('[data-try]').forEach(b=>b.addEventListener('click',()=>{chooseMode(b.dataset.try);go('laboratorio')}));
}
function renderLessons(){
 const filtered=LESSONS.filter(l=>STATE.lessonLevel==='todos'||l.level===STATE.lessonLevel);
 $('#learnGrid').innerHTML=filtered.map((l,i)=>`<article class="card learn-card"><span class="tag ${l.level==='avanzado'?'purple':l.level==='intermedio'?'amber':''}">${l.level.charAt(0).toUpperCase()+l.level.slice(1)}</span><div class="learn-top"><h3>${l.title}</h3><div class="learn-icon" aria-hidden="true" style="font-size:1.7rem">${l.ico}</div></div><p>${l.lead}</p><div class="learn-art">${l.art}</div><p style="font-size:.84rem;margin:0"><strong>Ejemplo:</strong> ${l.example}</p><div class="learn-extra" id="learn-extra-${i}"><p style="margin:0">${l.extra}</p></div><button class="learn-more" aria-expanded="false" aria-controls="learn-extra-${i}">+ Profundizar</button></article>`).join('');
 $$('.learn-more').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('.learn-card');card.classList.toggle('open');let open=card.classList.contains('open');b.textContent=open?'− Mostrar menos':'+ Profundizar';b.setAttribute('aria-expanded',open)}));
}
function offspringOptions(r){return r.genotypes.map(g=>({genotype:g.name,p:g.p,phenotype:MODELS[r.mode].phen(g.name)}))}
function startGenerations(){
 if(!STATE.result)runCross(false);
 STATE.generations=[{number:1,result:STATE.result}];renderGenerations();
}
function nextGeneration(){
 const previous=STATE.generations.at(-1);if(!previous||STATE.generations.length>=6)return;
 const m=MODELS[previous.result.mode];let p1=$('#desc1')?.value,p2=$('#desc2')?.value;
 if(!p1||!p2)return;
 const r=calculate(previous.result.mode,p1,p2);
 STATE.generations.push({number:STATE.generations.length+1,result:r});
 STATE.history.unshift({mode:previous.result.mode,g1:p1,g2:p2,when:new Date().toLocaleDateString('es-PE')});
 STATE.history=STATE.history.slice(0,30);saveHistory();renderGenerations();renderStats();
 const blocks=$$('.generation-block');blocks.at(-1)?.scrollIntoView({behavior:'smooth',block:'center'});
}
function renderGenerations(){
 if(!STATE.generations.length){$('#genOutput').innerHTML='<div class="card gen-empty"><div class="big" aria-hidden="true">🌱</div><h3>Tu historia genética empieza aquí</h3><p>Realiza un cruce en el laboratorio e inicia la simulación. Cada generación mostrará las combinaciones de descendientes posibles.</p><button class="btn btn-dark" id="startGenEmpty">Empezar con el cruce actual →</button></div>';$('#startGenEmpty').onclick=startGenerations;return}
 $('#genOutput').innerHTML=STATE.generations.map((step,i)=>{
  const r=step.result,m=MODELS[r.mode];const candidates=offspringOptions(r);const isLast=i===STATE.generations.length-1;
  let mother=candidates, father=candidates;
  if(m.type==='x'){mother=candidates.filter(c=>isXFemale(c.genotype));father=candidates.filter(c=>!isXFemale(c.genotype))}
  const opts=(arr)=>arr.map(c=>`<option value="${escapeHtml(c.genotype)}">${escapeHtml(c.genotype)} · ${escapeHtml(c.phenotype)} (${pct(c.p)})</option>`).join('');
  return `${i?'<div class="flow-line" aria-hidden="true"></div>':''}<article class="card generation-block"><div class="generation-header"><div><span class="tag ${i>0?'purple':''}">Generación ${i+1}</span><h3 style="margin:11px 0 0">Posibles descendientes</h3></div><span class="tag navy">${escapeHtml(m.short)}</span></div><div class="generation-row"><span class="generation-parents">${m.type==='x'?'♀ ':''}${escapeHtml(r.g1)} <span style="padding:0 9px;color:#83958a">×</span>${m.type==='x'?'♂ ':''}${escapeHtml(r.g2)}</span><span class="mini-note">${candidates.length} ${candidates.length===1?'genotipo posible':'genotipos posibles'}</span></div><div class="descendants">${candidates.map(c=>`<div class="offspring">${visualSvg(c.phenotype,r.mode)}<b>${escapeHtml(c.genotype)}</b><small>${escapeHtml(c.phenotype)}</small><span class="tag" style="margin-top:9px">${pct(c.p)}</span></div>`).join('')}</div>${isLast?`<div class="gen-next"><h3>Elige los progenitores de la siguiente generación</h3><p class="mini-note">Puedes seleccionar genotipos posibles de esta generación. Sus probabilidades de aparición se muestran arriba, pero el siguiente cruce supone que ya fueron seleccionados.</p><div class="gen-selectors"><div class="field"><label for="desc1">${m.type==='x'?'Descendiente hembra (XX)':'Descendiente 1'}</label><select id="desc1">${opts(mother)}</select></div><div class="field"><label for="desc2">${m.type==='x'?'Descendiente macho (XY)':'Descendiente 2'}</label><select id="desc2">${opts(father)}</select></div><button class="btn btn-dark" id="genNext" ${STATE.generations.length>=6?'disabled':''}>Crear generación ${i+2} →</button></div>${STATE.generations.length>=6?'<p class="mini-note" style="margin-top:9px">Has llegado a seis generaciones en esta secuencia. Puedes reiniciar para crear otra.</p>':''}</div>`:''}</article>`
 }).join('');
 const next=$('#genNext');if(next)next.onclick=nextGeneration;
}
function randomSample(r,n){
 const counts=new Map(r.phenotypes.map(d=>[d.name,0]));
 for(let i=0;i<n;i++){
  const q=Math.random();let soFar=0;let name=r.phenotypes.at(-1).name;
  for(const item of r.phenotypes){soFar+=item.p;if(q<soFar+1e-12){name=item.name;break}}
  counts.set(name,counts.get(name)+1);
 }
 return {n,items:r.phenotypes.map(x=>({...x,actual:counts.get(x.name)/n,count:counts.get(x.name)}))};
}
function renderStats(){
 const r=STATE.result;const models=new Set(STATE.history.map(x=>x.mode));
 $('#metrics').innerHTML=`<div class="card metric"><div class="number">${STATE.history.length}</div><div class="label">Cruces guardados en este navegador</div></div><div class="card metric"><div class="number">${models.size}</div><div class="label">Modelos genéticos explorados</div></div><div class="card metric"><div class="number">${r?r.phenotypes.length:0}</div><div class="label">Fenotipos posibles en el último cruce del laboratorio</div></div>`;
 $('#historyList').innerHTML=STATE.history.length?STATE.history.map((item,i)=>`<button type="button" class="history-item" data-history="${i}" aria-label="Repetir cruce ${escapeHtml(item.g1)} por ${escapeHtml(item.g2)}"><span><b>${escapeHtml(item.g1)} × ${escapeHtml(item.g2)}</b><br><span>${escapeHtml(MODELS[item.mode]?.short||item.mode)}</span></span><span>${escapeHtml(item.when)} ↗</span></button>`).join(''):'<p class="mini-note">Aún no has guardado cruces. Realiza uno en el laboratorio para verlo aquí.</p>';
 $$('[data-history]').forEach(b=>b.onclick=()=>{const row=STATE.history[Number(b.dataset.history)];if(!MODELS[row.mode])return;STATE.mode=row.mode;STATE.parents=[row.g1,row.g2];populateParents();runCross(false);go('laboratorio')});
 if(!STATE.sample){$('#sampleResults').innerHTML='<div class="info-callout">Presiona <strong>Generar muestra aleatoria</strong> para comparar el último cruce del laboratorio con una simulación de descendientes.</div>';return}
 $('#sampleResults').innerHTML=STATE.sample.items.map(x=>`<div class="compare-row"><div class="compare-label"><span>${escapeHtml(x.name)}</span><small>${x.count} de ${STATE.sample.n}</small></div><div style="display:grid;grid-template-columns:72px 1fr;align-items:center;gap:9px"><span class="mini-note">${pct(x.p)}</span><div class="bar-track thin"><div class="bar-fill" style="width:${x.p*100}%"></div></div></div><div style="display:grid;grid-template-columns:72px 1fr;align-items:center;gap:9px;margin-top:4px"><span class="mini-note">${pct(x.actual)}</span><div class="bar-track thin"><div class="bar-fill actual" style="width:${x.actual*100}%"></div></div></div></div>`).join('');
}
function renderPopulation(){
 const p=Number($('#alleleFreq').value),q=1-p,n=Number($('#popSize').value);
 const expected=[{name:'AA',p:p*p},{name:'Aa',p:2*p*q},{name:'aa',p:q*q}];
 $('#popFreqLabel').textContent='p = '+p.toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2});
 let extra='';
 if(STATE.popSample && STATE.popSample.p===p && STATE.popSample.n===n){
  extra='<div style="margin-top:17px"><h3 style="font-size:.93rem">Muestra observada · '+n+' individuos</h3>'+htmlBars(STATE.popSample.items,true)+'</div>';
 }
 $('#popOutput').innerHTML='<h3 style="font-size:.93rem">Genotipos esperados en equilibrio</h3>'+htmlBars(expected)+extra+'<p class="mini-note" style="margin-top:14px">AA = p² · Aa = 2pq · aa = q². Estas proporciones describen un modelo de equilibrio, no una regla universal para todas las poblaciones.</p>';
}
function generatePopulation(){
 const p=Number($('#alleleFreq').value),q=1-p,n=Number($('#popSize').value);
 const expected=[{name:'AA',p:p*p},{name:'Aa',p:2*p*q},{name:'aa',p:q*q}];
 const counts={AA:0,Aa:0,aa:0};
 for(let i=0;i<n;i++){const r=Math.random();const genotype=r<expected[0].p?'AA':r<expected[0].p+expected[1].p?'Aa':'aa';counts[genotype]++}
 STATE.popSample={p,n,items:expected.map(x=>({name:x.name,p:counts[x.name]/n}))};
 renderPopulation();
}

const HUMAN_TRAITS=[
 {name:'Color de ojos',icon:'👁️',kind:'Poligénico',brief:'Marrones, verdes, azules y tonos intermedios.',detail:'Participan múltiples regiones del ADN, entre ellas HERC2 y OCA2, que influyen en la melanina del iris. Tener ojos marrones no equivale simplemente a tener un alelo dominante; observar a los padres no permite calcular porcentajes fiables.'},
 {name:'Textura del cabello',icon:'🧑🏽‍🦱',kind:'Multifactorial',brief:'Liso, ondulado, rizado y variaciones.',detail:'Intervienen múltiples genes y factores biológicos. Variantes en TCHH se han asociado a diferencias en algunas poblaciones. La textura puede cambiar a lo largo de la vida y no sigue una tabla de 2 × 2.'},
 {name:'Color del cabello',icon:'🦰',kind:'Poligénico',brief:'Negro, castaño, rubio, pelirrojo y otros.',detail:'MC1R participa en la pigmentación rojiza, pero otros genes también contribuyen al color. No es correcto afirmar que “negro domina a rubio” en todos los casos como si existiera un solo locus.'},
 {name:'Tono de piel',icon:'🫱🏽',kind:'Poligénico',brief:'Gran diversidad de tonos y pigmentación.',detail:'Múltiples variantes genéticas influyen en la producción, el tipo y la distribución de melanina. La exposición a radiación solar también influye en el tono observado. No hay jerarquías biológicas de valor entre tonos.'},
 {name:'Estatura',icon:'📏',kind:'Genes + ambiente',brief:'La altura combina herencia y desarrollo.',detail:'Miles de variantes pueden contribuir a la altura, además de factores como nutrición y salud durante el crecimiento. Dos padres altos no garantizan una altura concreta a sus descendientes.'},
 {name:'Pecas',icon:'🌞',kind:'Multifactorial',brief:'Pequeñas zonas de pigmentación de la piel.',detail:'Pueden asociarse a variantes en MC1R y otros genes, y su visibilidad cambia con la exposición solar. No hay un único alelo universal “con pecas / sin pecas” que sirva para calcular porcentajes.'}
];
const HUMAN_MODEL_IDS=['abo','abcc11','xhumana','tyr'];
const HUMAN_STATE={mode:'abo',parents:['AO','BO'],result:null};
function drawHumanFeatures(){
 $('#humanFeatures').innerHTML=HUMAN_TRAITS.map((t,i)=>`<article class="card feature-card"><div class="feature-symbol" aria-hidden="true">${t.icon}</div><span class="tag purple">${escapeHtml(t.kind)}</span><h3>${escapeHtml(t.name)}</h3><p>${escapeHtml(t.brief)}</p><button class="learn-more" type="button" data-human-feature="${i}" aria-expanded="false">Descubrir los genes +</button><div class="feature-detail">${escapeHtml(t.detail)}</div></article>`).join('');
 $$('[data-human-feature]').forEach(b=>b.onclick=()=>{const card=b.closest('.feature-card');const open=card.classList.toggle('open');b.setAttribute('aria-expanded',String(open));b.textContent=open?'Ocultar explicación −':'Descubrir los genes +'});
}
function populateHumanParents(){
 const m=MODELS[HUMAN_STATE.mode];$('#humanModel').value=HUMAN_STATE.mode;$('#humanBlurb').textContent=m.desc;
 $('#humanRole1').textContent=m.type==='x'?'(XX)':'';$('#humanRole2').textContent=m.type==='x'?'(XY)':'';
 const write=(id,values,current)=>{const sel=$(id);sel.innerHTML=values.map(g=>`<option value="${escapeHtml(g)}">${escapeHtml(g)} · ${escapeHtml(m.phen(g))}</option>`).join('');sel.value=current};
 write('#humanParent1',m.type==='x'?m.female:m.genotypes,HUMAN_STATE.parents[0]);
 write('#humanParent2',m.type==='x'?m.male:m.genotypes,HUMAN_STATE.parents[1]);
}
function selectHumanModel(id){HUMAN_STATE.mode=id;HUMAN_STATE.parents=[...MODELS[id].defaults];populateHumanParents();renderHumanCross()}
function renderHumanCross(){
 try{
  const m=MODELS[HUMAN_STATE.mode],r=calculate(HUMAN_STATE.mode,...HUMAN_STATE.parents);HUMAN_STATE.result=r;
  const table=`<div class="punnett-scroll human-table"><table class="punnett" aria-label="Cuadro de Punnett humano"><thead><tr><th class="corner">♀ / ♂</th>${r.gp.map(g=>`<th scope="col">${escapeHtml(g.label)}<br><small>${pct(g.p)}</small></th>`).join('')}</tr></thead><tbody>${r.gm.map((g,i)=>`<tr><th scope="row">${escapeHtml(g.label)}<br><small>${pct(g.p)}</small></th>${r.gp.map((gp,j)=>{const c=r.cells[i*r.gp.length+j];return `<td><div class="punnett-cell" style="cursor:default" aria-label="${escapeHtml(c.genotype)}: ${pct(c.p)}"><b>${escapeHtml(c.genotype)}</b><span>${pct(c.p)}</span></div></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`;
  $('#humanOutput').innerHTML=`<article class="card result-card"><div class="results-intro"><div><span class="tag">Ejemplo humano calculado</span><h3 style="margin-top:10px">${escapeHtml(m.name.replace('Humana · ',''))}</h3></div><span class="tag purple">${escapeHtml(m.type==='x'?'Ligada al X':'Locus autosómico')}</span></div><div class="family-flow" style="margin-top:18px"><div class="family-member"><span class="family-face" aria-hidden="true">👩</span><strong>${escapeHtml(r.g1)}</strong><small class="mini-note">Progenitor 1</small></div><strong style="font-size:1.6rem;color:#8fa6aa">×</strong><div class="family-member"><span class="family-face" aria-hidden="true">👨</span><strong>${escapeHtml(r.g2)}</strong><small class="mini-note">Progenitor 2</small></div><span style="font-size:1.6rem;color:#8fa6aa">→</span><div class="family-member"><span class="family-face" aria-hidden="true">👶</span><strong>${r.genotypes.length} ${r.genotypes.length===1?'genotipo':'genotipos'}</strong><small class="mini-note">Posibles</small></div></div><h3>Cuadro de Punnett</h3><p class="mini-note">Filas: gametos del progenitor 1. Columnas: gametos del progenitor 2.</p>${table}</article><article class="card result-card"><h3>¿Qué características pueden resultar?</h3><div class="human-stats"><article><strong>Genotipos</strong>${htmlBars(r.genotypes)}</article><article><strong>Fenotipos</strong>${htmlBars(r.phenotypes,true)}</article></div><ol class="explain-list"><li>Cada gameto lleva un alelo de cada locus estudiado: ${r.gm.map(g=>`${escapeHtml(g.label)} (${pct(g.p)})`).join(' o ')} frente a ${r.gp.map(g=>`${escapeHtml(g.label)} (${pct(g.p)})`).join(' o ')}.</li><li>Multiplicamos las probabilidades de cada pareja de gametos para obtener las casillas.</li><li>Sumamos las casillas iguales para calcular cada porcentaje.</li></ol><div class="info-callout warn" style="margin-top:13px"><strong>Alcance del modelo:</strong> ${escapeHtml(m.note)} Las probabilidades no garantizan resultados para una familia real.</div><div class="control-actions" style="margin-top:17px"><button class="btn btn-dark btn-small" id="humanOpenLab">Abrir en laboratorio completo →</button><button class="btn btn-secondary btn-small" id="humanOpenGen">Explorar generaciones →</button></div></article>`;
  $('#humanOpenLab').onclick=()=>{copyHumanToLab();go('laboratorio')};
  $('#humanOpenGen').onclick=()=>{copyHumanToLab();startGenerations();go('generaciones')};
 }catch(e){$('#humanOutput').innerHTML=`<div class="info-callout warn">Error en la simulación: ${escapeHtml(e.message)}</div>`}
}
function copyHumanToLab(){STATE.mode=HUMAN_STATE.mode;STATE.parents=[...HUMAN_STATE.parents];populateParents();runCross(true)}
function renderPlantDemos(){
 const examples=[{mode:'flor',title:'Color de las flores del guisante',pair:'Pp × Pp',desc:'Púrpura dominante frente a blanca: el ejemplo clásico de segregación.',names:['Flores púrpuras','Flores blancas']},{mode:'semilla',title:'Forma de las semillas',pair:'Rr × Rr',desc:'Cruce monohíbrido: semillas lisas o rugosas.',names:['Semillas lisas','Semillas rugosas']},{mode:'dihibrido',title:'Dos rasgos a la vez',pair:'RrYy × RrYy',desc:'Forma y color de semillas con distribución independiente.',names:['Lisa y amarilla','Rugosa y verde']},{mode:'incompleta',title:'Flores de boca de dragón',pair:'Rr × Rr',desc:'Rojo, rosado y blanco: un heterocigoto con fenotipo intermedio.',names:['Flores rojas','Flores rosadas','Flores blancas']}];
 $('#plantDemoGrid').innerHTML=examples.map(e=>`<article class="card plant-demo"><div class="plant-art">${e.names.map(n=>visualSvg(n,e.mode)).join('')}</div><span class="tag">${escapeHtml(e.pair)}</span><h3 style="margin-top:12px">${escapeHtml(e.title)}</h3><p>${escapeHtml(e.desc)}</p><button class="btn btn-secondary btn-small" data-plant-mode="${e.mode}">Experimentar →</button></article>`).join('');
 $$('[data-plant-mode]').forEach(btn=>btn.onclick=()=>{chooseMode(btn.dataset.plantMode);go('laboratorio')});
}

function renderQuiz(){
 const questions=QUIZZES[STATE.quizLevel],q=questions[STATE.quizIndex];const isDone=STATE.quizIndex>=questions.length;
 if(isDone){const n=questions.length;$('#quizOutput').innerHTML=`<div class="quiz-result"><span class="tag">Cuestionario terminado</span><div class="huge">${STATE.quizCorrect}/${n}</div><h3>${STATE.quizCorrect===n?'¡Excelente resultado!':STATE.quizCorrect>=n/2?'¡Buen trabajo!':'Sigue practicando'}</h3><p>Respondiste correctamente ${pct(STATE.quizCorrect/n)} de las preguntas de nivel ${STATE.quizLevel}. Puedes repetir el cuestionario o continuar con otro nivel.</p><button class="btn btn-dark" id="quizRestart">↺ Intentar de nuevo</button></div>`;$('#quizRestart').onclick=()=>{resetQuiz();renderQuiz()};return}
 $('#quizOutput').innerHTML=`<div class="quiz-header"><span class="tag">${STATE.quizLevel.charAt(0).toUpperCase()+STATE.quizLevel.slice(1)}</span><strong class="mini-note">Pregunta ${STATE.quizIndex+1} de ${questions.length}</strong></div><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${questions.length}" aria-valuenow="${STATE.quizIndex}"><div style="width:${STATE.quizIndex/questions.length*100}%"></div></div><div class="question">${escapeHtml(q.q)}</div><div class="answers">${q.a.map((answer,i)=>`<button class="answer ${STATE.quizAnswer!==null?(i===q.correct?'correct':i===STATE.quizAnswer?'incorrect':''):''}" data-answer="${i}" ${STATE.quizAnswer!==null?'disabled':''}>${String.fromCharCode(65+i)}. ${escapeHtml(answer)}</button>`).join('')}</div>${STATE.quizAnswer!==null?`<div class="feedback ${STATE.quizAnswer===q.correct?'':'bad'}"><strong>${STATE.quizAnswer===q.correct?'✓ ¡Correcto!':'✕ Revisemos la respuesta'}</strong><div style="margin-top:5px">${escapeHtml(q.why)}</div></div><button class="btn btn-dark quiz-next" id="quizNext">${STATE.quizIndex===questions.length-1?'Ver mi resultado →':'Siguiente pregunta →'}</button>`:'<p class="mini-note" style="margin-top:16px">Elige una respuesta para ver la explicación.</p>'}`;
 if(STATE.quizAnswer===null)$$('[data-answer]').forEach(b=>b.onclick=()=>{STATE.quizAnswer=Number(b.dataset.answer);if(STATE.quizAnswer===q.correct)STATE.quizCorrect++;renderQuiz()});
 else $('#quizNext').onclick=()=>{STATE.quizIndex++;STATE.quizAnswer=null;renderQuiz()};
}
function resetQuiz(){STATE.quizIndex=0;STATE.quizCorrect=0;STATE.quizAnswer=null}
const pages=new Set(['inicio','aprende','juegos','humanos','plantas','laboratorio','modelos','generaciones','estadisticas','evaluacion']);
function go(page){
 if(!pages.has(page))return;
 $$('.page').forEach(el=>el.classList.toggle('active',el.id===page));
 $$('.nav-link').forEach(b=>{b.classList.toggle('active',b.dataset.route===page);if(b.dataset.route===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 $('#navItems').classList.remove('open');$('#navToggle').setAttribute('aria-expanded','false');
 if(location.hash!=='#'+page)history.replaceState(null,'','#'+page);
 window.scrollTo({top:0,behavior:'instant'});
}
function bindRouteButton(el){if(el.dataset.bound)return;el.dataset.bound='1';el.addEventListener('click',e=>{e.preventDefault();go(el.dataset.route)})}
// Inicialización de contenidos, eventos y estado local. No requiere servidor ni bibliotecas externas.
function init(){
 $('#modelSelect').innerHTML=[['vegetal','🌱 FLORES Y SEMILLAS'],['humana','🧑 GENÉTICA HUMANA'],['animal','🪰 OTROS ORGANISMOS']].map(([cat,label])=>`<optgroup label="${label}">${Object.entries(MODELS).filter(([_,m])=>m.category===cat).map(([k,m])=>`<option value="${k}">${escapeHtml(m.name)}</option>`).join('')}</optgroup>`).join('');
 renderModelGrid();renderLessons();populateParents();runCross(false);renderQuiz();renderPopulation();drawHumanFeatures();renderPlantDemos();
 $('#humanModel').innerHTML=HUMAN_MODEL_IDS.map(id=>`<option value="${id}">${escapeHtml(MODELS[id].name.replace('Humana · ',''))}</option>`).join('');populateHumanParents();renderHumanCross();
 $('#humanModel').onchange=e=>selectHumanModel(e.target.value);$('#humanParent1').onchange=e=>{HUMAN_STATE.parents[0]=e.target.value;renderHumanCross()};$('#humanParent2').onchange=e=>{HUMAN_STATE.parents[1]=e.target.value;renderHumanCross()};$('#humanRun').onclick=renderHumanCross;
 $$('[data-route]').forEach(bindRouteButton);
 $('#navToggle').onclick=()=>{const e=$('#navItems'),open=e.classList.toggle('open');$('#navToggle').setAttribute('aria-expanded',String(open))};
 $('#modelSelect').onchange=e=>chooseMode(e.target.value);
 $('#parent1').onchange=e=>{STATE.parents[0]=e.target.value};
 $('#parent2').onchange=e=>{STATE.parents[1]=e.target.value};
 $('#runCross').onclick=()=>runCross(true);
 $('#resetCross').onclick=()=>{STATE.parents=[...MODELS[STATE.mode].defaults];populateParents();runCross(true)};
 $$('[data-level]').forEach(b=>b.onclick=()=>{STATE.lessonLevel=b.dataset.level;$$('[data-level]').forEach(x=>x.classList.toggle('active',x===b));renderLessons()});
 $('#genStart').onclick=startGenerations;
 $('#genClear').onclick=()=>{STATE.generations=[];renderGenerations()};
 $('#sampleBtn').onclick=()=>{if(!STATE.result)return;STATE.sample=randomSample(STATE.result,Number($('#sampleSize').value));renderStats()};
 $('#alleleFreq').oninput=()=>{STATE.popSample=null;renderPopulation()};
 $('#popSize').onchange=()=>{STATE.popSample=null;renderPopulation()};
 $('#popGenerate').onclick=generatePopulation;
 $('#clearHistory').onclick=()=>{if(!STATE.history.length)return;if(confirm('¿Borrar el historial de cruces guardado en este navegador?')){STATE.history=[];saveHistory();renderStats()}};
 $$('[data-quiz-level]').forEach(b=>b.onclick=()=>{STATE.quizLevel=b.dataset.quizLevel;resetQuiz();$$('[data-quiz-level]').forEach(x=>x.classList.toggle('active',x===b));renderQuiz()});
 window.addEventListener('hashchange',()=>go(location.hash.slice(1)));
 if(pages.has(location.hash.slice(1)))go(location.hash.slice(1));
}
init();
