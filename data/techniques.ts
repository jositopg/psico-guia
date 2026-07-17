import { Technique } from "@/types"

export const techniques: Technique[] = [
  // ── TCC ───────────────────────────────────────────────────────────────────

  {
    id: "reestructuracion-cognitiva",
    name: "Reestructuración Cognitiva",
    slug: "reestructuracion-cognitiva",
    description:
      "Técnica central de la TCC para identificar, cuestionar y reformular pensamientos automáticos negativos y creencias disfuncionales. Ayuda al paciente a desarrollar perspectivas más equilibradas y adaptativas.",
    instructions: `## Objetivo
Identificar pensamientos automáticos disfuncionales y sustituirlos por alternativas más equilibradas y realistas.

## Pasos en sesión

1. **Identificar el pensamiento automático**: "¿Qué pasaba por tu mente justo antes de sentirte así?" Pedir pensamiento concreto, no interpretación.

2. **Explorar la emoción y su intensidad**: "¿Qué emoción sentiste? ¿Del 0 al 100, cuánto?"

3. **Identificar el tipo de distorsión cognitiva**:
   - Catastrofización ("Lo peor siempre me pasa a mí")
   - Pensamiento todo-o-nada ("Si no es perfecto, es un fracaso")
   - Lectura del pensamiento ("Sé que piensa que soy tonto")
   - Sobregeneralización ("Siempre me pasa lo mismo")
   - Filtro mental (centrarse solo en lo negativo)
   - Descalificación de lo positivo
   - Razonamiento emocional ("Me siento mal, por tanto algo va mal")
   - Afirmaciones "debería"
   - Etiquetación ("Soy un fracasado")
   - Personalización

4. **Cuestionar el pensamiento** (preguntas socráticas):
   - "¿Qué evidencias tienes a favor y en contra de ese pensamiento?"
   - "¿Hay otra forma de ver esta situación?"
   - "¿Qué le dirías a un amigo que pensara lo mismo?"
   - "¿Cuál es la probabilidad real de que ocurra lo peor?"
   - "¿Cuánto te importará esto dentro de 5 años?"

5. **Formular el pensamiento alternativo**: Equilibrado, realista, compasivo. No forzosamente positivo.

6. **Reevaluar emoción**: "Ahora, ¿cuánto crees en el pensamiento original? ¿Cómo te sientes?"

## Tarea para casa
Registro de pensamientos (ABC/ABCDE): situación → pensamiento → emoción → cuestionamiento → alternativa.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 30,
    materials: ["Registro de pensamientos ABC/ABCDE", "Lista de distorsiones cognitivas"],
  },

  {
    id: "definicion-por-partes",
    name: 'Definición "Por Partes" (identidad en escala de grises)',
    slug: "definicion-por-partes",
    description:
      "Técnica para desmontar autodefiniciones globales y dicotómicas ('soy ansioso/a', 'soy un desastre') mostrando que ningún rasgo se expresa igual en todos los contextos. Sustituye la identidad en blanco y negro por un autoconcepto en escala de grises, organizado por partes y contextos.",
    instructions: `## Objetivo
Desmontar las autodefiniciones globales y dicotómicas ("soy ansioso/a", "soy un desastre", "soy tímido/a") mostrando que ningún rasgo se expresa igual en todos los contextos, y que la identidad se organiza mejor en escala de grises que en blanco y negro.

## Psicoeducación
"Cuando decimos 'soy ansioso/a' como una definición total, cualquier momento de calma o de seguridad parece 'no contar', porque contradice esa etiqueta. Pero nadie es una sola cosa en todos los contextos. Somos 'por partes': en unas áreas y situaciones despliegas un aspecto, y en otras despliegas el contrario — y ambos son igual de reales."

Fundamento: se apoya en la idea de la autocomplejidad (Linville, 1985) — cuantos más aspectos independientes y matizados tiene el autoconcepto de una persona, menos vulnerable es al malestar cuando un solo aspecto se ve amenazado. Conecta también con el trabajo sobre el pensamiento dicotómico (todo-o-nada), distorsión característica de la baja autoestima y la ansiedad.

## Ejercicio: mapa de contextos
1. Tomar el rasgo o etiqueta que el paciente usa para definirse globalmente (p. ej. "soy ansiosa")
2. Listar contextos y áreas de su vida (trabajo, con amigos cercanos, con la pareja, en casa, con desconocidos, en momentos de ocio, ante ciertas tareas concretas...)
3. Para cada contexto, valorar (0-10, o simplemente "sí / no / a veces") cuánto se manifiesta ese rasgo
4. Visualizar el resultado: casi siempre aparecen contextos donde el rasgo apenas se manifiesta, y otros con distintos grados intermedios
5. Preguntar: "Si en estos contextos no aparece (o aparece mucho menos), ¿qué dice eso sobre si 'soy ansiosa' te define del todo?"

## Reformulación
Ayudar a construir una definición alternativa, no dicotómica: "No soy 'una persona ansiosa' en bloque. Soy alguien que, en ciertos contextos concretos (X, Y), tiende a activarse con ansiedad — y en otros muchos (Z, W) no, o incluso despliega justo lo contrario (calma, seguridad, ayudar a otros a calmarse)."

## Distinción con otras técnicas de la biblioteca
Complementa al Yo Observador (que trabaja la distancia entre el "yo" y sus contenidos mentales) y a la Defusión Cognitiva (que trabaja la distancia con el pensamiento en el momento presente): esta técnica trabaja específicamente la *estructura* de la autodefinición a lo largo de distintos contextos, no solo un pensamiento puntual.

## Aplicación clínica
- Autoestima: contrarrestar autodefiniciones globales negativas ("no valgo", "soy un desastre")
- Trastornos de ansiedad: cuestionar la identidad fusionada con el diagnóstico ("soy una persona ansiosa")
- Útil como ejercicio recurrente: revisar el "mapa de contextos" a lo largo de la terapia y observar cómo se amplían las zonas donde el rasgo temido no aparece`,
    therapeutic_approach: ["TCC", "ACT"],
    duration_minutes: 25,
    materials: ["Plantilla de mapa de contextos"],
  },

  {
    id: "flecha-descendente",
    name: "Técnica de la Flecha Descendente",
    slug: "flecha-descendente",
    description:
      "Técnica cognitiva para descender desde un pensamiento automático superficial hasta la creencia nuclear que lo sostiene, preguntando repetidamente por su significado. A diferencia de la reestructuración cognitiva estándar, no cuestiona el pensamiento sino que profundiza en él.",
    instructions: `## Objetivo
Identificar la creencia nuclear (core belief) que subyace a un pensamiento automático, para poder trabajar en el nivel más profundo que sostiene el patrón de malestar.

## Fundamento
Beck describió una arquitectura de tres niveles: pensamientos automáticos (superficiales, situacionales) → creencias intermedias (reglas, supuestos condicionales: "si... entonces...") → creencias nucleares (globales, sobre uno mismo, los demás o el mundo — p. ej. "no valgo", "no soy digno de amor", "el mundo es peligroso"). La reestructuración cognitiva estándar trabaja bien en el primer nivel; la flecha descendente permite llegar al tercero.

## Procedimiento
1. Partir de un pensamiento automático concreto ya identificado ("Mi jefe no me ha saludado esta mañana")
2. Preguntar repetidamente: "Si eso fuera cierto, ¿qué significaría para ti?" / "¿Y qué tendría eso de malo?" / "¿Qué diría eso de ti?"
3. Anotar cada respuesta y usarla como punto de partida de la siguiente pregunta, "descendiendo" en una flecha vertical
4. Detenerse cuando aparece una afirmación global y absoluta sobre uno mismo, los demás o el mundo ("no valgo nada", "nadie me querrá nunca", "no puedo confiar en nadie") — esa es la creencia nuclear

## Ejemplo
"Mi jefe no me ha saludado" → "Significa que está enfadado conmigo" → "Y si está enfadado, es que he hecho algo mal" → "Y si hago algo mal, es que no soy lo bastante bueno/a en mi trabajo" → "Y eso significa que, en el fondo, no soy suficiente" (creencia nuclear)

## Uso clínico posterior
Una vez identificada la creencia nuclear, no se cuestiona igual que un pensamiento automático puntual: se trabaja a lo largo de varias sesiones, con evidencia acumulada, experimentos conductuales y, si es necesario, técnicas experienciales (silla vacía, focalización) que acompañen el trabajo puramente verbal.

## Precaución clínica
Puede movilizar mucho afecto con rapidez. Ir al ritmo del paciente, validar la emoción que aparece antes de seguir descendiendo, y no forzar la última pregunta si el malestar es muy intenso.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 20,
    materials: [],
  },

  {
    id: "exposicion-interoceptiva",
    name: "Exposición Interoceptiva",
    slug: "exposicion-interoceptiva",
    description:
      "Componente central del tratamiento de control del pánico (Barlow & Craske): inducción deliberada y repetida de sensaciones corporales temidas (taquicardia, mareo, falta de aire) en un contexto seguro, para romper la asociación entre la sensación y la interpretación catastrofista.",
    instructions: `## Objetivo
Romper la asociación aprendida entre sensaciones corporales concretas y su interpretación catastrofista ("esto es un infarto", "voy a perder el control", "me voy a desmayar"), mediante la inducción deliberada y repetida de esas sensaciones.

## Fundamento
Componente central del Tratamiento de Control del Pánico (Panic Control Treatment; Barlow & Craske). En el trastorno de pánico, el miedo no es tanto a una situación externa como a las propias sensaciones corporales ("miedo al miedo"). Evitar actividades que generan esas sensaciones (ejercicio, cafeína, calor) mantiene la hipersensibilidad interoceptiva. La exposición repetida sin escape permite reaprender que la sensación, por intensa que sea, no predice la catástrofe temida.

## Protocolo
1. **Evaluación**: probar una batería de ejercicios breves en sesión y puntuar, para cada uno, la intensidad de la sensación (0-100) y su parecido con los síntomas de una crisis real (0-100):
   - Hiperventilar de pie 60 segundos
   - Girar en una silla giratoria 60 segundos (mareo)
   - Respirar a través de una pajita fina 2 minutos (falta de aire)
   - Subir escaleras o correr sin moverse del sitio (taquicardia)
   - Contener la respiración 30-45 segundos
   - Tensar todo el cuerpo 60 segundos (tensión, calor)
   - Mirar fijamente un punto o la propia mano 90 segundos (despersonalización, mareo)
2. **Jerarquía**: ordenar los ejercicios de menor a mayor malestar generado
3. **Exposición repetida**: practicar cada ejercicio en sesión, permaneciendo con la sensación (sin escape ni "respiración de rescate") hasta que el malestar baje de forma clara; repetir varias veces en la misma sesión
4. **Registro cognitivo**: antes y después de cada ensayo, anotar la predicción catastrófica y lo que realmente ocurrió
5. **Generalización**: prescribir los mismos ejercicios como tarea diaria, y progresivamente en contextos cada vez más parecidos a las situaciones evitadas (ejercicio físico real, cafeína, lugares calurosos)

## Reglas clínicas
- El terapeuta modela primero cada ejercicio
- No interrumpir antes de que el paciente lo decida, salvo contraindicación médica real
- Descartar previamente contraindicaciones médicas (cardiopatía, asma, embarazo, epilepsia) antes de prescribir hiperventilación o contención de la respiración`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 30,
    materials: ["Silla giratoria (opcional)", "Pajita fina", "Registro de exposición interoceptiva"],
  },

  {
    id: "comunicacion-asertiva-estructurada",
    name: "Comunicación Asertiva Estructurada (Técnica del Hablante-Oyente)",
    slug: "comunicacion-asertiva-estructurada",
    description:
      "Técnica estructurada de comunicación de pareja/familia (programa PREP, Markman, Stanley & Blumberg) que separa el turno de hablar y el de escuchar para reducir la escalada de conflicto y garantizar que ambas partes se sientan comprendidas antes de buscar solución.",
    instructions: `## Objetivo
Estructurar la conversación sobre temas cargados emocionalmente para reducir la escalada de conflicto y garantizar que ambas personas se sientan escuchadas antes de buscar solución.

## Fundamento
Técnica central del programa PREP (Prevention and Relationship Enhancement Program; Markman, Stanley & Blumberg, 2010), uno de los programas de prevención y mejora de pareja con más ensayos controlados que respaldan su eficacia para reducir la escalada destructiva de conflicto.

## Reglas del ejercicio

**Materiales**: un objeto pequeño que funcione como "turno de palabra" — solo quien lo sostiene puede hablar.

**Rol del hablante**
- Habla en primera persona, sobre su propia experiencia ("yo siento...", "para mí...")
- Frases cortas, para que el oyente pueda parafrasear con precisión
- No interpreta las intenciones del otro ni generaliza ("tú siempre...")

**Rol del oyente**
- Solo parafrasea lo que ha entendido, sin añadir su opinión, defenderse ni contraargumentar todavía
- "Lo que te he escuchado decir es..."
- Pregunta si lo ha entendido bien antes de continuar

**Cambio de turno**
Se intercambia el objeto y los roles solo cuando el oyente ha parafraseado correctamente y el hablante confirma sentirse comprendido.

## Procedimiento en sesión
1. Elegir un tema de dificultad baja-media para la primera práctica (no el conflicto más doloroso de la relación)
2. Explicar y modelar las reglas con un ejemplo breve
3. Practicar con supervisión del terapeuta, interrumpiendo con suavidad si se rompen las reglas (defenderse, interpretar, alzar la voz)
4. Solo después de que ambas partes se sientan escuchadas, pasar (si corresponde) a la fase de búsqueda conjunta de solución — nunca antes

## Aplicación clínica
Especialmente útil en las primeras fases del trabajo de pareja o familia, antes de abordar los conflictos de fondo, para instalar una estructura de comunicación segura que sostenga el resto del proceso terapéutico.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 30,
    materials: ["Objeto para marcar el turno de palabra"],
  },

  {
    id: "limites-personales-dear-man",
    name: "Límites Personales y Asertividad Relacional (DEAR MAN)",
    slug: "limites-personales-dear-man",
    description:
      "Entrenamiento en poner límites y hacer peticiones dentro de una relación cercana sin caer en la pasividad ni en la agresividad, usando el guion estructurado DEAR MAN de la terapia dialéctico-conductual (Linehan). Distinto de los límites estructurales entre subsistemas familiares: aquí el foco es la habilidad individual de defender el propio espacio dentro del vínculo.",
    instructions: `## Objetivo
Entrenar la capacidad de expresar necesidades, decir que no y defender el propio espacio dentro de una relación cercana, sin pasividad (callarse y acumular resentimiento) ni agresividad (imponer), y sin que poner un límite se viva como una amenaza para el vínculo.

## Fundamento
La asertividad se define clásicamente (Alberti & Emmons, 1970) como el punto medio entre la pasividad y la agresividad: expresar los propios derechos, necesidades y opiniones respetando también los del otro. Dentro de la pareja o la familia, la dificultad para poner límites suele sostenerse en la creencia de que hacerlo pone en riesgo el vínculo — a menudo aprendida en la familia de origen o conectada con un [[apego-ansioso]] (ver esa guía para el trabajo de fondo sobre el miedo al conflicto/abandono).

## Tipos de límites (adaptado de Tawwab, 2021)
Psicoeducar con esta distinción, útil para que el paciente se sitúe:
- **Límites porosos**: dificultad para decir que no, sobreimplicación en los problemas del otro, resentimiento acumulado por no expresar necesidades a tiempo
- **Límites rígidos**: distancia emocional excesiva como protección, dificultad para pedir ayuda o dejar entrar al otro
- **Límites sanos**: flexibles según el contexto y la relación, comunicados de forma clara y sostenidos sin necesidad de justificarse en exceso

## El guion DEAR MAN (Linehan, 1993 — habilidades de efectividad interpersonal de la TDC)
Protocolo estructurado para hacer una petición o poner un límite concreto en una situación específica:
- **D**escribe: los hechos de la situación, sin interpretación ni juicio ("Las últimas tres veces que...")
- **E**xpresa: cómo te sientes al respecto, en primera persona ("Me siento...")
- **A**sertar (Assert): pide o afirma el límite con claridad, sin dar rodeos ni disculparte en exceso ("Necesito que...", "No voy a poder...")
- **R**efuerza: explica el beneficio, para el otro o para la relación, de acceder a la petición
- **M**indful (atención plena): mantente centrado en el tema, sin desviarte aunque el otro cambie de tema o traiga reproches pasados
- **A**parenta seguridad: tono de voz firme y contacto visual, aunque por dentro haya inseguridad
- **N**egocia: mantente abierto/a a un término medio cuando tenga sentido, sin ceder en lo que es innegociable

## Práctica en sesión
1. Elegir una situación real reciente en la que el paciente quiso poner un límite y no lo hizo (o lo hizo de forma pasiva-agresiva)
2. Construir juntos el guion DEAR MAN por escrito, frase por frase
3. Ensayar en role-play, con el terapeuta representando a la otra persona
4. Anticipar la respuesta probable del otro (incluida la posibilidad de que no siente bien) y preparar cómo sostener el límite sin escalar ni retractarse

## Obstáculos frecuentes
- **Culpa al poner el límite**: trabajar la diferencia entre "hacer sentir mal a alguien" y "herir" a alguien — un límite razonable puede incomodar sin ser dañino
- **Miedo a la reacción del otro**: especialmente relevante si hay un patrón de apego ansioso o historia de conflicto evitado en la familia de origen
- **Confundir límite con castigo**: un límite se enuncia desde la propia necesidad, no como sanción al otro

## Diferencia con otras técnicas de la biblioteca
Distinta de la [[comunicacion-asertiva-estructurada]] (que estructura una conversación de escucha mutua) y de los límites estructurales trabajados en [[actualizacion-familiar]] (fronteras entre subsistemas familiares): aquí el foco es la habilidad individual, aplicable en cualquier relación cercana, de pedir y sostener un límite concreto.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 30,
    materials: ["Guion DEAR MAN por escrito"],
  },

  {
    id: "disonancia-corporal-body-project",
    name: "Disonancia Cognitiva sobre el Ideal Corporal (Body Project)",
    slug: "disonancia-corporal-body-project",
    description:
      "Programa de prevención de la insatisfacción corporal (Stice, Shaw et al.) con el mayor respaldo empírico en ensayos controlados para población subclínica. La persona argumenta activamente en contra del ideal de delgadez/belleza culturalmente impuesto, generando disonancia cognitiva que reduce su interiorización.",
    instructions: `## Objetivo
Reducir la interiorización del ideal corporal culturalmente impuesto mediante disonancia cognitiva: hacer que la persona argumente activamente en contra de ese ideal, en lugar de recibir psicoeducación pasiva sobre él.

## Fundamento
The Body Project (Stice, Shaw y colaboradores) es, a día de hoy, el programa de prevención de insatisfacción corporal con más ensayos controlados aleatorizados que respaldan su eficacia, específicamente en población con insatisfacción corporal subclínica (no TCA instaurado). Su mecanismo no es informativo sino experiencial: cuando una persona defiende en voz alta o por escrito una postura contraria a una creencia que sostiene (el ideal de delgadez/belleza como deseable), se genera una incomodidad psicológica (disonancia) que el cerebro tiende a resolver ajustando la creencia original — en este caso, reduciéndola.

## Ejercicios (elegir uno o varios según el tiempo disponible)

### Carta a una adolescente
"Escribe una carta a una chica o chico adolescente explicándole por qué perseguir el ideal de belleza que ves en redes/publicidad puede hacerle daño. Sé lo más convincente posible."

### Los costes del ideal
Pedir al paciente que enumere, en voz alta o por escrito, todo lo que ha sacrificado o le ha costado (tiempo, dinero, relaciones, salud, disfrute) perseguir ese ideal corporal — sin permitir que la lista se convierta en un listado de "beneficios" a mitad de camino.

### Role-play de contra-argumentación
El terapeuta (o, en formato grupal, otro participante) defiende el ideal corporal dominante con argumentos típicos ("es solo cuidarse", "da más oportunidades", "es cuestión de fuerza de voluntad"); el paciente debe rebatirlos activamente, con sus propias palabras.

### Eslogan contra la cultura de la dieta
Pedir que cree un eslogan o frase breve y personal que resuma su postura crítica ante el ideal impuesto, para poder recordarla en momentos de comparación social.

## Procedimiento
1. Explicar brevemente el objetivo (sin extenderse en la teoría — el ejercicio funciona mejor por la acción que por la explicación)
2. Elegir un ejercicio y darle tiempo suficiente para que el paciente lo desarrolle con esfuerzo genuino, no de forma mecánica
3. Compartir y comentar lo producido, sin corregir el contenido — el efecto ocurre en el proceso de argumentar, no en la calidad literaria
4. Repetir con variaciones en sesiones sucesivas: el efecto es acumulativo, no de una sola exposición

## Nota clínica
A diferencia de otras técnicas de la biblioteca centradas en la propia experiencia interna del paciente, esta técnica trabaja sobre la interiorización de una norma cultural — es más eficaz en formato grupal (formato original del programa), pero mantiene utilidad en formato individual.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 30,
    materials: ["Papel y bolígrafo"],
  },

  {
    id: "exposicion-corporal-espejo",
    name: "Exposición Corporal (Mirror Exposure)",
    slug: "exposicion-corporal-espejo",
    description:
      "Exposición guiada y repetida frente al espejo, con descripción no evaluativa del propio cuerpo, para reducir la evitación y el malestar (ansiedad, asco, vergüenza) asociados a mirar el propio cuerpo. Respaldada por ensayos controlados (Delinsky & Wilson, 2006; Vocks et al., 2008).",
    instructions: `## Objetivo
Reducir la evitación y el malestar asociados a mirar y describir el propio cuerpo, mediante exposición repetida y guiada frente al espejo con descripción no evaluativa.

## Fundamento
Varios ensayos controlados (Delinsky & Wilson, 2006; Key, George, Beattie, Stammers, Lacey & Waller, 2002; Vocks, Wächter, Wucherer & Kosfelder, 2008) muestran que la exposición corporal guiada reduce la insatisfacción corporal y la evitación del propio cuerpo de forma más eficaz que la sola discusión verbal. Se apoya en el mismo principio que la exposición a estímulos temidos en ansiedad: evitar mirar el propio cuerpo (evitar espejos, fotos, ropa ajustada) mantiene el malestar; la exposición prolongada y repetida permite que ese malestar se habitúe.

## Contraindicación
No iniciar si hay sospecha de TCA activo o si el cribado (SCOFF) sugiere riesgo — en ese contexto, la exposición corporal debe ser conducida por un equipo especializado, no desde un abordaje generalista.

## Protocolo
1. **Preparación**: explicar el fundamento y acordar el nivel de exposición inicial (con ropa cómoda, ropa interior... según lo que el paciente tolere empezar — no forzar el nivel más expuesto desde el principio)
2. **Descripción neutra, de arriba a abajo**: frente al espejo (de cuerpo entero si es posible), pedir al paciente que describa su cuerpo en voz alta, parte por parte, en términos **descriptivos, no evaluativos** ("mis hombros son anchos", no "mis hombros son horribles") — redirigir con suavidad cada vez que aparezca un juicio de valor
3. **Incluir las partes evitadas**: asegurar que la descripción recorra también las zonas que el paciente tiende a evitar mirar o mencionar
4. **Registro de malestar**: puntuar el malestar (0-100) al inicio, a mitad y al final del ejercicio — el objetivo es observar el descenso dentro de la misma sesión
5. **Repetición**: repetir el ejercicio en sesiones sucesivas y, progresivamente, como tarea para casa, hasta que el malestar inicial disminuya de forma consistente

## Progresión
Igual que en cualquier jerarquía de exposición: empezar por el nivel tolerable (p. ej. solo cara y manos, vestido/a) y avanzar gradualmente hacia el cuerpo completo y las zonas más evitadas, solo cuando el nivel anterior ya genera menos malestar.

## Aplicación clínica
Especialmente indicada cuando hay evitación activa de espejos, fotos o ropa ajustada, y cuando la insatisfacción corporal se sostiene en parte por la falta de contacto real con la propia imagen —sustituida por una imagen mental, a menudo distorsionada y más negativa que la real.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 25,
    materials: ["Espejo de cuerpo entero", "Registro de malestar (SUDS)"],
  },

  {
    id: "apreciacion-funcionalidad-corporal",
    name: "Apreciación de la Funcionalidad Corporal",
    slug: "apreciacion-funcionalidad-corporal",
    description:
      "Tarea estructurada de escritura/reflexión (Alleva et al., 2015, 'Expand Your Horizon') que reorienta la atención de la evaluación estética del cuerpo hacia todo lo que el cuerpo permite hacer. Validada en ensayo controlado: reduce la insatisfacción corporal más que una tarea centrada en la apariencia.",
    instructions: `## Objetivo
Reorientar la atención de la evaluación estética del cuerpo hacia todo lo que el cuerpo permite hacer, reduciendo el peso relativo de la apariencia en la autoevaluación corporal.

## Fundamento
Basada en la intervención "Expand Your Horizon" (Alleva, Martijn, Van Breukelen, Jansen & Karos, 2015), validada en ensayo controlado: escribir de forma estructurada sobre la funcionalidad del propio cuerpo reduce la insatisfacción corporal de forma significativamente mayor que una tarea de control centrada en la apariencia. Se apoya en la distinción entre **apreciación de la apariencia** y **apreciación de la funcionalidad** (Body Functionality Appreciation; Alleva, Tylka & Kroon Van Diest, 2017), dos dimensiones parcialmente independientes de la relación con el propio cuerpo.

## Categorías de funcionalidad a explorar
Guiar la escritura o la reflexión verbal por categorías concretas —no dejar la tarea abierta, ya que la especificidad mejora el resultado—:
- **Capacidades físicas**: caminar, correr, bailar, cargar peso, mantener el equilibrio
- **Procesos internos**: respirar, digerir, sanar heridas, luchar contra infecciones, regular la temperatura
- **Comunicación corporal**: sonreír, gesticular, abrazar, la expresión facial de las emociones
- **Creatividad**: cocinar, tocar un instrumento, pintar, escribir a mano
- **Funciones sensoriales**: ver un atardecer, oír música, saborear la comida, sentir el sol en la piel, el tacto de un abrazo

## Procedimiento
1. Elegir 2-3 categorías y pedir al paciente que escriba, con el mayor detalle posible, ejemplos concretos y recientes de su propia vida en cada una ("¿qué hizo tu cuerpo por ti esta semana?")
2. Leer en voz alta lo escrito y explorar la reacción emocional
3. Repetir el ejercicio con distintas categorías en sesiones sucesivas
4. Tarea para casa: un breve registro diario de "algo que mi cuerpo me permitió hacer hoy"

## Diferencia con la neutralidad corporal general
La neutralidad corporal es una actitud general (dejar de evaluar estéticamente); esta es una técnica estructurada y activa, con protocolo propio y el respaldo de un ensayo controlado específico — no solo una reformulación conceptual.`,
    therapeutic_approach: ["TCC", "Humanista"],
    duration_minutes: 20,
    materials: ["Papel y bolígrafo", "Lista de categorías de funcionalidad"],
  },

  {
    id: "exposicion-gradual",
    name: "Exposición Gradual",
    slug: "exposicion-gradual",
    description:
      "Enfrentamiento sistemático y progresivo al estímulo temido, en ausencia de la respuesta de evitación. La técnica más eficaz para los trastornos de ansiedad. Puede realizarse en vivo, en imaginación o mediante realidad virtual.",
    instructions: `## Objetivo
Reducir la respuesta de ansiedad mediante habituación/extinción, desafiando la predicción de que la ansiedad es insoportable o el resultado catastrófico.

## Pasos

1. **Psicoeducación**: Explicar el modelo de la ansiedad: la evitación mantiene el miedo. La curva de ansiedad siempre baja sin evitar.

2. **Construir la jerarquía de exposición**:
   - Con el paciente, listar situaciones relacionadas con el miedo
   - Puntuar cada una de 0 a 100 (unidades subjetivas de ansiedad - SUDS)
   - Ordenarlas de menor a mayor
   - Incluir al menos 8-12 escalones

3. **Reglas de la exposición**:
   - Sin escapar ni evitar durante la exposición
   - Sin conductas de seguridad (móvil, acompañante innecesario, distracciones)
   - Permanecer hasta que la ansiedad baje al menos un 50%
   - Empezar por el escalón más bajo (SUDS 30-40)

4. **Primera exposición en sesión** (modelado si es necesario):
   - Terapeuta puede acompañar en las primeras
   - Registrar SUDS cada 5 minutos
   - Procesar la experiencia al terminar

5. **Exposición entre sesiones**:
   - Acordar las exposiciones para casa
   - Registrar: situación, duración, SUDS al inicio/máximo/al final
   - Repetir cada escalón hasta SUDS < 30 antes de subir

## Variantes
- **Exposición interoceptiva**: para pánico, inducir síntomas físicos (hiperventilación, giro en silla)
- **En imaginación**: para fobias de difícil acceso
- **Inundación**: empezar directamente por el escalón más alto (menos frecuente)

## Tarea para casa
Registro de exposición: fecha, situación, SUDS inicio/máximo/final, observaciones.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 45,
    materials: ["Jerarquía de exposición", "Registro de exposición", "Termómetro SUDS"],
  },

  {
    id: "relajacion-muscular-progresiva",
    name: "Relajación Muscular Progresiva (Jacobson)",
    slug: "relajacion-muscular-progresiva",
    description:
      "Técnica de tensión-distensión sistemática de grupos musculares para producir relajación profunda. Útil para reducir la activación fisiológica de la ansiedad y la tensión crónica.",
    instructions: `## Objetivo
Reducir la tensión muscular y la activación del sistema nervioso autónomo. Entrenar la discriminación entre tensión y relajación.

## Protocolo (versión abreviada en sesión)

**Posición**: sentado cómodamente o tumbado. Ojos cerrados. Voz suave y pausada.

**Grupos musculares** (tensionar 5-7 segundos, relajar 20-30 segundos):
1. Manos y antebrazos (apretar puño)
2. Bíceps (doblar el codo, tensar)
3. Hombros (elevar hacia orejas)
4. Frente (arrugar)
5. Ojos y nariz (apretar)
6. Mandíbula (morder con fuerza)
7. Cuello (presionar cabeza hacia atrás)
8. Pecho y abdomen (inspirar profundo y tensar)
9. Muslos (tensar)
10. Pantorrillas (punta del pie hacia arriba)
11. Pies (dedos hacia abajo)

**Instrucción tipo**: "Ahora, aprieta el puño derecho con fuerza... nota la tensión... y... suelta. Nota la diferencia. Deja que esa sensación de calor y relajación se extienda por toda la mano..."

## Progresos de entrenamiento
- Semanas 1-2: versión larga (16 grupos musculares)
- Semanas 3-4: versión abreviada (8 grupos)
- Semanas 5-6: versión ultra-abreviada (4 grupos: brazos, cara, tronco, piernas)
- A largo plazo: relajación solo por recuerdo (sin tensión)

## Tarea para casa
Practicar 1-2 veces al día, 20-30 minutos. Registrar nivel de tensión antes/después (0-10).`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 25,
    materials: ["Audio guiado", "Registro de práctica"],
  },

  {
    id: "respiracion-diafragmatica",
    name: "Respiración Diafragmática",
    slug: "respiracion-diafragmatica",
    description:
      "Técnica de control de la respiración para reducir la hiperventilación y la activación autonómica. Fundamental para el manejo agudo de la ansiedad y las crisis de pánico.",
    instructions: `## Objetivo
Revertir la hiperventilación, activar el sistema nervioso parasimpático y reducir los síntomas físicos de ansiedad.

## Psicoeducación previa
Explicar el ciclo: ansiedad → respiración torácica rápida → hiperventilación → CO₂ baja → síntomas (mareo, hormigueo, opresión) → más ansiedad.

## Técnica en sesión

1. **Mano en el pecho, mano en el abdomen**: comprobar cuál se mueve.

2. **Respiración abdominal**:
   - Inspirar por la nariz (4 segundos): el abdomen sube, el pecho quieto
   - Retener levemente (1-2 segundos)
   - Espirar por la boca despacio (6-8 segundos): abdomen baja
   - Objetivo: ~6 respiraciones por minuto

3. **Variante 4-7-8** (para uso en crisis):
   - Inspirar 4 segundos
   - Retener 7 segundos
   - Espirar 8 segundos
   - Repetir 4 ciclos

4. **Práctica en sesión**: 5-10 minutos. Observar el efecto.

## Tarea para casa
Practicar 2-3 veces al día en momentos de calma. Usar en situaciones de ansiedad como primera herramienta de regulación.

## Nota clínica
Algunos pacientes con pánico se asustan al notar cambios en la respiración. En esos casos, normalizar la experiencia y practicar con los ojos abiertos inicialmente.`,
    therapeutic_approach: ["TCC", "Humanista"],
    duration_minutes: 15,
    materials: ["App de respiración guiada (opcional)"],
  },

  {
    id: "activacion-conductual",
    name: "Activación Conductual",
    slug: "activacion-conductual",
    description:
      "Técnica específica para la depresión. Incremento gradual de actividades reforzantes para romper el ciclo de retirada-apatía-depresión. No espera a tener ganas para actuar: la conducta precede al estado de ánimo.",
    instructions: `## Objetivo
Interrumpir el ciclo de evitación y retirada que mantiene la depresión. Aumentar el contacto con reforzadores naturales.

## Conceptos clave a transmitir al paciente
- "La acción precede a la motivación, no al revés"
- "No esperes a tener ganas: empieza a hacer y las ganas llegan"
- "La retirada a corto plazo alivia, pero a largo plazo alimenta la depresión"

## Pasos

1. **Registro de actividades** (semana 1):
   - Registrar todo lo que hace durante la semana (hora a hora si es posible)
   - Puntuar ánimo (0-10) y placer/maestría (0-10) en cada actividad
   - Identificar actividades que suben/bajan el estado de ánimo

2. **Identificar actividades reforzantes perdidas**:
   - "¿Qué hacías antes cuando te sentías bien que ya no haces?"
   - Categorías: social, ocio, ejercicio, naturaleza, logro, cuidado personal

3. **Programar actividades gradualmente**:
   - Empezar con actividades pequeñas (duración corta, bajo esfuerzo)
   - Programar en la agenda con horario específico
   - No más de 1-2 actividades nuevas por semana al principio
   - Mezclar actividades de placer con actividades de logro

4. **Revisión semanal**:
   - Qué se hizo y qué no
   - ¿Cómo afectó al estado de ánimo?
   - Ajustar el plan

## Tarea para casa
Agenda de actividades semanal + registro de ánimo pre/post actividad.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 30,
    materials: ["Registro de actividades y estado de ánimo", "Agenda semanal"],
  },

  {
    id: "resolucion-problemas",
    name: "Resolución de Problemas",
    slug: "resolucion-problemas",
    description:
      "Entrenamiento en pasos sistemáticos para abordar problemas de forma efectiva. Útil en TAG (rumiación improductiva) y depresión (indefensión). Distingue entre problemas solucionables e insolucionables.",
    instructions: `## Objetivo
Reducir la rumiación improductiva y desarrollar habilidades de afrontamiento activo ante problemas reales.

## Psicoeducación
Distinguir entre:
- **Problema real y soluble**: requiere acción → resolución de problemas
- **Problema real e insoluble**: requiere aceptación → técnicas de aceptación
- **Preocupación hipotética**: "¿Y si...?" → cuestionamiento cognitivo

## Los 6 pasos

1. **Definir el problema** con precisión: "¿Cuál es exactamente el problema?"
   - Concreto, específico, observable
   - En términos propios (no de otros)

2. **Generar alternativas** (brainstorming):
   - Cantidad, no calidad inicialmente
   - Sin juzgar ni criticar
   - Incluir opciones "locas" o imperfectas

3. **Evaluar cada alternativa**:
   - Pros y contras de cada opción
   - ¿Es posible? ¿Es eficaz? ¿Qué coste tiene?

4. **Tomar una decisión**: Elegir la mejor opción o combinación.

5. **Planificar la ejecución**:
   - Pasos concretos, con fecha y responsable
   - Anticipar obstáculos

6. **Evaluar el resultado**:
   - ¿Funcionó? ¿Qué aprendimos?
   - Si no funcionó: volver al paso 2

## Tarea para casa
Ficha de resolución de problemas para aplicar ante una situación problemática concreta de la semana.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 30,
    materials: ["Ficha de resolución de problemas"],
  },

  // ── ACT ───────────────────────────────────────────────────────────────────

  {
    id: "defusion-cognitiva",
    name: "Defusión Cognitiva",
    slug: "defusion-cognitiva",
    description:
      "Técnica ACT para cambiar la relación con los pensamientos: en lugar de luchar contra ellos o creerlos literalmente, observarlos como eventos mentales pasajeros. No busca eliminar pensamientos sino reducir su impacto.",
    instructions: `## Objetivo
Reducir la fusión con los pensamientos disfuncionales sin necesidad de cambiar su contenido.

## Psicoeducación ACT sobre pensamientos
"Los pensamientos son solo palabras, no hechos. El problema no es tener pensamientos difíciles, sino quedar atrapados en ellos como si fueran la realidad."

## Ejercicios de defusión

### Técnica de las "hojas en el río"
"Imagina que estás sentado junto a un río. Están pasando hojas. Cada vez que tengas un pensamiento, ponlo en una hoja y observa cómo se va."

### Técnica del "bus con pasajeros"
"Tú eres el conductor del bus. Los pensamientos son pasajeros que intentan decirte adónde ir. ¿Puedes seguir conduciendo hacia tus valores aunque los pasajeros hagan ruido?"

### "Yo me doy cuenta de que pienso que..."
Añadir este prefijo crea distancia: "Me doy cuenta de que estoy teniendo el pensamiento de que soy un fracasado."

### Repetición rápida de la palabra
Repetir la palabra que contiene el pensamiento negativamente cargado (ej. "inútil, inútil, inútil...") muy rápido durante 30 segundos. La palabra pierde su carga emocional.

### "¿Esto sirve o no sirve?"
En lugar de "¿Es verdad este pensamiento?", preguntar: "¿Seguir este pensamiento te acerca o te aleja de lo que valoras?"

## Clave clínica
La defusión NO busca hacer desaparecer los pensamientos ni convencer de que son falsos. Busca cambiar la relación con ellos.`,
    therapeutic_approach: ["ACT"],
    duration_minutes: 20,
    materials: ["Metáforas ACT impresas (opcional)"],
  },

  {
    id: "clarificacion-valores",
    name: "Clarificación de Valores",
    slug: "clarificacion-valores",
    description:
      "Proceso de identificar lo que realmente importa al paciente, independientemente de sus síntomas. Los valores guían la dirección de vida y motivan la acción comprometida incluso en presencia de malestar.",
    instructions: `## Objetivo
Conectar al paciente con lo que es verdaderamente importante para él/ella, para usarlo como brújula terapéutica.

## Diferencia valores vs. metas
- **Metas**: destinos concretos que se alcanzan (p. ej., encontrar pareja)
- **Valores**: direcciones de vida continuas (p. ej., conexión íntima y cuidado mutuo)

## Ejercicio: Rueda de Valores (áreas de vida)
Pedir al paciente que evalúe qué importancia tiene cada área (1-10) y cuánto la está viviendo actualmente (1-10):
1. Familia de origen
2. Relaciones de pareja/íntimas
3. Amistad y vida social
4. Trabajo/carrera
5. Educación/aprendizaje
6. Ocio/recreo
7. Salud/cuerpo
8. Espiritualidad/trascendencia
9. Contribución a la comunidad
10. Autocuidado/crecimiento personal

**Discutir brechas**: áreas con alta importancia y baja vivencia → oportunidades de acción comprometida.

## Ejercicio: "En tu funeral..."
"Imagina que estás en tu propio funeral. Una persona que te conoce bien se levanta a hablar. ¿Qué te gustaría que dijera sobre cómo viviste? ¿Qué tipo de persona fuiste?"

## Ejercicio: Carta a uno mismo del futuro
"Escribe una carta desde tu yo de dentro de 10 años, que ha vivido en coherencia con sus valores, a tu yo actual."

## Conexión con la terapia
"¿Qué te gustaría que cambiara esta terapia para que puedas vivir más en línea con lo que valoras?"`,
    therapeutic_approach: ["ACT"],
    duration_minutes: 30,
    materials: ["Rueda de valores", "Cuestionario de valores (VLQ)"],
  },

  {
    id: "aceptacion-apertura",
    name: "Aceptación y Apertura Experiencial",
    slug: "aceptacion-apertura",
    description:
      "Disposición activa a experimentar emociones, pensamientos y sensaciones difíciles sin luchar contra ellos ni evitarlos. La aceptación en ACT es una alternativa activa a la evitación experiencial, no resignación pasiva.",
    instructions: `## Objetivo
Reducir la lucha inútil contra el malestar interno y desarrollar una relación más flexible con la experiencia.

## Psicoeducación
"¿Cuánta energía has gastado intentando no sentirte así? ¿Ha funcionado a largo plazo? La lucha contra el malestar a menudo lo amplifica."

Metáfora del arenas movedizas: "Cuanto más luchas, más te hundes. La solución es extenderte y no luchar."

## Ejercicio: Observar el malestar
1. "Identifica dónde sientes la emoción difícil en el cuerpo"
2. "Dale una forma, un color, una textura"
3. "Observa sin intentar cambiarla"
4. "¿Puedes hacerle un poco de espacio? No para que te guste, sino para que esté sin que tengas que luchar contra ella"

## Metáfora del pasajero en el autobús
"Las emociones difíciles son como pasajeros molestos. Cuando los dejas subir sin pelear, puedes seguir conduciendo. Cuando los intentas echar, accidentas el autobús."

## Ejercicio: Surfear la ola
"Las emociones son olas. Tienen un pico y luego bajan. Tu trabajo no es parar la ola, sino aprender a surfearla sin caer."

## Distinción clave
Aceptación ≠ resignación. Aceptación = reconocer lo que es sin agravar el sufrimiento peleando con la realidad. Puede coexistir con trabajar para cambiar lo que se puede cambiar.`,
    therapeutic_approach: ["ACT"],
    duration_minutes: 25,
    materials: [],
  },

  {
    id: "mindfulness-formal",
    name: "Mindfulness Formal",
    slug: "mindfulness-formal",
    description:
      "Práctica de atención plena deliberada: meditación de la respiración, exploración corporal (body scan), movimiento consciente. Desarrolla la capacidad de observar la experiencia presente sin juzgarla.",
    instructions: `## Objetivo
Desarrollar la capacidad de observar la experiencia presente (pensamientos, emociones, sensaciones) con curiosidad y sin juicio.

## Práctica de anclaje en la respiración (10 min)
"Cierra los ojos. Dirige tu atención a la respiración, a las sensaciones físicas: el aire entrando y saliendo, el movimiento del pecho o el abdomen. No intentes controlar la respiración, solo observarla. Cuando notes que la mente se ha ido (a pensamientos, recuerdos, planes), simplemente vuelve. Ese momento de darse cuenta ES la práctica. No es un fallo, es el entrenamiento."

## Body Scan (escaneo corporal, 20-30 min)
Guiar la atención por el cuerpo parte por parte, desde los pies hasta la cabeza. Observar sensaciones sin intentar cambiarlas. Útil para:
- Reconexión con el cuerpo (disociación, trauma)
- Detectar tensión crónica
- Manejo del dolor crónico
- Insomnio

## Mindfulness informal
- Comer conscientemente
- Caminar conscientemente
- Actividades cotidianas con presencia plena (ducha, fregado, etc.)
- "Pausa de 3 minutos" en momentos de estrés

## Recomendaciones para casa
- Apps: Headspace, Calm, Petit Bambou, Insight Timer
- Comenzar con 5-10 minutos diarios
- Sin expectativas de "vacilar la mente" (es imposible y no es el objetivo)`,
    therapeutic_approach: ["ACT", "TCC"],
    duration_minutes: 20,
    materials: ["Audio guiado de meditación", "App de mindfulness"],
  },

  {
    id: "yo-observador",
    name: "Yo Observador (Self-as-Context)",
    slug: "yo-observador",
    description:
      "Ejercicio ACT para conectar con la perspectiva del observador: la parte de uno mismo que siempre ha estado ahí, que observa pensamientos y emociones sin ser ninguno de ellos. Útil para reducir la fusión con la identidad negativa.",
    instructions: `## Objetivo
Conectar con una perspectiva estable desde la que observar la propia experiencia, sin confundirse con sus contenidos.

## Psicoeducación
"Hay una parte de ti que ha estado observando toda tu vida: cuando eras niño, adolescente, ahora. Esa parte no ha cambiado aunque todo lo demás haya cambiado. Es el 'yo que observa', y es más que tus pensamientos, tus emociones o tus roles."

## Ejercicio del "Yo observador" (en sesión)
"Cierra los ojos. Nota que hay una parte de ti que está aquí, ahora, observando. Observa que eres consciente de... [nombrar sonidos, sensaciones, pensamientos]. Tú no eres ese sonido. Tú no eres esa sensación. Eres la conciencia que los observa."

"Ahora lleva esa conciencia a un pensamiento difícil que tienes sobre ti. [Pausa] ¿Puedes notar que hay algo en ti que está observando ese pensamiento? Ese observador no puede ser dañado por el pensamiento porque no ES el pensamiento."

## Metáfora del cielo y las nubes
"Tus pensamientos y emociones son como las nubes: a veces oscuras y tormentosas. Pero tú eres el cielo. El cielo nunca se convierte en una nube. Las nubes pasan."

## Aplicación clínica
Especialmente útil para pacientes con:
- Identidad muy fusionada con diagnóstico ("Soy ansioso")
- Historia de trauma que ha dado forma a la identidad
- Baja autoestima ("Soy un fracasado")`,
    therapeutic_approach: ["ACT"],
    duration_minutes: 20,
    materials: [],
  },

  // ── GESTALT / HUMANISTA ───────────────────────────────────────────────────

  {
    id: "silla-vacia",
    name: "Silla Vacía / Diálogo de Partes",
    slug: "silla-vacia",
    description:
      "Técnica gestáltica en la que el paciente dialoga con una persona ausente (o con una parte de sí mismo) usando sillas para representar las diferentes posiciones. Facilita el procesamiento emocional de relaciones y conflictos internos.",
    instructions: `## Objetivo
Facilitar el contacto emocional con asuntos inconclusos, partes rechazadas de uno mismo o relaciones significativas. Completar situaciones emocionalmente incompletas.

## Indicaciones
- Duelo: diálogo con la persona fallecida / ex pareja
- Conflicto interno: diálogo entre la parte crítica y la parte criticada
- Asuntos no resueltos con figuras significativas (padres, exparejas)
- Baja autoestima: diálogo con el crítico interno

## Setup
- Dos sillas frente a frente (o en ángulo)
- Terapeuta al lado, no entre medio
- Silla A: el paciente; Silla B: la persona/parte con quien dialoga

## Protocolo

1. **Preparación**: Psicoeducación. "Vamos a hacer un experimento. ¿Estarías dispuesto/a a probar algo diferente?"

2. **Evocar la presencia**: "Imagina que [persona/parte] está aquí, en esa silla. ¿Cómo la ves? ¿Qué expresión tiene?"

3. **Iniciar el diálogo**: "¿Qué le quieres decir? Háblale directamente, como si estuviera aquí."

4. **Cambio de sillas**: Cuando el diálogo fluya, invitar a cambiar de silla y responder desde el otro rol. "¿Qué diría él/ella ante eso?"

5. **Seguir el afecto**: El terapeuta sigue la emoción emergente, no el contenido narrativo. "¿Qué estás sintiendo ahora mismo?" "¿Dónde lo sientes en el cuerpo?"

6. **Cierre**: Invitar a volver a la silla propia. Integrar la experiencia. "¿Qué te llevas de este intercambio?"

## Clave
No forzar. Si hay resistencia, explorarla: "¿Qué pasa si le hablas?" El experimento puede hacerse también en imaginación si la silla genera demasiada resistencia.

## Variante: Diálogo de partes (para conflictos internos)
Silla A: parte autocrítica / Silla B: parte herida o necesitada
Objetivo: que la parte crítica pueda escuchar a la parte herida y flexibilizarse.`,
    therapeutic_approach: ["Gestalt", "Humanista"],
    duration_minutes: 40,
    materials: ["Dos sillas"],
  },

  {
    id: "focalizacion",
    name: "Focalización (Focusing, Gendlin)",
    slug: "focalizacion",
    description:
      "Técnica humanista de Eugene Gendlin para conectar con el 'felt sense': la sensación corporal holística de un problema o situación. Permite acceder a información implícita que no llega a través del pensamiento racional.",
    instructions: `## Objetivo
Acceder al conocimiento implícito del cuerpo sobre un problema o emoción. Facilitar el cambio desde dentro.

## Psicoeducación
"El cuerpo sabe cosas que la mente no puede articular todavía. Cuando tienes un problema, hay una sensación corporal que lo acompaña, aunque no sepas describirla con palabras. Eso es el 'felt sense'."

## Los 6 pasos del Focusing

1. **Crear espacio**: "Haz una pausa. Revisa suavemente qué hay dentro. Sin entrar en ello todavía, ¿qué cargas llevas hoy?"

2. **Elegir uno**: De todo lo que apareció, ¿con cuál quieres trabajar hoy? Elegir uno.

3. **Sentir el felt sense**: "Ponle atención en el cuerpo. No pienses en el problema: obsérvalo como si lo sintieras desde dentro. ¿Dónde lo notas? ¿Cómo es esa sensación?"

4. **Encontrar la palabra o imagen**: "¿Qué palabras o imágenes vienen cuando observas esa sensación? ¿Pesado? ¿Apretado? ¿Como un nudo? ¿Como una pared?"

5. **Resonar**: Ir y venir entre la palabra y la sensación: "¿Es 'pesado' lo que mejor describe lo que sientes?" Seguir hasta encontrar el ajuste exacto.

6. **Preguntar y recibir**: "¿Qué necesita esta sensación? ¿Qué intenta decirte?" Esperar desde el cuerpo, no desde la mente racional. No forzar respuesta.

## Clave clínica
El ritmo es lento. El terapeuta acompaña sin interpretar. Si el paciente empieza a analizar, redirigir al cuerpo: "¿Y qué pasa cuando dices eso? ¿Dónde lo sientes?"

Una "apertura" del felt sense (suspiro, lágrimas, sensación de ligereza) indica progreso genuino.`,
    therapeutic_approach: ["Humanista", "Gestalt"],
    duration_minutes: 30,
    materials: [],
  },

  {
    id: "exploracion-emocional",
    name: "Exploración y Validación Emocional",
    slug: "exploracion-emocional",
    description:
      "Proceso de acompañar al paciente en la identificación, nombramiento, comprensión y expresión de sus emociones. Fundamental en el enfoque humanista y como base de cualquier trabajo terapéutico.",
    instructions: `## Objetivo
Aumentar la conciencia emocional, reducir la alexitimia y normalizar la experiencia emocional del paciente.

## Habilidades básicas del terapeuta

**Reflejo emocional**: Nombrar la emoción observada: "Cuando describes eso, noto que tu voz se entristece... ¿hay algo de tristeza ahí?"

**Validación**: "Tiene todo el sentido que te sientas así dado lo que viviste."

**Preguntas de exploración**:
- "¿Qué sentías justo en ese momento?"
- "¿Dónde lo sientes en el cuerpo?"
- "¿Cuándo fue la última vez que sentiste algo similar?"
- "¿Qué tiene de parecido a otras cosas que has sentido?"

## Vocabulario emocional ampliado
Ir más allá de "bien/mal/triste/enfadado". Explorar:
- Emociones básicas: alegría, tristeza, miedo, ira, asco, sorpresa
- Emociones secundarias: vergüenza, culpa, orgullo, envidia, gratitud, amor
- Matices: frustración, decepción, soledad, nostalgia, vulnerabilidad, alivio

## Rueda de emociones de Plutchik
Herramienta visual para ampliar el vocabulario emocional del paciente. Presentarla y explorar juntos.

## Trabajo con emociones difíciles
Para emociones muy intensas o bloqueadas:
- "¿Qué le dirías a esa emoción si pudiera escucharte?"
- "Si esa emoción fuera una persona, ¿cómo sería?"
- "¿Qué necesita esa parte de ti?"`,
    therapeutic_approach: ["Humanista", "Gestalt"],
    duration_minutes: 20,
    materials: ["Rueda de emociones de Plutchik"],
  },

  {
    id: "cierre-inconclusos",
    name: "Cierre de Asuntos Inconclusos",
    slug: "cierre-inconclusos",
    description:
      "Técnica gestáltica para completar situaciones emocionales del pasado que siguen influyendo en el presente: relaciones interrumpidas, palabras no dichas, conflictos no resueltos.",
    instructions: `## Objetivo
Facilitar la resolución de situaciones del pasado que siguen generando malestar en el presente. Completar el ciclo emocional interrumpido.

## Identificación de asuntos inconclusos
- "¿Hay alguien con quien tengas algo pendiente? ¿Algo sin decir?"
- "¿Hay situaciones del pasado que sigues 'revisitando' mentalmente?"
- "¿Hay emociones que se quedaron atascadas en algún momento?"

## Modalidades de trabajo

### Carta no enviada
El paciente escribe una carta a la persona (o a sí mismo en el pasado/futuro) expresando todo lo que no pudo o no se atrevió a decir. No se envía: el valor está en el proceso de escribir.

### Silla vacía (ver técnica específica)
Diálogo directo con la persona ausente o con la situación inconclusa.

### Ritual de cierre
Para el duelo o situaciones que no pueden resolverse de otra manera: crear un ritual simbólico de despedida o cierre (escribir y quemar, crear un espacio de recuerdo, etc.).

### Reformulación narrativa
Ayudar al paciente a reencuadrar la historia de la situación inconclusa: "¿Qué sentido le das ahora a lo que pasó? ¿Qué aprendiste de ello?"

## Indicadores de progreso
- Disminución de la intensidad emocional al recordar la situación
- Capacidad de hablar del asunto con mayor ecuanimidad
- Sensación subjetiva de "cerrar un capítulo"`,
    therapeutic_approach: ["Gestalt", "Humanista"],
    duration_minutes: 40,
    materials: ["Papel y bolígrafo para cartas"],
  },

  {
    id: "rituales-despedida-vinculo-continuo",
    name: "Rituales de Despedida y Vínculo Continuo",
    slug: "rituales-despedida-vinculo-continuo",
    description:
      "Técnica de duelo basada en el modelo del vínculo continuo (Klass, Silverman & Nickman) y la cuarta tarea del duelo de Worden: usar la acción simbólica y el ritual —no solo el diálogo— para construir una relación interna sostenible con la persona fallecida.",
    instructions: `## Objetivo
Facilitar el procesamiento del duelo a través de la acción simbólica y el ritual, y ayudar a construir una relación continuada —no una desconexión total— con la persona fallecida.

## Fundamento
El modelo del vínculo continuo (continuing bonds; Klass, Silverman & Nickman, 1996) cuestionó la idea clásica de que el duelo saludable requiere "soltar" por completo a la persona fallecida, mostrando que mantener una relación interna adaptada con ella (recordarla, hablarle, honrarla) es compatible con un duelo bien resuelto, y a menudo lo facilita. Se integra con la cuarta tarea del duelo de Worden (1991): encontrar una forma de recolocar emocionalmente a la persona fallecida y continuar viviendo.

## Ejemplos de rituales (elegir o co-crear con el paciente, nunca imponer)
- **Carta o diálogo periódico**: escribir a la persona fallecida en fechas significativas, no como tarea única sino como práctica sostenida
- **Objeto de transición**: elegir un objeto que la represente y darle un lugar y un uso concreto
- **Ritual de aniversario**: diseñar con antelación cómo se quiere vivir la fecha del fallecimiento u otras fechas señaladas, en vez de que la fecha "ocurra" sin planificación
- **Legado**: identificar algo de la persona fallecida (un valor, una afición, una forma de tratar a los demás) que el paciente decide continuar u honrar activamente en su propia vida
- **Despedida simbólica**: cuando no hubo posibilidad de despedida real (muerte súbita, sin acceso al cuerpo, distancia), construir un ritual simbólico propio

## Procedimiento en sesión
1. Explorar qué tipo de vínculo con la persona fallecida tendría sentido para el paciente (no todos los rituales funcionan para todas las personas ni todos los marcos de creencias)
2. Co-diseñar el ritual con el paciente, respetando su propio marco cultural y espiritual
3. Decidir si se realiza dentro de la sesión o como tarea entre sesiones
4. Procesar la experiencia después: qué sintió, qué cambió, qué quiere mantener

## Distinción con otras técnicas de la biblioteca
Complementa a la silla vacía (diálogo directo con la persona perdida) y a la carta a uno mismo: mientras esas técnicas trabajan el contenido emocional a través de la palabra, esta trabaja a través de la acción simbólica y ritual, y explícitamente no busca "cerrar" la relación sino transformarla en una forma sostenible de vínculo continuo.`,
    therapeutic_approach: ["Humanista"],
    duration_minutes: 30,
    materials: ["Variable según el ritual elegido"],
  },

  // ── SISTÉMICO ─────────────────────────────────────────────────────────────

  {
    id: "genograma",
    name: "Genograma",
    slug: "genograma",
    description:
      "Mapa gráfico del sistema familiar en al menos tres generaciones. Visualiza relaciones, patrones repetidos, coaliciones, triángulos y transmisión intergeneracional de pautas relacionales.",
    instructions: `## Objetivo
Obtener una visión sistémica de la familia del paciente, identificar patrones relacionales y facilitar la comprensión del problema en contexto.

## Construcción del genograma

### Símbolos básicos
- Cuadrado: hombre
- Círculo: mujer
- Línea horizontal: pareja/matrimonio
- Línea diagonal: separación/divorcio
- Línea vertical: filiación
- X dentro del símbolo: fallecido

### Tipos de relaciones (líneas)
- Línea doble: muy unida/fusionada
- Línea discontinua: distante/desconectada
- Línea zigzag: conflictiva
- Línea con flechas: triangulación

### Información a recoger
- Nombres y edades
- Fechas de nacimiento, matrimonio, separación, fallecimiento
- Ocupaciones
- Enfermedades físicas o mentales relevantes
- Adicciones
- Secretos familiares conocidos

## Preguntas de exploración sistémica
- "¿Quién en la familia se lleva mejor con quién?"
- "¿Con quién te identificas más? ¿A quién te pareces?"
- "¿Hay patrones que se repiten de generación en generación?"
- "¿Hay secretos o temas de los que no se habla?"
- "¿Quién 'llevaba los pantalones' en tu familia de origen?"

## Lectura clínica del genograma
- Patrones de vinculación (sobreprotección, abandono, intrusión)
- Triangulaciones (niño usado como árbitro entre padres)
- Lealtades invisibles (repetir el destino de un familiar)
- Mandatos familiares ("En esta familia los hombres no lloran")`,
    therapeutic_approach: ["Sistémico"],
    duration_minutes: 45,
    materials: ["Papel grande", "Bolígrafo", "Software de genograma (opcional)"],
  },

  {
    id: "preguntas-circulares",
    name: "Preguntas Circulares",
    slug: "preguntas-circulares",
    description:
      "Técnica de terapia sistémica para explorar las relaciones y la circularidad de los problemas. Las preguntas circulares invitan a tomar la perspectiva de otros y a ver el problema en contexto relacional.",
    instructions: `## Objetivo
Ampliar la perspectiva del paciente sobre el problema, visibilizar la circularidad de los patrones relacionales y facilitar la reflexión sobre el impacto en los otros.

## Tipos de preguntas circulares

### Preguntas de diferencia
"¿Quién en la familia se preocupa más por este problema? ¿Y el segundo?"
"¿Quién lo nota primero cuando te sientes mal?"

### Preguntas de perspectiva/hipotéticas
"¿Qué crees que piensan tus padres sobre esto?"
"Si tu pareja estuviera aquí, ¿qué diría que hace que los conflictos empeoren?"

### Preguntas de futuro (preguntas milagro/hipotéticas)
"Si el problema se resolviera mágicamente esta noche, ¿qué notarías diferente mañana por la mañana?"
"¿Qué harías diferente si no tuvieras este problema?"

### Preguntas de clasificación
"Del 0 al 10, ¿cuánto crees que tu madre se preocupa por esto?"
"¿Quién se adaptó mejor al cambio? ¿Y peor?"

### Preguntas de relación
"¿Cómo afecta tu ansiedad a tu relación de pareja?"
"Cuando tú te retiras, ¿qué hace tu pareja? Y cuando ella hace eso, ¿tú qué haces?"

## Clave
Las preguntas circulares no buscan información, buscan generar nueva perspectiva. El cambio ocurre en el proceso de responder.`,
    therapeutic_approach: ["Sistémico"],
    duration_minutes: 20,
    materials: [],
  },

  {
    id: "piramide-relaciones",
    name: "Pirámide de las Relaciones",
    slug: "piramide-relaciones",
    description:
      "Herramienta de clarificación de expectativas relacionales que distingue tres niveles: los no negociables (base), lo importante pero trabajable (cuerpo) y lo prescindible o hiperexigido (cúspide). Ayuda a diferenciar dónde poner un límite firme y dónde hay margen para construir.",
    instructions: `## Objetivo
Ayudar al paciente (individualmente o en pareja) a diferenciar qué necesita realmente de una relación, qué le gustaría pero puede negociarse o trabajarse, y qué exigencias son en realidad prescindibles — para reducir tanto la sobreexigencia como la tolerancia a lo intolerable.

## La pirámide: tres niveles
Dibujar una pirámide con el paciente y completarla de abajo a arriba.

### Base (la más ancha): los no negociables
Lo mínimo imprescindible para que la relación sea viable. Si falta, no hay relación posible, independientemente de lo demás.
Ejemplos: respeto, honestidad básica, ausencia de maltrato, alineación en valores fundamentales (p. ej. querer o no tener hijos), fidelidad al acuerdo pactado.
Pregunta guía: *"Si esto no estuviera, ¿podrías seguir en esta relación pase lo que pase con el resto?"*

### Cuerpo de la pirámide: lo importante pero trabajable
Cosas que a la persona le gustaría que estuvieran en la relación, que importan de verdad, pero que no son motivo de ruptura por sí solas — se pueden hablar, negociar y construir con el tiempo dentro de la relación.
Ejemplos: mejorar la comunicación, más tiempo de calidad, formas de expresar el afecto, gestión compartida de las tareas.
Pregunta guía: *"¿Esto es algo que podríais trabajar juntos si ambos quisierais?"*

### Cúspide: lo prescindible / la hiperexigencia
Aspectos que a veces se buscan o se exigen con mucha rigidez, pero que en realidad no son esenciales para que la relación funcione — a menudo ideales, comparaciones o estándares importados de fuera (redes sociales, familia, expectativas culturales).
Ejemplos: que la pareja sea "perfecta" en un aspecto muy concreto, que cumpla con un ideal estético o de estatus, expectativas rígidas heredadas ("tiene que ganar más que yo", "tiene que ser exactamente como lo imaginaba").
Pregunta guía: *"¿Qué pasaría si esto no se cumpliera? ¿Realmente pondría en riesgo la relación, o es una exigencia que me he impuesto?"*

## Cómo usarla en sesión
1. Dibujar la pirámide vacía y explicar los tres niveles con ejemplos genéricos
2. Pedir al paciente que escriba post-its (o líneas) con todo lo que valora o espera de una relación, sin filtrar
3. Clasificar cada post-it en el nivel correspondiente, discutiendo juntos los casos dudosos ("¿esto es un no negociable o es algo que podrías trabajar?")
4. Revisar la pirámide resultante: ¿está equilibrada, o la base está vacía y la cúspide sobrecargada (indicador de tolerar demasiado), o al revés (indicador de hiperexigencia)?

## Aplicación clínica
- En pareja: diferenciar conflictos de fondo (base) de conflictos de forma (cuerpo), y evitar escaladas por exigencias de cúspide
- Individualmente: clarificar qué se está dispuesto/a a negociar antes de iniciar o al evaluar una relación
- Revisar la pirámide periódicamente: los no negociables tienden a ser estables, pero el cuerpo y la cúspide pueden reorganizarse con la reflexión terapéutica`,
    therapeutic_approach: ["Sistémico", "Humanista"],
    duration_minutes: 30,
    materials: ["Post-its o tarjetas", "Plantilla de pirámide en papel"],
  },

  {
    id: "actualizacion-familiar",
    name: "Actualización Familiar (Enactment)",
    slug: "actualizacion-familiar",
    description:
      "Técnica central de la Terapia Familiar Estructural de Minuchin: pedir a la familia que represente en vivo, dentro de la sesión, una interacción problemática, para que el terapeuta pueda observar e intervenir sobre la estructura relacional mientras ocurre, no solo a partir del relato verbal.",
    instructions: `## Objetivo
Observar e intervenir directamente sobre el patrón de interacción familiar disfuncional mientras ocurre en la sala, en lugar de trabajar solo a partir del relato verbal sobre lo que ocurre fuera de sesión.

## Fundamento
Técnica central de la Terapia Familiar Estructural (Minuchin, 1974). Parte de la idea de que hablar sobre el problema es mucho menos potente que verlo —y poder modificarlo— en tiempo real, porque el patrón estructural (límites, jerarquía, alianzas) se manifiesta de la misma forma dentro de la sesión que fuera de ella.

## Procedimiento
1. **Identificar la secuencia**: a partir del relato de la familia, detectar una interacción problemática recurrente y concreta (p. ej. una discusión sobre las normas de un adolescente)
2. **Pedir la actualización**: "En vez de contármelo, ¿podéis hablarlo entre vosotros ahora mismo, como si yo no estuviera?" — el terapeuta se retira ligeramente de la conversación (postura corporal, contacto visual) para facilitar que la familia interactúe entre sí, no con él/ella
3. **Observar la estructura en vivo**: quién habla por quién, quién interrumpe, quién queda excluido, cómo se cierra la secuencia
4. **Intervenir sobre el patrón, no sobre el contenido**: en el momento en que aparece la disfunción estructural, intervenir directamente — p. ej., si un hijo media entre los padres: "Esto es entre los dos como pareja; que vuestro hijo/a no tenga que resolverlo por vosotros" — y pedir que se repita la secuencia con el ajuste propuesto
5. **Repetir con el cambio**: practicar la nueva secuencia varias veces dentro de la misma sesión para que la familia experimente, no solo entienda, la alternativa

## Diferencia con otras técnicas de la biblioteca
A diferencia de las preguntas circulares (que exploran la circularidad de forma verbal y reflexiva) o el genograma (que trabaja el patrón de forma histórica y gráfica), la actualización interviene sobre la estructura relacional en el momento presente, dentro de la propia sesión.

## Precaución clínica
Requiere que el terapeuta sostenga activamente el proceso (no es solo "dejarles hablar") e intervenga con seguridad sobre los límites de la conversación — sin esa intervención activa, el enactment puede simplemente reproducir el conflicto sin generar cambio.`,
    therapeutic_approach: ["Sistémico"],
    duration_minutes: 25,
    materials: [],
  },

  // ── TRANSVERSALES ─────────────────────────────────────────────────────────

  {
    id: "psicoeducacion",
    name: "Psicoeducación",
    slug: "psicoeducacion",
    description:
      "Transmisión de información clara y comprensible sobre el trastorno/problemática: qué es, cómo funciona, por qué persiste y cómo va a abordarse en terapia. Base de cualquier proceso terapéutico.",
    instructions: `## Objetivo
Normalizar la experiencia del paciente, reducir la culpa y el miedo, generar esperanza y alianza terapéutica, y facilitar la comprensión del modelo de trabajo.

## Principios de la psicoeducación
- Adaptada al nivel de comprensión del paciente
- Interactiva, no magistral: "¿Tiene sentido esto para ti?"
- Conectada con la experiencia del paciente: "¿Reconoces esto en tu caso?"
- Desmitificadora: combatir ideas erróneas previas

## Contenidos según la problemática

### Para la ansiedad
- El miedo es una respuesta adaptativa (sistema de alarma)
- La evitación mantiene el miedo
- La ansiedad siempre baja sola si no evitamos (curva de la ansiedad)
- Los síntomas físicos son activación autonómica, no peligro

### Para la depresión
- La depresión no es "flojera" ni "querer estar mal"
- Factores biológicos, psicológicos y sociales
- El ciclo retirada-apatía-depresión
- El papel de la acción en la recuperación del estado de ánimo

### Para el duelo
- El duelo es una respuesta normal y sana, no una patología
- Los modelos de fases del duelo (Worden, Kübler-Ross como marco)
- No hay un duelo "correcto": es personal e impredecible
- Cuándo preocuparse (señales de duelo complicado)

## Materiales de apoyo
- Folletos sencillos para llevar a casa
- Libros de autoayuda con evidencia
- Recursos web de calidad`,
    therapeutic_approach: ["TCC", "ACT", "Humanista", "Sistémico"],
    duration_minutes: 15,
    materials: ["Folletos informativos", "Libros de divulgación"],
  },

  {
    id: "grounding-5-sentidos",
    name: "Grounding (Técnica 5 Sentidos)",
    slug: "grounding-5-sentidos",
    description:
      "Técnica de anclaje al presente para interrumpir estados de disociación, flashbacks, crisis de ansiedad o rumiación intensa. Utiliza los cinco sentidos para conectar con el aquí y ahora.",
    instructions: `## Objetivo
Interrumpir la activación intensa o la disociación, devolviendo al paciente al momento presente.

## Indicaciones
- Crisis de ansiedad aguda
- Flashbacks o disociación leve
- Rumiación intensa o ataques de pánico iniciales
- Angustia abrumadora

## Técnica 5-4-3-2-1

Guiar al paciente con voz calmada:

**5**: "Nombra 5 cosas que puedes VER ahora mismo. Míralas con detalle."

**4**: "Nombra 4 cosas que puedes TOCAR. Tócalas y describe la textura."

**3**: "Nombra 3 cosas que puedes OÍR ahora mismo. Escucha con atención."

**2**: "Nombra 2 cosas que puedes OLER. (Si no hueles nada, recuerda un olor que te guste.)"

**1**: "Nombra 1 cosa que puedas SABOREAR. (O recuerda un sabor que te guste.)"

## Variantes de grounding

**Grounding físico**: Pies en el suelo, apoyar la espalda en la silla, notar el peso del cuerpo.

**Grounding con objeto**: Llevar un objeto con textura específica (piedra, pulsera) para usar en crisis.

**Grounding cognitivo**: Contar hacia atrás desde 100 de 7 en 7, recitar categorías (nombres de animales, países...).

**Grounding con temperatura**: Agua fría en las muñecas, hielo en la mano, agua fría en la cara.

## Instrucción para casa
"Cuando notes que te estás yendo (disociación, ansiedad intensa, rumiación), haz la técnica de los 5 sentidos. No tienes que pensarlo: hazlo automáticamente."`,
    therapeutic_approach: ["TCC", "ACT", "Humanista"],
    duration_minutes: 10,
    materials: ["Tarjeta recordatorio con los pasos"],
  },

  {
    id: "ventana-tolerancia-mapa",
    name: "Ventana de Tolerancia: Mapa Personal",
    slug: "ventana-tolerancia-mapa",
    description:
      "Ejercicio estructurado para identificar, de forma personalizada, las señales tempranas de hiperactivación e hipoactivación del paciente (Siegel, 1999) y qué le ayuda a volver a un estado regulado. Da al paciente una herramienta de autoobservación utilizable fuera de sesión.",
    instructions: `## Objetivo
Ayudar al paciente a identificar sus propias señales tempranas de hiperactivación e hipoactivación, y las estrategias que le ayudan a volver a un estado regulado, para poder usarlas de forma autónoma fuera de sesión.

## Fundamento
El concepto de ventana de tolerancia (Siegel, 1999) describe el rango de activación dentro del cual una persona puede procesar la experiencia de forma integrada, sin quedar desbordada ni desconectada. Cartografiar la ventana de forma personalizada —en lugar de dar una lista genérica de síntomas— aumenta la capacidad del paciente de detectar su propia desregulación a tiempo, antes de que escale.

## Procedimiento
1. Dibujar tres franjas horizontales: hiperactivación (arriba), ventana de tolerancia (en medio), hipoactivación (abajo)
2. Preguntar y anotar, en la franja superior: "¿Cómo notas, en tu cuerpo y tu mente, cuando empiezas a activarte demasiado? ¿Qué es lo primero que notas, antes de estar desbordado/a del todo?" (p. ej., tensión en el pecho, pensamientos acelerados, ganas de irse)
3. Preguntar y anotar, en la franja inferior: "¿Cómo notas cuando te desconectas o te quedas 'en blanco'? ¿Qué es lo primero que notas?" (p. ej., mirada perdida, sensación de niebla, cansancio repentino)
4. En la franja central, anotar cómo es, para esta persona, estar dentro de la ventana: "¿Cómo te sientes cuando estás regulado/a, ni desbordado/a ni desconectado/a?"
5. Junto a cada franja de desregulación, anotar qué le ha ayudado —en el pasado o en sesión— a volver al centro, personalizando técnicas ya conocidas (grounding, respiración, contacto con un recurso)

## Uso continuado
No es un ejercicio de una sola vez: revisar y actualizar el mapa a lo largo de la terapia, a medida que el paciente identifica señales más tempranas y sutiles, y añadir nuevas estrategias de retorno según se van practicando y demostrando útiles.

## Aplicación clínica
Sirve tanto como herramienta de autoobservación para el paciente fuera de sesión, como guía para el propio terapeuta dentro de sesión: conocer el mapa de un paciente permite detectar antes cuándo hay que frenar el contenido y priorizar la regulación.`,
    therapeutic_approach: ["TCC", "Humanista"],
    duration_minutes: 25,
    materials: ["Papel para dibujar las tres franjas"],
  },

  {
    id: "recursos-lugar-seguro",
    name: "Recursos y Lugar Seguro (Resourcing)",
    slug: "recursos-lugar-seguro",
    description:
      "Técnica de estabilización presente en prácticamente todos los enfoques de trauma (fase de preparación del EMDR, Somatic Experiencing, terapias centradas en el apego): construir e 'instalar' deliberadamente una sensación de seguridad y recursos internos, disponible antes de que se necesite.",
    instructions: `## Objetivo
Construir e "instalar" deliberadamente una sensación de seguridad y recursos internos a la que el paciente pueda volver de forma activa, como base de estabilización.

## Fundamento
Técnica de estabilización presente, con variantes, en prácticamente todos los enfoques especializados en trauma (fase de preparación del EMDR; trabajo de recursos en Somatic Experiencing; terapias centradas en el apego). A diferencia del grounding (que ancla al presente ante una activación ya presente), el trabajo de recursos construye de forma proactiva un estado positivo de referencia, disponible antes de que se necesite. Ver [[grounding-5-sentidos]] para la técnica complementaria reactiva.

## Tipos de recursos a explorar
- **Recurso de lugar seguro**: un lugar real o imaginado donde el paciente se sienta —o se sentiría— completamente a salvo
- **Recurso de figura protectora**: una persona real, imaginaria o simbólica (puede incluir mascotas o figuras espirituales si son significativas) que transmite protección o cuidado
- **Recurso de capacidad propia**: un recuerdo de un momento en que el paciente se sintió capaz, fuerte o competente
- **Recurso sensorial**: un objeto, olor, sonido o textura que genera calma de forma directa

## Procedimiento
1. Explorar con el paciente cuál de estos tipos de recurso le resuena más — no todos funcionan igual para todo el mundo, y algunos recursos "clásicos" (como una figura familiar) pueden no ser seguros para pacientes con trauma relacional
2. Desarrollar el recurso elegido con el mayor detalle sensorial posible: "¿Qué ves? ¿Qué oyes? ¿Qué sientes en el cuerpo al imaginar esto?"
3. Asociar el recurso a una palabra o gesto ancla que permita evocarlo rápidamente
4. Practicar evocar el recurso varias veces en sesión, en estado ya regulado, para reforzar la asociación antes de necesitarlo en un momento de activación
5. Prescribir la práctica del recurso en casa, en momentos de calma, para consolidar su disponibilidad

## Precaución clínica
Si el paciente no logra identificar ningún lugar, persona o recuerdo que genere seguridad genuina —frecuente en trauma complejo o del desarrollo severo—, no forzar el ejercicio: puede ser necesario construir un recurso completamente imaginado/simbólico, o esto puede ser en sí mismo un indicador de que corresponde trabajo especializado.

## Diferencia con otras técnicas de la biblioteca
Complementa al [[grounding-5-sentidos]] (el grounding es reactivo ante la activación; el recurso es proactivo, construido con antelación) y al [[ventana-tolerancia-mapa]] (que identifica señales, mientras que el recurso ofrece una herramienta concreta de retorno).`,
    therapeutic_approach: ["TCC", "Humanista"],
    duration_minutes: 30,
    materials: ["Ninguno — puede apoyarse en un objeto o imagen si el paciente lo desea"],
  },

  {
    id: "contenedor-trauma",
    name: "El Contenedor (Container Exercise)",
    slug: "contenedor-trauma",
    description:
      "Técnica de estabilización para 'guardar' simbólicamente material emocional intenso que ha surgido en sesión pero no se va a procesar en ese momento, permitiendo cerrar la sesión o continuar el día sin quedar desbordado/a. No es evitación: se usa después de nombrar el contenido, no en lugar de hacerlo.",
    instructions: `## Objetivo
Ofrecer al paciente una forma segura de "guardar" simbólicamente material emocional intenso que ha surgido pero no se va a procesar en este momento, para poder cerrar la sesión o continuar el día sin quedar desbordado/a.

## Fundamento
Técnica de estabilización estándar en el trabajo con trauma (presente como ejercicio de preparación en EMDR, pero de uso general y sin necesidad de certificación específica cuando se emplea solo con esta función de contención, no de reprocesamiento). Se apoya en el principio de que no todo el contenido que aparece en sesión tiene que resolverse en esa misma sesión — a veces la intervención más segura es ayudar a la persona a posponerlo de forma contenida, no a evitarlo ni a profundizar en él sin tiempo suficiente.

## Cuándo usarlo
- Al final de una sesión en la que ha surgido contenido intenso y no queda tiempo para trabajarlo con seguridad
- Cuando el paciente necesita continuar su día (volver al trabajo, conducir, cuidar de otros) tras tocar un tema activador
- Como recurso disponible para usar de forma autónoma entre sesiones ante un recuerdo o pensamiento intrusivo

## Procedimiento
1. Preguntar al paciente si le gustaría imaginar un contenedor — puede ser una caja, una caja fuerte, un baúl, un cofre, cualquier imagen que le resulte creíble como "capaz de contener algo con seguridad"
2. Pedir que lo describa con detalle: tamaño, material, cómo se cierra, si tiene cerradura o combinación
3. Invitar a "colocar" dentro del contenedor, de forma simbólica, el pensamiento, imagen o emoción que ha surgido: "Imagina que puedes poner eso dentro, ahora mismo, sabiendo que no desaparece, solo queda guardado con seguridad hasta que decidamos, juntos, volver a abrirlo"
4. Cerrar el contenedor con el gesto o mecanismo elegido (llave, candado, combinación) y notar la sensación corporal al hacerlo
5. Comprobar el estado de activación del paciente antes de terminar la sesión — si el contenedor no ha sido suficiente, recurrir a grounding u otras herramientas de regulación

## Precisión importante
El contenedor no es evitación: se usa después de haber reconocido y nombrado el contenido, no en lugar de hacerlo. Es una forma de dosificar cuándo y cómo se trabaja ese contenido, no de negarlo.

## Diferencia con otras técnicas de la biblioteca
A diferencia de [[recursos-lugar-seguro]] (que construye un estado positivo de referencia), el contenedor tiene una función específica de contención de material perturbador ya activado — son complementarios y pueden usarse en la misma sesión.`,
    therapeutic_approach: ["TCC", "Humanista"],
    duration_minutes: 10,
    materials: [],
  },

  {
    id: "abrazo-mariposa",
    name: "Abrazo de Mariposa (Butterfly Hug)",
    slug: "abrazo-mariposa",
    description:
      "Autoestimulación bilateral suave (Artigas et al., 2000) para autocalma y regulación en el momento. Distinta del uso de la estimulación bilateral en EMDR: aquí se emplea únicamente como herramienta de autocalma, sin dirigir la atención a un recuerdo diana para reprocesarlo.",
    instructions: `## Objetivo
Proporcionar al paciente una herramienta sencilla y autoadministrada de autocalma y regulación, mediante estimulación bilateral suave.

## Fundamento
Desarrollada por Lucina Artigas para el trabajo grupal con supervivientes del huracán Paulina en México (Artigas, Jarero, Mauer, López Cano & Alcalá, 2000), como recurso de autocalma en contextos de crisis. Aunque la estimulación bilateral es un componente central del EMDR, el abrazo de mariposa **usado con esta única función de autocalma —sin dirigir la atención hacia un recuerdo diana concreto para reprocesarlo— no constituye una intervención de reprocesamiento** y puede enseñarse sin formación en EMDR. En este uso es una herramienta más de autorregulación, del mismo tipo que el grounding o la respiración.

## Procedimiento
1. Cruzar los brazos sobre el pecho, cada mano apoyada en el hombro contrario o en la parte superior del brazo contrario, formando una "X"
2. Alternar suavemente golpecitos con cada mano, izquierda-derecha-izquierda-derecha, a un ritmo lento y constante (aproximadamente 1 toque por segundo)
3. Mientras se hace, respirar de forma pausada y, si ayuda, cerrar los ojos o fijar la mirada en un punto
4. Continuar durante 1-2 minutos, o hasta notar una disminución del malestar
5. Comprobar el nivel de activación antes/después (0-100) para verificar el efecto

## Uso clínico
- Como herramienta de autocalma en el momento (crisis de ansiedad, activación aguda, antes de una situación anticipadamente difícil)
- Como cierre regulador al final de una sesión activadora, junto con o en lugar del contenedor (ver [[contenedor-trauma]])
- Enseñar explícitamente al paciente que puede usarlo de forma autónoma, en cualquier lugar, cruzando los brazos de forma discreta si lo necesita

## Límite explícito de esta técnica
No usar dirigiendo la atención de forma sostenida hacia un recuerdo traumático específico mientras se aplica la estimulación — eso sería adentrarse en territorio de reprocesamiento, que corresponde a un profesional certificado en EMDR (ver panorama de enfoques especializados en [[trauma-estabilizacion]]).`,
    therapeutic_approach: ["TCC", "Humanista"],
    duration_minutes: 5,
    materials: [],
  },

  {
    id: "mapa-disparadores",
    name: "Mapa de Disparadores (Trigger Mapping)",
    slug: "mapa-disparadores",
    description:
      "Ejercicio estructurado para identificar de forma anticipada los estímulos externos e internos que activan de forma predecible la respuesta traumática, permitiendo planificar la respuesta en lugar de reaccionar solo cuando la activación ya está ocurriendo.",
    instructions: `## Objetivo
Identificar de forma anticipada y estructurada los estímulos —externos e internos— que activan de forma predecible la respuesta traumática del paciente, para poder planificar con antelación en lugar de reaccionar solo cuando la activación ya está ocurriendo.

## Fundamento
Complementa al mapa de ventana de tolerancia (ver [[ventana-tolerancia-mapa]]): mientras ese ejercicio identifica las señales internas de que la persona se está desregulando, el mapa de disparadores identifica las causas externas e internas que suelen precederlas. Conocer los propios disparadores no significa evitarlos sistemáticamente —la evitación generalizada mantiene el problema—, sino poder anticiparlos, prepararse y decidir con más control cómo afrontarlos.

## Tipos de disparadores a explorar
- **Sensoriales**: olores, sonidos, imágenes, texturas, sabores asociados al suceso
- **Situacionales**: lugares, fechas (aniversarios), tipos de situaciones (multitudes, oscuridad, cercanía física)
- **Relacionales**: ciertos tonos de voz, gestos, dinámicas de poder que recuerdan a la relación en la que ocurrió el trauma
- **Internos**: sensaciones corporales concretas (aceleración del pulso, cierto tipo de dolor), o incluso ciertas emociones que por sí mismas disparan una escalada (p. ej. sentir vergüenza puede ser, en sí mismo, un disparador)

## Procedimiento
1. Repasar con el paciente episodios recientes de activación intensa y, para cada uno, reconstruir qué ocurrió justo antes
2. Clasificar los disparadores identificados por tipo (ver categorías arriba)
3. Para cada disparador, valorar junto al paciente: ¿es evitable de forma razonable, o es parte de la vida cotidiana y hay que aprender a afrontarlo regulado/a?
4. Para los disparadores inevitables, preparar un plan breve: qué hacer en el momento (recurrir a grounding, al abrazo de mariposa, al contenedor) y, si es posible, anticipar el disparador con antelación (p. ej. saber que un aniversario se acerca y planificar apoyo ese día)

## Precaución clínica
El objetivo no es construir una lista para evitar sistemáticamente todos los disparadores —eso reduce la calidad de vida y refuerza la evitación característica del trauma—, sino aumentar la capacidad de anticipación y respuesta regulada ante lo inevitable.

## Aplicación clínica
Especialmente útil antes de eventos anticipadamente difíciles (aniversarios, juicios, encuentros con la persona implicada si son inevitables) y como herramienta continuada de autoconocimiento a lo largo del proceso.`,
    therapeutic_approach: ["TCC"],
    duration_minutes: 25,
    materials: ["Plantilla de mapa de disparadores"],
  },

  {
    id: "carta-a-si-mismo",
    name: "Carta a Uno Mismo",
    slug: "carta-a-si-mismo",
    description:
      "Ejercicio de escritura terapéutica con múltiples variantes: carta del yo compasivo al yo crítico, carta al yo del pasado, carta del yo futuro al yo presente. Facilita la autocompasión, el cierre y la perspectiva.",
    instructions: `## Objetivo
Facilitar el procesamiento emocional, desarrollar la autocompasión y crear perspectiva sobre la experiencia vivida.

## Variantes

### Carta del yo compasivo al yo criticado
"Escribe una carta a la parte de ti que está sufriendo, desde la parte más sabia y compasiva de ti mismo. Como lo haría un buen amigo que te conoce bien y te quiere mucho."

Útil para: baja autoestima, autocrítica excesiva, vergüenza.

### Carta al yo del pasado
"Escribe una carta a ti mismo en el momento más difícil del pasado. ¿Qué le dirías? ¿Qué le aconsejarías?"

Útil para: trauma, duelo, situaciones de las que hay culpa o vergüenza.

### Carta del yo futuro al yo presente
"Imagina que han pasado 5-10 años y has logrado vivir en coherencia con tus valores. Escríbete una carta desde ese yo futuro."

Útil para: depresión, falta de motivación, dificultad para imaginar el cambio.

### Carta a alguien (no enviada)
"Escríbele a [persona] todo lo que nunca le has dicho o que no puedes decirle directamente."

Útil para: duelo, asuntos inconclusos, relaciones difíciles.

## Proceso en sesión
1. Presentar el ejercicio y obtener consentimiento
2. Escribir en sesión (silencio, 10-15 minutos) o en casa
3. Si se escribe en casa: leer en la siguiente sesión y explorar la experiencia
4. ¿Qué fue difícil de escribir? ¿Qué sorprendió?`,
    therapeutic_approach: ["TCC", "ACT", "Humanista", "Gestalt"],
    duration_minutes: 20,
    materials: ["Papel y bolígrafo"],
  },

  {
    id: "linea-de-vida",
    name: "Línea de Vida",
    slug: "linea-de-vida",
    description:
      "Herramienta narrativa para trazar los eventos y momentos más significativos de la historia del paciente, identificar patrones, recursos y transformaciones a lo largo del tiempo.",
    instructions: `## Objetivo
Obtener una visión integral de la historia del paciente, identificar eventos clave, recursos personales y patrones repetidos.

## Construcción de la línea de vida

### Materiales
- Una hoja larga (A3 o unir varias A4) en posición horizontal
- Bolígrafo o rotuladores de colores

### Instrucciones al paciente
"Dibuja una línea horizontal que representa tu vida, desde el nacimiento hasta hoy. A lo largo de esa línea, marca los momentos más importantes: alegrías, logros, pérdidas, cambios, decisiones, encuentros. Puedes usar diferentes colores: un color para eventos positivos, otro para negativos, otro para transformaciones."

### Variante con alturas
La línea puede ser una montaña que sube y baja según cómo se sentía el paciente (arriba = bien, abajo = mal).

## Exploración posterior
Una vez construida:
- "¿Qué te llama la atención de tu propia línea de vida?"
- "¿Hay algún período que destacas especialmente?"
- "¿Qué recursos personales usaste para superar los momentos difíciles?"
- "¿Ves algún patrón que se repita?"
- "¿Qué fue lo más importante que aprendiste de tu historia?"
- "¿Hay algún momento que te hubiera gustado que fuera diferente?"

## Usos clínicos
- Evaluación inicial comprehensiva
- Duelo: situar la pérdida en el contexto de la vida
- Autoestima: identificar logros y recursos olvidados
- Identidad: narrativa de quién soy más allá del problema`,
    therapeutic_approach: ["Humanista", "TCC"],
    duration_minutes: 45,
    materials: ["Papel A3", "Rotuladores de colores"],
  },

  {
    id: "autocompasion",
    name: "Autocompasión (Kristin Neff)",
    slug: "autocompasion",
    description:
      "Práctica de desarrollar una actitud compasiva hacia uno mismo, especialmente en momentos de sufrimiento o fracaso. La autocompasión tiene tres componentes: mindfulness, humanidad compartida y amabilidad hacia uno mismo.",
    instructions: `## Objetivo
Reducir la autocrítica excesiva y desarrollar una relación más amable y equilibrada con uno mismo.

## Los tres componentes (Kristin Neff)
1. **Mindfulness**: reconocer el sufrimiento sin exagerar ni minimizar
2. **Humanidad compartida**: recordar que el sufrimiento y los errores son parte de la experiencia humana ("no estoy solo/a en esto")
3. **Amabilidad hacia uno mismo**: tratarse con la misma calidez que a un buen amigo

## Ejercicio: Pausa de autocompasión
Para momentos de crisis o autocrítica:
1. "Esto está siendo un momento difícil" (reconocimiento, mindfulness)
2. "El sufrimiento es parte de la vida humana. No estoy solo/a en esto" (humanidad compartida)
3. Poner la mano en el corazón: "¿Qué necesito escuchar ahora mismo? ¿Qué le diría a un amigo en mi situación?" (amabilidad)

## Ejercicio: Carta compasiva
(ver técnica "Carta a uno mismo")

## Ejercicio: "El crítico interno, el criticado y el observador compasivo"
Identificar la voz autocrítica. Escuchar lo que dice. Luego traer una tercera perspectiva: "¿Qué diría alguien que te quiera y te vea con claridad?"

## Distinción clave
Autocompasión ≠ autoindulgencia / excusa. La autocompasión permite ver los errores con claridad SIN el efecto paralizante de la autocrítica.

## Recursos
- Libro: "Sé amable contigo mismo" (Kristin Neff)
- www.self-compassion.org (ejercicios guiados gratuitos)`,
    therapeutic_approach: ["ACT", "Humanista"],
    duration_minutes: 20,
    materials: ["Libro de Neff (opcional)"],
  },

  {
    id: "entrevista-motivacional",
    name: "Entrevista Motivacional",
    slug: "entrevista-motivacional",
    description:
      "Estilo conversacional colaborativo para fortalecer la motivación intrínseca hacia el cambio. Especialmente útil en fases de ambivalencia, resistencia o cuando el paciente no está seguro de querer cambiar.",
    instructions: `## Objetivo
Explorar y resolver la ambivalencia del paciente hacia el cambio, fortaleciendo su motivación intrínseca.

## Espíritu de la EM (PACE)
- **Partnership (asociación)**: colaboración, no autoridad
- **Acceptance (aceptación)**: autonomía, empatía, valor incondicional
- **Compassion**: interés genuino por el bienestar
- **Evocation (evocación)**: sacar los recursos del paciente, no enseñar

## Las 4 habilidades básicas (OARS)
- **O**pen questions (preguntas abiertas): "¿Qué te preocupa de tu situación actual?"
- **A**ffirmations (afirmaciones): reconocer fortalezas genuinas
- **R**eflections (reflexiones): reflejos simples y complejos, amplificados, de doble cara
- **S**ummaries (resúmenes): recoger el discurso de cambio

## Manejar la ambivalencia
"Por un lado... y por otro lado..." Explorar ambos lados sin tomar partido.

## Escuchar el discurso de cambio (change talk)
Prestar atención a frases que indican apertura al cambio:
- Deseo: "Me gustaría..."
- Capacidad: "Podría..."
- Razones: "Sería mejor porque..."
- Necesidad: "Necesito..."
- Compromiso: "Voy a..."

Reforzar y amplificar el discurso de cambio.

## Preguntas útiles
- "¿Qué te importa de esto?"
- "¿Cuáles serían las ventajas de cambiar?"
- "¿Qué te haría sentir más preparado/a?"
- "¿Qué es lo que más te preocupa de quedarte como estás?"`,
    therapeutic_approach: ["Humanista", "TCC"],
    duration_minutes: 30,
    materials: [],
  },

  {
    id: "distribucion-tiempo-areas",
    name: "Distribución del Tiempo y la Energía Mental por Áreas de Vida",
    slug: "distribucion-tiempo-areas",
    description:
      "Ejercicio que hace visible cuánto tiempo real y cuánta energía mental (preocupación, rumiación, atención) dedica el paciente a cada área de su vida, contrastándolo con la distribución que desearía tener. Paso previo a la acción comprometida o a la activación conductual.",
    instructions: `## Objetivo
Hacer visible cuánto tiempo real y cuánta energía mental dedica el paciente a cada área de su vida, y contrastarlo con la distribución que desearía tener — como paso previo a la acción comprometida.

## Diferencia entre tiempo real y tiempo mental
Muchas veces una persona dedica poco tiempo *real* a un área (p. ej. su pareja) pero mucha energía *mental* preocupándose por otra (p. ej. el trabajo), incluso estando físicamente en la primera. Es importante medir ambas por separado, porque no siempre coinciden.

## Ejercicio en sesión
1. Listar las áreas relevantes de la vida del paciente: trabajo/estudios, pareja, familia, amistades, ocio, salud/cuerpo, autocuidado, economía, y otras que surjan
2. Para cada área, estimar (de forma aproximada):
   - **% de tiempo real** dedicado en una semana típica
   - **% de energía mental/atención** que le ocupa, aunque no esté "en" esa actividad
3. Representar ambos repartos, por ejemplo como dos gráficos circulares (uno de tiempo, otro de energía mental), para poder compararlos visualmente
4. Preguntar: "Si pudieras repartir tu tiempo y tu energía como realmente quisieras, ¿cómo se vería ese reparto ideal?" — construir un tercer gráfico con la distribución deseada

## Preguntas de análisis
- ¿Dónde hay más discrepancia entre el reparto actual y el deseado?
- ¿Hay áreas que ocupan mucha energía mental pero poco tiempo real (indicador de preocupación o rumiación desconectada de la acción)?
- ¿Hay áreas a las que dedica mucho tiempo real pero sin energía o presencia mental (piloto automático, desconexión)?
- ¿Qué necesitaría cambiar —no necesariamente el tiempo total, sino la calidad de la presencia— para acercar el reparto actual al deseado?

## Aplicación clínica
- Punto de partida útil para activación conductual, clarificación de valores o trabajo de pareja
- En ansiedad/TAG: identificar si la preocupación está "secuestrando" energía mental de áreas que sí importan
- En depresión: identificar áreas completamente abandonadas tanto en tiempo como en energía
- Revisar periódicamente para observar si el reparto se acerca al deseado a lo largo de la terapia`,
    therapeutic_approach: ["TCC", "Humanista"],
    duration_minutes: 25,
    materials: ["Plantilla de gráficos circulares (tiempo real / energía mental / deseado)"],
  },

  {
    id: "metaforas-terapeuticas",
    name: "Uso de Metáforas Terapéuticas",
    slug: "metaforas-terapeuticas",
    description:
      "Uso de metáforas, analogías e imágenes como puente entre lo racional y lo experiencial, para facilitar la comprensión, tomar distancia y favorecer la reflexión sobre procesos difíciles de explicar de forma directa. Técnica transversal a todos los enfoques.",
    instructions: `## Objetivo
Utilizar metáforas, analogías e imágenes como puente entre lo abstracto/racional y lo experiencial/emocional, facilitando la comprensión, la toma de distancia y la reflexión sobre procesos difíciles de explicar de forma directa.

## Por qué funcionan las metáforas en terapia
El lenguaje literal y las explicaciones racionales activan sobre todo el procesamiento analítico, mientras que las metáforas conectan con la experiencia emocional y corporal, facilitan el recuerdo, reducen la reactividad defensiva (se habla "de la metáfora", no directamente del paciente) y permiten introducir ideas complejas de forma accesible. Es una herramienta transversal, con uso extenso en ACT, terapia narrativa, Gestalt, terapia sistémica y TCC.

## Cómo construir o elegir una buena metáfora
- Que conecte con la experiencia o el lenguaje propio del paciente (aficiones, profesión, referencias culturales) — las metáforas que surgen del propio paciente son las más potentes
- Que sea concreta y visualizable, no abstracta
- Introducirla con una pregunta, no como una lección: "¿Puedo compartir una imagen que a veces ayuda a ver esto de otra forma?"
- Dejar espacio para que el paciente la desarrolle o la corrija ("¿encaja esto con lo que sientes, o lo dirías de otra manera?") — la metáfora co-construida es más efectiva que la impuesta
- Revisitarla en sesiones posteriores como atajo compartido ("¿cómo está el pasajero del autobús esta semana?")

## Banco de metáforas frecuentes por proceso terapéutico
- **Evitación y su coste**: arenas movedizas — cuanto más luchas, más te hundes
- **Aceptación de emociones difíciles**: pasajeros del autobús; olas que suben y bajan
- **Fusión con pensamientos/identidad**: nubes y el cielo; el mapa no es el territorio
- **Ansiedad anticipatoria**: la alarma de incendios demasiado sensible que salta con el humo del tostador
- **Progreso no lineal**: la espiral que sube — se pasa por lugares parecidos, pero un poco más arriba cada vez
- **Duelo**: la pelota en la caja — el dolor es grande al principio y la caja pequeña; con el tiempo la caja crece, no porque el dolor desaparezca, sino porque hay más vida alrededor
- **Límites en pareja/familia**: el jardín — cada uno cuida el suyo, y se puede compartir sin invadir
- **Cambio terapéutico**: aprender a navegar en vez de esperar a que pare la tormenta

## Cómo usarla en sesión
1. Detectar el momento: cuando una explicación racional "no llega", o el paciente ya la conoce mentalmente pero no la siente
2. Introducir la metáfora de forma breve y pidiendo permiso
3. Explorarla junto al paciente: "¿Qué te resuena de esto? ¿Qué le añadirías o cambiarías?"
4. Dejar que el paciente la haga suya — incluso que le ponga nombre o la dibuje
5. Reutilizarla como lenguaje compartido en sesiones futuras y en las tareas para casa

## Aplicación clínica
Técnica transversal: no está ligada a un trastorno concreto. Tenerla presente en cualquier fase y con cualquier enfoque como recurso para facilitar comprensión y reflexión, especialmente cuando el trabajo puramente verbal-racional se estanca.`,
    therapeutic_approach: ["ACT", "Humanista", "Gestalt", "Sistémico"],
    duration_minutes: 15,
    materials: [],
  },

  // ── TERAPIA INTERPERSONAL (IPT) ──────────────────────────────────────────

  {
    id: "terapia-interpersonal-focos",
    name: "Terapia Interpersonal (IPT): Focos de Trabajo",
    slug: "terapia-interpersonal-focos",
    description:
      "Modelo de Klerman y Weissman para la depresión, con el mismo nivel de evidencia empírica que la TCC en múltiples ensayos controlados. Trabaja la depresión a través de uno de cuatro focos interpersonales: duelo, disputa de rol, transición de rol o déficits interpersonales, en vez de cuestionar directamente el pensamiento depresivo.",
    instructions: `## Objetivo
Abordar la depresión a través de su conexión con el contexto interpersonal actual, trabajando en profundidad uno (o dos como máximo) de los cuatro focos característicos del modelo, en lugar de dispersar el trabajo en múltiples frentes.

## Fundamento
La Terapia Interpersonal (Klerman, Weissman, Rounsaville & Chevron, 1984) parte de que, con independencia de su origen, la depresión ocurre siempre en un contexto interpersonal, y que trabajar ese contexto alivia el episodio depresivo. Cuenta con el mismo nivel de evidencia empírica que la TCC para la depresión en múltiples ensayos controlados y metaanálisis (Cuijpers et al., 2011), y ofrece una vía de trabajo genuinamente distinta a la cognitivo-conductual.

## Los cuatro focos (elegir uno como eje central del tratamiento)

### 1. Duelo complicado
Cuando el episodio depresivo se relaciona con la muerte de una persona significativa y el proceso de duelo está bloqueado o distorsionado. Trabajo: facilitar el proceso de duelo, revisar la relación con la persona fallecida, ayudar a reconstruir intereses y relaciones. Ver también la técnica de [[rituales-despedida-vinculo-continuo]].

### 2. Disputa de rol
Conflicto no resuelto con una persona significativa (pareja, familiar, jefe) en el que ambas partes tienen expectativas incompatibles sobre la relación. Trabajo: clarificar la naturaleza de la disputa, las expectativas de cada parte, las opciones disponibles (renegociar, aceptar la diferencia, o terminar la relación) y practicar las habilidades de comunicación necesarias.

### 3. Transición de rol
Cambio vital significativo (nuevo trabajo, jubilación, parentalidad, divorcio, diagnóstico médico) que requiere abandonar un rol familiar y asumir uno nuevo. Trabajo: procesar el duelo por el rol perdido —incluso si el cambio fue positivo o elegido—, identificar los aspectos positivos y negativos del rol nuevo, y desarrollar las habilidades necesarias para desempeñarlo.

### 4. Déficits interpersonales
Cuando no hay un evento desencadenante claro, sino un patrón sostenido de aislamiento social o relaciones insatisfactorias. Trabajo: revisar patrones relacionales pasados y presentes (a menudo usando la propia relación terapéutica como espejo), identificar déficits de habilidades sociales concretos, y practicar nuevas formas de relacionarse.

## Estructura general
Terapia habitualmente breve (12-16 sesiones): una fase inicial de "inventario interpersonal" (revisar las relaciones significativas actuales y pasadas para identificar el foco más relevante), una fase central centrada exclusivamente en el foco elegido, y una fase final de consolidación y despedida —que en sí misma puede trabajarse como una transición de rol.

## Diferencia con el enfoque cognitivo
La IPT no cuestiona directamente los pensamientos depresivos: asume que, al mejorar la situación interpersonal, el estado de ánimo mejora como consecuencia. Puede combinarse con técnicas cognitivas, pero mantiene su propia lógica de intervención centrada en la relación, no en el pensamiento.`,
    therapeutic_approach: ["IPT"],
    duration_minutes: 45,
    materials: ["Inventario interpersonal (línea de relaciones significativas)"],
  },
]

export const disorderTechniques: Record<string, Array<{ techniqueId: string; phase: string; notes?: string }>> = {
  tag: [
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Modelo de la ansiedad, ciclo preocupación-evitación" },
    { techniqueId: "respiracion-diafragmatica", phase: "inicio", notes: "Primera herramienta de regulación" },
    { techniqueId: "relajacion-muscular-progresiva", phase: "inicio" },
    { techniqueId: "resolucion-problemas", phase: "nucleo", notes: "Distinguir preocupaciones solucionables de hipotéticas" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Cuestionar catastrofismo y sobreestimación de probabilidad" },
    { techniqueId: "defusion-cognitiva", phase: "nucleo", notes: "Alternativa ACT a la reestructuración" },
    { techniqueId: "definicion-por-partes", phase: "nucleo", notes: "Cuestionar la identidad fusionada con 'soy una persona ansiosa'" },
    { techniqueId: "metaforas-terapeuticas", phase: "inicio", notes: "La alarma de incendios demasiado sensible" },
    { techniqueId: "aceptacion-apertura", phase: "nucleo", notes: "Aceptación de la incertidumbre (core del TAG)" },
    { techniqueId: "mindfulness-formal", phase: "nucleo" },
    { techniqueId: "distribucion-tiempo-areas", phase: "consolidacion", notes: "Ver si la preocupación 'secuestra' energía mental de áreas importantes" },
    { techniqueId: "clarificacion-valores", phase: "consolidacion" },
  ],
  panico: [
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Modelo del pánico: ciclo hiperventilación-síntomas-miedo" },
    { techniqueId: "respiracion-diafragmatica", phase: "inicio", notes: "Manejo agudo de la crisis" },
    { techniqueId: "grounding-5-sentidos", phase: "inicio", notes: "Para anclar en crisis disociativas" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Catastrofización de síntomas físicos" },
    { techniqueId: "exposicion-interoceptiva", phase: "nucleo", notes: "Técnica central del Panic Control Treatment de Barlow" },
    { techniqueId: "defusion-cognitiva", phase: "nucleo" },
    { techniqueId: "aceptacion-apertura", phase: "nucleo" },
  ],
  agorafobia: [
    { techniqueId: "psicoeducacion", phase: "evaluacion" },
    { techniqueId: "respiracion-diafragmatica", phase: "inicio" },
    { techniqueId: "exposicion-gradual", phase: "nucleo", notes: "Jerarquía de situaciones evitadas. Exposición en vivo esencial." },
    { techniqueId: "exposicion-interoceptiva", phase: "nucleo", notes: "Cuando hay componente de pánico asociado" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Predicciones catastrofistas sobre lo que pasaría" },
    { techniqueId: "grounding-5-sentidos", phase: "nucleo", notes: "Para usar durante las exposiciones" },
    { techniqueId: "clarificacion-valores", phase: "consolidacion", notes: "Qué actividades ha dejado de hacer por la agorafobia" },
  ],
  "fobia-social": [
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Modelo cognitivo de Clark y Wells" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Lectura del pensamiento, predicciones de humillación" },
    { techniqueId: "exposicion-gradual", phase: "nucleo", notes: "Jerarquía de situaciones sociales temidas" },
    { techniqueId: "defusion-cognitiva", phase: "nucleo" },
    { techniqueId: "definicion-por-partes", phase: "nucleo", notes: "Cuestionar la identidad global 'soy una persona tímida'" },
    { techniqueId: "entrevista-motivacional", phase: "inicio", notes: "Explorar ambivalencia: quiero relacionarme pero tengo miedo" },
    { techniqueId: "clarificacion-valores", phase: "nucleo", notes: "Conexión social como valor" },
  ],
  "fobia-especifica": [
    { techniqueId: "psicoeducacion", phase: "evaluacion" },
    { techniqueId: "relajacion-muscular-progresiva", phase: "inicio", notes: "Preparar para la exposición" },
    { techniqueId: "respiracion-diafragmatica", phase: "inicio" },
    { techniqueId: "exposicion-gradual", phase: "nucleo", notes: "Técnica principal y más eficaz para fobias específicas" },
  ],
  "ansiedad-separacion": [
    { techniqueId: "psicoeducacion", phase: "evaluacion" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo" },
    { techniqueId: "exposicion-gradual", phase: "nucleo", notes: "Separaciones gradualmente más largas y autónomas" },
    { techniqueId: "clarificacion-valores", phase: "nucleo", notes: "Autonomía e independencia como valores" },
    { techniqueId: "preguntas-circulares", phase: "nucleo", notes: "Explorar dinámica relacional que mantiene la dependencia" },
  ],
  tdm: [
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Modelo biopsicosocial, ciclo retirada-apatía" },
    { techniqueId: "activacion-conductual", phase: "inicio", notes: "Primera intervención en depresión" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Triada cognitiva: yo-mundo-futuro negativos" },
    { techniqueId: "flecha-descendente", phase: "nucleo", notes: "Llegar a la creencia nuclear detrás de la tríada cognitiva" },
    { techniqueId: "terapia-interpersonal-focos", phase: "nucleo", notes: "Alternativa o complemento a la TCC, mismo nivel de evidencia; elegir un foco (duelo, disputa/transición de rol, déficits interpersonales)" },
    { techniqueId: "resolucion-problemas", phase: "nucleo" },
    { techniqueId: "aceptacion-apertura", phase: "nucleo" },
    { techniqueId: "mindfulness-formal", phase: "nucleo" },
    { techniqueId: "definicion-por-partes", phase: "nucleo", notes: "Cuestionar la identidad global 'soy un fracasado'" },
    { techniqueId: "distribucion-tiempo-areas", phase: "nucleo", notes: "Áreas de vida completamente abandonadas en tiempo y energía" },
    { techniqueId: "clarificacion-valores", phase: "nucleo" },
    { techniqueId: "autocompasion", phase: "nucleo", notes: "Para culpa y autoflagelación" },
    { techniqueId: "linea-de-vida", phase: "nucleo", notes: "Recuperar recursos y períodos de bienestar" },
    { techniqueId: "metaforas-terapeuticas", phase: "nucleo", notes: "La espiral que sube: progreso no lineal" },
    { techniqueId: "carta-a-si-mismo", phase: "consolidacion" },
  ],
  distimia: [
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Distimia: baja intensidad pero alta cronicidad" },
    { techniqueId: "activacion-conductual", phase: "inicio" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Esquemas depresógenos crónicos" },
    { techniqueId: "flecha-descendente", phase: "nucleo", notes: "Identificar el esquema nuclear que sostiene la cronicidad" },
    { techniqueId: "autocompasion", phase: "nucleo" },
    { techniqueId: "clarificacion-valores", phase: "nucleo" },
    { techniqueId: "linea-de-vida", phase: "nucleo" },
    { techniqueId: "mindfulness-formal", phase: "nucleo" },
  ],
  tdpm: [
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Registro prospectivo de síntomas en el ciclo" },
    { techniqueId: "mindfulness-formal", phase: "nucleo" },
    { techniqueId: "aceptacion-apertura", phase: "nucleo" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo" },
    { techniqueId: "relajacion-muscular-progresiva", phase: "nucleo" },
    { techniqueId: "activacion-conductual", phase: "nucleo", notes: "Mantener actividad física regular" },
  ],
  duelo: [
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Normalizar el duelo, tareas del duelo (Worden)" },
    { techniqueId: "exploracion-emocional", phase: "evaluacion" },
    { techniqueId: "focalizacion", phase: "evaluacion", notes: "Acceder al 'felt sense' del duelo cuando cuesta ponerlo en palabras" },
    { techniqueId: "silla-vacia", phase: "nucleo", notes: "Diálogo con la persona perdida" },
    { techniqueId: "cierre-inconclusos", phase: "nucleo" },
    { techniqueId: "carta-a-si-mismo", phase: "nucleo", notes: "Carta a la persona perdida / carta de despedida" },
    { techniqueId: "linea-de-vida", phase: "nucleo", notes: "Situar la pérdida en el contexto de la historia de vida" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Culpa del superviviente, creencias sobre la pérdida" },
    { techniqueId: "metaforas-terapeuticas", phase: "nucleo", notes: "La pelota en la caja: el dolor no achica, la vida crece alrededor" },
    { techniqueId: "rituales-despedida-vinculo-continuo", phase: "consolidacion", notes: "Cuarta tarea de Worden: recolocar emocionalmente y continuar viviendo" },
    { techniqueId: "clarificacion-valores", phase: "consolidacion", notes: "Reinvestir en la vida: ¿qué quiero que signifique este duelo?" },
    { techniqueId: "autocompasion", phase: "consolidacion" },
  ],
  "problemas-pareja": [
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Modelo de Gottman, los 4 jinetes" },
    { techniqueId: "preguntas-circulares", phase: "evaluacion", notes: "Circularidad del conflicto de pareja" },
    { techniqueId: "genograma", phase: "evaluacion", notes: "Patrones relacionales aprendidos en familia de origen" },
    { techniqueId: "piramide-relaciones", phase: "evaluacion", notes: "No negociables vs. trabajable vs. hiperexigencia" },
    { techniqueId: "comunicacion-asertiva-estructurada", phase: "inicio", notes: "Técnica del hablante-oyente (PREP) antes de abordar conflictos de fondo" },
    { techniqueId: "exploracion-emocional", phase: "nucleo" },
    { techniqueId: "silla-vacia", phase: "nucleo", notes: "Diálogo de partes: lo que quiero decir vs. cómo lo digo" },
    { techniqueId: "limites-personales-dear-man", phase: "nucleo", notes: "Pedir y sostener límites concretos sin pasividad ni agresividad" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Atribuciones negativas al comportamiento de la pareja" },
    { techniqueId: "distribucion-tiempo-areas", phase: "nucleo", notes: "Tiempo y energía mental dedicados a la relación vs. a otras áreas" },
    { techniqueId: "metaforas-terapeuticas", phase: "nucleo", notes: "El jardín: cuidar lo propio sin invadir" },
    { techniqueId: "clarificacion-valores", phase: "nucleo", notes: "¿Qué tipo de pareja quiero ser? ¿Qué quiero para esta relación?" },
  ],
  "problemas-familia": [
    { techniqueId: "genograma", phase: "evaluacion", notes: "Mapa del sistema familiar, identificar triángulos y coaliciones" },
    { techniqueId: "preguntas-circulares", phase: "evaluacion" },
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Funcionamiento del sistema familiar: roles, límites, comunicación" },
    { techniqueId: "piramide-relaciones", phase: "evaluacion", notes: "Adaptada a vínculos familiares: no negociables vs. trabajable vs. hiperexigencia" },
    { techniqueId: "actualizacion-familiar", phase: "nucleo", notes: "Técnica central de Minuchin: intervenir sobre la estructura en vivo, no solo hablar de ella" },
    { techniqueId: "comunicacion-asertiva-estructurada", phase: "nucleo", notes: "Instalar una estructura de comunicación segura entre subsistemas" },
    { techniqueId: "limites-personales-dear-man", phase: "nucleo", notes: "Complemento individual a los límites estructurales: pedir y sostener un límite concreto con un familiar" },
    { techniqueId: "silla-vacia", phase: "nucleo", notes: "Diálogo con figuras parentales o hijos" },
    { techniqueId: "exploracion-emocional", phase: "nucleo" },
    { techniqueId: "carta-a-si-mismo", phase: "nucleo", notes: "Carta a figura familiar clave" },
    { techniqueId: "metaforas-terapeuticas", phase: "nucleo", notes: "El jardín: límites entre subsistemas" },
    { techniqueId: "clarificacion-valores", phase: "consolidacion" },
  ],
  autoestima: [
    { techniqueId: "linea-de-vida", phase: "evaluacion", notes: "Historia de la autoestima: cuándo empezó a bajar" },
    { techniqueId: "genograma", phase: "evaluacion", notes: "Mensajes familiares sobre el valor propio" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Creencias nucleares negativas ('soy inútil', 'no valgo')" },
    { techniqueId: "flecha-descendente", phase: "nucleo", notes: "Llegar a la creencia nuclear cuando no es evidente desde el pensamiento automático" },
    { techniqueId: "definicion-por-partes", phase: "nucleo", notes: "Técnica central: pasar de la identidad en blanco y negro a la escala de grises" },
    { techniqueId: "autocompasion", phase: "nucleo", notes: "Técnica central para la baja autoestima" },
    { techniqueId: "silla-vacia", phase: "nucleo", notes: "Diálogo con el crítico interno" },
    { techniqueId: "carta-a-si-mismo", phase: "nucleo", notes: "Carta del yo compasivo al yo criticado" },
    { techniqueId: "clarificacion-valores", phase: "nucleo", notes: "Autoestima basada en valores vs. en logros/aprobación externa" },
    { techniqueId: "yo-observador", phase: "nucleo", notes: "Separar 'yo soy' de 'yo pienso que soy'" },
    { techniqueId: "defusion-cognitiva", phase: "nucleo" },
    { techniqueId: "distribucion-tiempo-areas", phase: "nucleo", notes: "¿Dónde invierto tiempo y energía y dónde me gustaría invertirlos?" },
    { techniqueId: "metaforas-terapeuticas", phase: "nucleo" },
    { techniqueId: "activacion-conductual", phase: "nucleo", notes: "Actividades de maestría y logro para construir autoeficacia" },
  ],
  "apego-teoria": [
    { techniqueId: "genograma", phase: "evaluacion", notes: "Mapear figuras de apego primarias y patrones transgeneracionales" },
    { techniqueId: "linea-de-vida", phase: "evaluacion", notes: "Historia de vinculación: momentos clave de disponibilidad/ausencia de los cuidadores" },
    { techniqueId: "psicoeducacion", phase: "inicio", notes: "Sistema de apego, Situación Extraña, modelos internos de trabajo" },
    { techniqueId: "metaforas-terapeuticas", phase: "inicio", notes: "Base segura y refugio seguro como imágenes centrales" },
    { techniqueId: "exploracion-emocional", phase: "nucleo" },
    { techniqueId: "carta-a-si-mismo", phase: "consolidacion", notes: "Carta desde el yo con apego más seguro al yo que inició la terapia" },
  ],
  "apego-ansioso": [
    { techniqueId: "psicoeducacion", phase: "inicio", notes: "Hiperactivación y refuerzo intermitente" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Interpretación automática 'silencio = abandono'" },
    { techniqueId: "defusion-cognitiva", phase: "nucleo" },
    { techniqueId: "definicion-por-partes", phase: "nucleo", notes: "Reducir la dependencia de la validación externa" },
    { techniqueId: "distribucion-tiempo-areas", phase: "nucleo", notes: "Cuánta energía mental ocupa la relación frente a otras áreas de vida" },
    { techniqueId: "autocompasion", phase: "nucleo", notes: "Regular la angustia de activación sin buscar reaseguración externa" },
    { techniqueId: "clarificacion-valores", phase: "consolidacion" },
  ],
  "apego-evitativo": [
    { techniqueId: "psicoeducacion", phase: "inicio", notes: "Desactivación y su coste fisiológico oculto" },
    { techniqueId: "exploracion-emocional", phase: "nucleo", notes: "Reconectar con la necesidad de vínculo desactivada" },
    { techniqueId: "focalizacion", phase: "nucleo", notes: "Acceder al 'felt sense' de la necesidad de vínculo cuando la desactivación la ha sacado de la conciencia" },
    { techniqueId: "silla-vacia", phase: "nucleo", notes: "Diálogo con la parte que se aleja / la parte que necesita cercanía" },
    { techniqueId: "aceptacion-apertura", phase: "nucleo", notes: "Tolerar la incomodidad de la vulnerabilidad relacional" },
    { techniqueId: "mindfulness-formal", phase: "nucleo", notes: "Reconectar con sensaciones corporales de activación suprimidas" },
    { techniqueId: "clarificacion-valores", phase: "consolidacion" },
  ],
  "apego-dinamicas": [
    { techniqueId: "preguntas-circulares", phase: "evaluacion", notes: "Mapear el ciclo perseguidor-distanciador" },
    { techniqueId: "genograma", phase: "evaluacion", notes: "Origen de los roles relacionales en la familia de origen" },
    { techniqueId: "piramide-relaciones", phase: "evaluacion" },
    { techniqueId: "metaforas-terapeuticas", phase: "inicio", notes: "El ciclo como 'enemigo común', no como culpa de un miembro" },
    { techniqueId: "silla-vacia", phase: "nucleo", notes: "Diálogo entre los roles del Triángulo Dramático" },
    { techniqueId: "reestructuracion-cognitiva", phase: "nucleo", notes: "Cuestionar la necesidad de ocupar el rol de salvador o víctima" },
    { techniqueId: "clarificacion-valores", phase: "consolidacion", notes: "Qué tipo de vínculo se quiere construir, más allá del rol habitual" },
  ],
  "imagen-corporal-alimentacion": [
    { techniqueId: "psicoeducacion", phase: "evaluacion", notes: "Cribado SCOFF y límites del abordaje no especializado" },
    { techniqueId: "exploracion-emocional", phase: "evaluacion", notes: "Función de la autocrítica corporal y del comer emocional" },
    { techniqueId: "exposicion-corporal-espejo", phase: "nucleo", notes: "Descripción no evaluativa frente al espejo; reduce evitación del propio cuerpo" },
    { techniqueId: "apreciacion-funcionalidad-corporal", phase: "nucleo", notes: "'Expand Your Horizon': qué le permite hacer el cuerpo, no cómo se ve" },
    { techniqueId: "disonancia-corporal-body-project", phase: "nucleo", notes: "Contra-argumentar activamente el ideal corporal impuesto" },
    { techniqueId: "defusion-cognitiva", phase: "nucleo", notes: "'Tengo el pensamiento de que mi cuerpo no está bien' vs. fusión total" },
    { techniqueId: "autocompasion", phase: "nucleo", notes: "Autocompasión dirigida específicamente al cuerpo (Braun, Park & Gregor, 2016)" },
    { techniqueId: "clarificacion-valores", phase: "consolidacion", notes: "Cuánto espacio vital quiere ocupar la apariencia frente a otros valores" },
  ],
  "trauma-fundamentos": [
    { techniqueId: "psicoeducacion", phase: "inicio", notes: "Respuesta de amenaza, teoría polivagal, modelo de fases de Herman" },
    { techniqueId: "ventana-tolerancia-mapa", phase: "nucleo", notes: "Aplicar el marco de la ventana de tolerancia de forma personalizada" },
    { techniqueId: "mapa-disparadores", phase: "nucleo", notes: "Identificar qué activa la respuesta, no solo cómo se manifiesta" },
    { techniqueId: "grounding-5-sentidos", phase: "nucleo", notes: "Herramienta de retorno cuando aparecen señales de hiper/hipoactivación" },
    { techniqueId: "clarificacion-valores", phase: "consolidacion", notes: "Fase de reconexión: qué áreas de vida recuperar" },
  ],
  "trauma-complejo": [
    { techniqueId: "psicoeducacion", phase: "inicio", notes: "Trauma relacional temprano y modelo de disociación estructural (uso comprensivo, no de intervención directa)" },
    { techniqueId: "flecha-descendente", phase: "nucleo", notes: "Autoconcepto negativo persistente, con ritmo especialmente prudente" },
    { techniqueId: "definicion-por-partes", phase: "nucleo", notes: "Contrarrestar la identidad global 'estoy dañado/a'" },
    { techniqueId: "contenedor-trauma", phase: "nucleo", notes: "Dosificar material intenso que surge sin tiempo de procesarlo con seguridad" },
    { techniqueId: "autocompasion", phase: "nucleo", notes: "Reducir la autoculpa por las estrategias de supervivencia desarrolladas" },
  ],
  "trauma-estabilizacion": [
    { techniqueId: "grounding-5-sentidos", phase: "inicio", notes: "Primera herramienta de anclaje al presente" },
    { techniqueId: "respiracion-diafragmatica", phase: "inicio", notes: "Regulación fisiológica de base" },
    { techniqueId: "abrazo-mariposa", phase: "inicio", notes: "Autocalma autoadministrada; no usar dirigida a un recuerdo diana" },
    { techniqueId: "ventana-tolerancia-mapa", phase: "inicio", notes: "Iniciar el mapa personal; se amplía en la fase núcleo" },
    { techniqueId: "recursos-lugar-seguro", phase: "nucleo", notes: "Técnica central de esta fase" },
    { techniqueId: "contenedor-trauma", phase: "nucleo", notes: "Cierre regulador cuando surge contenido intenso sin tiempo de procesarlo" },
    { techniqueId: "mapa-disparadores", phase: "nucleo", notes: "Anticipar en vez de reaccionar ante los disparadores" },
    { techniqueId: "relajacion-muscular-progresiva", phase: "nucleo", notes: "Con precaución si el cuerpo fue 'escenario' del trauma" },
  ],
}

export function getTechniquesForDisorder(disorderId: string): Array<{ technique: Technique; phase: string; notes?: string }> {
  const links = disorderTechniques[disorderId] || []
  return links
    .map((link) => {
      const technique = techniques.find((t) => t.id === link.techniqueId)
      if (!technique) return null
      return { technique, phase: link.phase, notes: link.notes }
    })
    .filter(Boolean) as Array<{ technique: Technique; phase: string; notes?: string }>
}

export function getTechniqueBySlug(slug: string): Technique | undefined {
  return techniques.find((t) => t.slug === slug)
}
