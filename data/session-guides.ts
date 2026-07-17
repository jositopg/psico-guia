import { SessionGuide } from "@/types"

export const sessionGuides: SessionGuide[] = [
  // ── TAG ───────────────────────────────────────────────────────────────────

  {
    id: "tag-eval",
    disorder_id: "tag",
    phase: "evaluacion",
    title: "Evaluación inicial",
    objectives: [
      "Establecer la alianza terapéutica",
      "Recoger historia clínica y biopsicosocial completa",
      "Identificar contenidos y tipología de la preocupación (Tipo 1 vs Tipo 2)",
      "Evaluar intolerancia a la incertidumbre y creencias metacognitivas",
      "Descartar causas médicas y evaluar comorbilidad",
      "Administrar instrumentos psicométricos y construir la formulación de caso",
    ],
    content: `## Qué explorar

**Historia del problema**
- ¿Cuándo empezó la ansiedad? ¿Qué estaba ocurriendo en su vida en ese momento? (inicio insidioso vs desencadenante identificable)
- ¿Sobre qué temas se preocupa principalmente? Listar por áreas (salud propia/familiar, trabajo/estudios, economía, relaciones, rendimiento, "pequeñas cosas" cotidianas)
- ¿Con qué frecuencia aparece la preocupación? ¿Cuántas horas al día, aproximadamente?
- ¿Puede controlar la preocupación una vez que empieza? ¿Qué la corta, si algo lo hace?
- ¿Qué síntomas físicos tiene? Repasar los 6 síntomas asociados del DSM-5 (inquietud, fatigabilidad, dificultad de concentración, irritabilidad, tensión muscular, alteraciones del sueño)
- ¿Cómo afecta a su vida diaria? (rendimiento laboral/académico, relaciones, ocio, toma de decisiones, evitación de situaciones)
- Curso: ¿ha habido épocas mejores y peores? ¿Qué las diferenciaba?

**Tipología de la preocupación (modelo de Dugas)**
Diferenciar desde la primera entrevista entre:
- **Preocupaciones Tipo 1**: sobre problemas actuales y concretos, con una solución potencialmente identificable (p. ej. "no llego a fin de mes", "tengo un conflicto con mi jefe")
- **Preocupaciones Tipo 2**: sobre eventos hipotéticos, futuros o incontrolables, sin solución posible ahora ("¿y si en el futuro me quedo solo/a?", "¿y si le pasa algo a mi familia?")
Esta distinción orientará el tratamiento en la fase central (resolución de problemas vs exposición cognitiva).

**Factores de mantenimiento**
- ¿Qué hace cuando se preocupa? (evita situaciones, busca reaseguración, comprueba repetidamente, planifica en exceso, evita tomar decisiones)
- ¿Qué cree que pasaría si no se preocupara? Explorar creencias metacognitivas **positivas** sobre la preocupación ("me prepara", "me motiva", "es una forma de cuidar a los míos") — Wells, 1995, 2005
- Explorar también creencias metacognitivas **negativas** (sobre la incontrolabilidad o el peligro de preocuparse: "si sigo así voy a perder el control", "me va a hacer enfermar")
- ¿Hay intolerancia a la incertidumbre marcada? ("necesito saber qué va a pasar", dificultad para actuar sin garantías, sobreplanificación, procrastinación por exceso de análisis) — Dugas, Gagnon, Ladouceur & Freeston, 1998
- ¿Hay evitación de imágenes o pensamientos más intensos detrás de la preocupación verbal? (modelo de evitación cognitiva de Borkovec: la preocupación como "hablarse a uno mismo" en vez de procesar imágenes emocionales más intensas)

**Historia personal y familiar**
- Antecedentes de ansiedad o TAG en la familia (heredabilidad estimada ~30%)
- Estilo de apego y estilo parental (sobreprotección/crítica se asocian a TAG)
- Historia de traumas o pérdidas significativas
- Estresores actuales (laborales, relacionales, económicos, de salud)
- Historia de tratamientos anteriores (psicológicos y farmacológicos) y respuesta a los mismos
- Consumo de cafeína, alcohol u otras sustancias que puedan exacerbar la ansiedad

**Comorbilidad (explorar activamente, no solo preguntar)**
El TAG presenta una de las tasas de comorbilidad más altas entre los trastornos de ansiedad:
- Trastorno depresivo mayor (hasta 60% a lo largo de la vida)
- Otros trastornos de ansiedad (pánico, fobia social)
- Trastornos de personalidad (especialmente evitativo y dependiente)
- Uso de sustancias como forma de automedicación

## Instrumentos de evaluación
- **GAD-7** (Spitzer et al., 2006): screening y seguimiento de severidad (7 ítems, punto de corte ≥10)
- **GAD-2**: versión ultra-breve para cribado rápido en atención primaria
- **PSWQ** (Penn State Worry Questionnaire; Meyer, Miller, Metzger & Borkovec, 1990): el instrumento más validado para medir preocupación patológica/incontrolable. Existe versión abreviada PSWQ-A (8 ítems)
- **IUS-27 / IUS-12** (Intolerance of Uncertainty Scale; Freeston et al., 1994; versión breve de Carleton, Norton & Asmundson, 2007): mide el constructo central del modelo de Dugas
- **MCQ-30** (Metacognitions Questionnaire; Wells & Cartwright-Hatton, 2004): evalúa las 5 dimensiones metacognitivas (creencias positivas, incontrolabilidad/peligro, confianza cognitiva, necesidad de controlar pensamientos, autoconciencia cognitiva)
- **STAI** (State-Trait Anxiety Inventory; Spielberger et al., 1983): ansiedad estado/rasgo, útil como medida general
- **PHQ-9**: cribado de comorbilidad depresiva (muy recomendable dada la alta comorbilidad)
- **WSAS** (Work and Social Adjustment Scale): impacto funcional en trabajo, vida social, ocio, relaciones familiares y de pareja

## Formulación de caso
Construir con el paciente un diagrama funcional individualizado: disparador → pensamiento/preocupación (tipo 1/2) → creencias metacognitivas activadas → conducta (evitación, reaseguración, sobreplanificación) → alivio a corto plazo → mantenimiento a largo plazo. Esta formulación compartida se retomará en la fase de psicoeducación.

## Cierre de la evaluación
Devolver la hipótesis diagnóstica y el modelo de trabajo propuesto de forma comprensible. Explicar que la TCC (particularmente los protocolos centrados en intolerancia a la incertidumbre y los metacognitivos) es el tratamiento con mayor respaldo empírico para el TAG (Cuijpers et al., 2014; guías NICE). Obtener consentimiento informado y explicar el formato, duración estimada y estructura del proceso terapéutico.`,
    order: 1,
  },
  {
    id: "tag-inicio",
    disorder_id: "tag",
    phase: "inicio",
    title: "Psicoeducación y primeras herramientas",
    objectives: [
      "Explicar el modelo de la preocupación al paciente con apoyo en los principales modelos explicativos",
      "Devolver la formulación de caso individualizada",
      "Distinguir preocupaciones Tipo 1 (solucionables) de Tipo 2 (hipotéticas)",
      "Introducir técnicas de regulación fisiológica (respiración y relajación aplicada)",
      "Establecer el autorregistro de preocupaciones y el 'tiempo de preocupación'",
    ],
    content: `## Psicoeducación sobre el TAG

Presentar de forma integrada, con lenguaje accesible, los mecanismos que mantienen la preocupación crónica. No es necesario nombrar los modelos técnicamente ante el paciente, pero sí transmitir sus ideas centrales:

**¿Para qué sirve preocuparse? (función de la preocupación)**
La preocupación es, en su origen, un mecanismo adaptativo de anticipación de amenazas. El problema en el TAG no es preocuparse, sino que la "alarma" se dispara con demasiada frecuencia, ante amenazas poco probables, y de forma que la persona no logra desconectarla.

**Por qué la preocupación se mantiene (modelo de evitación cognitiva — Borkovec, Alcaine & Behar, 2004)**
Preocuparse es, sobre todo, un proceso *verbal* ("hablarse a uno mismo" sobre lo que podría pasar) más que un proceso de imágenes. Este formato verbal-abstracto reduce la activación fisiológica a corto plazo en comparación con imaginar la amenaza de forma vívida — por eso preocuparse "alivia" momentáneamente. Pero ese alivio es la trampa: al evitar procesar la emoción de forma completa, el miedo nunca se extingue del todo, y la preocupación se retroalimenta.

**El papel de la incertidumbre (modelo de Dugas et al., 1998)**
Las personas con TAG toleran peor que la media no saber qué va a pasar. La incertidumbre en sí misma se vive como amenazante ("si no sé qué va a pasar, tengo que estar preparado/a preocupándome"), y la preocupación se convierte en un intento (fallido) de generar certeza.

**Creencias sobre la propia preocupación (modelo metacognitivo — Wells, 2005)**
Casi todo el mundo con TAG sostiene, a la vez:
- Creencias **positivas**: "preocuparme me ayuda a estar preparado/a", "es mi forma de cuidar a mi familia", "si no me preocupo, algo malo puede pasar por mi descuido"
- Creencias **negativas**: "no puedo controlar mi preocupación", "preocuparme tanto me va a hacer daño / me va a volver loco/a"
Esta combinación es la que atrapa a la persona: no puede dejar de preocuparse (porque "sirve para algo") y a la vez le teme a su propia preocupación.

**Dos tipos de preocupaciones — herramienta clave para todo el tratamiento**
- **Tipo 1 — Preocupaciones reales y solucionables**: hay un problema concreto y actual sobre el que se puede actuar → se trabajarán con **resolución de problemas** (fase central)
- **Tipo 2 — Preocupaciones hipotéticas** ("¿Y si...?", eventos futuros e inciertos): no hay nada que hacer ahora mismo → se trabajarán con **exposición cognitiva y aceptación** (fase central)
Pedir al paciente que empiece a clasificar sus preocupaciones en el autorregistro usando esta distinción.

**El ciclo de mantenimiento**
Pensamiento amenazante → activación fisiológica y malestar → preocupación / evitación / búsqueda de control o reaseguración → alivio a corto plazo → refuerzo del ciclo a largo plazo

## Primeras herramientas

### Autorregistro de preocupaciones
Formato de columnas para practicar entre sesiones: *situación/disparador — pensamiento — emoción (0-100) — tipo (1 o 2) — qué hice*. Revisar juntos las primeras entradas en la siguiente sesión; es la base de datos para el trabajo posterior.

### Respiración diafragmática
Entrenar en sesión (mano en el pecho, mano en el abdomen; inspirar 4s por la nariz, retener 1-2s, espirar 6s por la boca). Dar audio guiado para casa. Meta: practicar 2 veces al día en momentos de calma (no solo "de urgencia"), para que se convierta en una habilidad automática.

### Relajación aplicada (Applied Relaxation — Öst, 1987)
Protocolo con buen respaldo empírico, comparable en eficacia a la TCC clásica en varios ensayos (Öst & Breitholtz, 2000). Se introduce de forma progresiva a lo largo de varias semanas:
1. Relajación progresiva de 16 grupos musculares (tensar-soltar)
2. Relajación abreviada (4 grupos musculares)
3. Relajación por señal ("cue-controlled": asociar una palabra/respiración a un estado relajado ya entrenado)
4. Relajación diferencial (relajar solo los músculos no implicados en la tarea que se está haciendo)
5. Relajación aplicada rápida en situaciones reales de ansiedad (objetivo final: relajarse en 20-30 segundos)
Introducir la fase 1 en esta sesión si el tiempo lo permite; continuar en sesiones sucesivas.

### Período de preocupación / estímulo-control (Borkovec, Robinson, Pruzinsky & DePree, 1983)
Instrucción textual para el paciente: *"Cuando notes que empiezas a preocuparte, dite: 'Esto es una preocupación. Me doy permiso para preocuparme, pero más tarde.' Anota brevemente el tema y sigue con lo que estabas haciendo. Reserva cada día un período fijo de 20-30 minutos, siempre a la misma hora y en el mismo lugar (no justo antes de dormir), para revisar la lista y 'preocuparte a propósito'."*
Objetivo: romper la asociación entre cualquier momento/lugar y la preocupación, y demostrar experiencialmente que la urgencia de la preocupación baja cuando se pospone.

## Tareas para casa
- Autorregistro de preocupaciones diario, clasificando cada una como Tipo 1 o Tipo 2
- Respiración diafragmática 2x/día (5-10 min), en momentos de calma
- Practicar el período de preocupación diario
- Primeros pasos de relajación progresiva (grabación de audio si es posible)`,
    order: 2,
  },
  {
    id: "tag-nucleo",
    disorder_id: "tag",
    phase: "nucleo",
    title: "Trabajo central: pensamientos, aceptación y valores",
    objectives: [
      "Aplicar entrenamiento en resolución de problemas a preocupaciones Tipo 1",
      "Realizar exposición cognitiva/imaginal a preocupaciones Tipo 2",
      "Cuestionar creencias metacognitivas positivas y negativas sobre la preocupación",
      "Desarrollar tolerancia a la incertidumbre mediante experimentos conductuales",
      "Reestructuración cognitiva de distorsiones características del TAG",
      "Introducir aceptación, defusión y clarificación de valores",
    ],
    content: `## Dos vías de trabajo según el tipo de preocupación

A partir del autorregistro, el trabajo central se bifurca (Dugas & Robichaud, 2007):

### Vía A — Preocupaciones Tipo 1 (solucionables): entrenamiento en resolución de problemas
Muchos pacientes con TAG no tienen un déficit real de habilidades de resolución de problemas, sino una **orientación negativa hacia el problema** (percibir los problemas como amenazas, dudar de la propia capacidad, baja tolerancia a la frustración durante el proceso). Se trabaja en 5 pasos (D'Zurilla & Nezu, 2007):
1. **Orientación al problema**: normalizar que tener problemas es parte de la vida; reducir la carga emocional antes de resolver
2. **Definición y formulación**: describir el problema en términos concretos y operativos, separando hechos de interpretaciones
3. **Generación de alternativas**: lluvia de ideas sin autocensura, cantidad antes que calidad
4. **Toma de decisiones**: valorar pros/contras de cada alternativa y elegir una realista (no "la perfecta")
5. **Implementación y verificación**: poner en práctica, y revisar el resultado sin exigir perfección

### Vía B — Preocupaciones Tipo 2 (hipotéticas): exposición cognitiva
Para las preocupaciones sobre eventos futuros e inciertos que no admiten solución en el presente, el objetivo no es resolverlas sino **dejar de evitar el contenido emocional** que hay detrás de ellas.

**Exposición imaginal al peor escenario (worry exposure — Borkovec & Hazlett-Stevens, 1998)**
1. Elegir una preocupación Tipo 2 recurrente
2. Pedir al paciente que la desarrolle por escrito como si fuera a ocurrir, con el máximo detalle sensorial y emocional posible (evitando "saltar" a la resolución o a pensamientos tranquilizadores)
3. Grabar el relato y escucharlo repetidamente (en sesión y en casa) durante 25-30 minutos, sin realizar conductas de neutralización (buscar reaseguración, cambiar de tema mentalmente, rezar, comprobar)
4. Repetir con el mismo escenario hasta que la ansiedad se habitúa de forma clara (habitualmente varias repeticiones/sesiones)
Fundamento: al igual que en la exposición a fobias, evitar el contenido temido (mediante la preocupación verbal-abstracta) impide la extinción del miedo; confrontarlo de forma prolongada y repetida permite que se produzca el aprendizaje inhibitorio.

## Tolerancia a la incertidumbre (componente nuclear del TAG)

Trabajar explícitamente la creencia "necesito estar seguro/a de qué va a pasar":
- Psicoeducación: "La incertidumbre no es el problema — convivimos con incertidumbre en todo momento sin darnos cuenta. El problema es lo insoportable que se ha vuelto para ti no tenerla resuelta."
- **Experimentos conductuales graduales**: diseñar junto al paciente una jerarquía de "tolerar sin controlar", empezando por incertidumbres de bajo coste (no mirar el móvil 2 horas, no revisar el correo, dejar una tarea sin planificar del todo, tomar una decisión pequeña sin buscar toda la información posible) y avanzando progresivamente
- Registrar antes/después: ansiedad anticipada vs ansiedad real vs resultado real — para corregir la sobreestimación sistemática

## Reestructuración cognitiva de distorsiones frecuentes en el TAG
- **Sobreestimación de probabilidad**: "seguro que algo malo va a pasar" → contrastar con la frecuencia real de base
- **Catastrofización**: "si pasara, sería insoportable" → técnica de decatastrofización ("¿qué pasaría después? ¿podrías hacer algo? ¿cómo te sentirías en un mes?")
- **Intolerancia a la incertidumbre**: "no puedo soportar no saber" → cuestionar con evidencia de incertidumbres ya toleradas en el pasado
Preguntas socráticas útiles: "¿Cuántas veces te has preocupado por algo así? ¿Cuántas veces pasó realmente lo que temías?" / "¿Qué le dirías a un amigo/a que estuviera en tu misma situación?" / "¿Qué harías si pasara? ¿Tendrías recursos para afrontarlo?"

## Trabajo sobre las creencias metacognitivas (Terapia Metacognitiva — Wells, 2005)

Además de trabajar el *contenido* de la preocupación, es útil trabajar directamente la relación del paciente *con* su preocupación:
- **Cuestionar creencias positivas** ("preocuparme me prepara/me protege"): "¿Hay alguna evidencia de que la preocupación te haya preparado mejor que, por ejemplo, planificar sin ansiedad? ¿Qué pierdes al preocuparte tanto?"
- **Cuestionar creencias negativas** sobre incontrolabilidad y peligro ("no puedo controlar mi preocupación", "me va a hacer daño"): experimentos de posponer la preocupación deliberadamente (demuestran control) y datos objetivos sobre que la preocupación crónica, aunque desgastante, no causa los daños catastróficos que se temen
- **Atención plena distanciada (detached mindfulness)**: entrenar a observar el pensamiento de preocupación como un evento mental pasajero, sin engancharse a analizarlo ni suprimirlo ("me doy cuenta de que estoy teniendo el pensamiento de que...")
- **Técnica de atención (ATT)** y **reenfoque atencional situacional (SAR)**: reducir el foco autocentrado excesivo, característico del Síndrome Cognitivo Atencional (CAS)

## Aceptación, defusión y valores (enfoque ACT / MABT — Roemer & Orsillo, 2007)

Como complemento (o alternativa, según el caso) al trabajo cognitivo clásico:
- **Defusión cognitiva**: técnicas para tomar distancia del contenido literal del pensamiento ("hojas en el río", repetir la preocupación en voz alta hasta que pierda su carga verbal) en lugar de debatir su contenido
- **Aceptación experiencial**: dejar de luchar contra la ansiedad y la incertidumbre como condición para poder actuar según los propios valores, en vez de esperar a "no tener ansiedad" para vivir
- **Clarificación de valores**: "¿Qué estarías haciendo diferente si la ansiedad no estuviera limitando tus decisiones?" Identificar áreas vitales (relaciones, trabajo, ocio, salud) restringidas por la evitación relacionada con el TAG, y diseñar pasos de acción comprometida hacia ellas aunque haya malestar presente

## Nota sobre eficacia
Los metaanálisis muestran tamaños del efecto grandes para los protocolos centrados en intolerancia a la incertidumbre (Hanrahan, Field, Jones & Davey, 2013) y para la terapia metacognitiva, con algunos datos que sugieren superioridad de esta última sobre la TCC aplicada de forma genérica (van der Heiden et al., 2012). En la práctica clínica, combinar elementos de ambos modelos según el perfil del paciente suele ser el abordaje más flexible y efectivo.

## Referencias clave de esta fase
- Borkovec, T. D., Alcaine, O., & Behar, E. (2004). *Avoidance theory of worry and generalized anxiety disorder.*
- Dugas, M. J., & Robichaud, M. (2007). *Cognitive-Behavioral Treatment for Generalized Anxiety Disorder.*
- Wells, A. (2005). *Metacognitive therapy for anxiety and depression.*
- Öst, L. G. (1987). *Applied relaxation: description of a coping technique and review of controlled studies.*
- Roemer, L., & Orsillo, S. M. (2007). *An acceptance-based behavior therapy for generalized anxiety disorder.*
- D'Zurilla, T. J., & Nezu, A. M. (2007). *Problem-Solving Therapy: A Positive Approach to Clinical Intervention.*`,
    order: 3,
  },
  {
    id: "tag-consolidacion",
    disorder_id: "tag",
    phase: "consolidacion",
    title: "Consolidación y prevención de recaídas",
    objectives: [
      "Consolidar y priorizar las habilidades que mejor han funcionado",
      "Elaborar un plan de prevención de recaídas por escrito",
      "Diferenciar lapso puntual de recaída",
      "Planificar sesiones de seguimiento (booster sessions)",
      "Preparar el cierre terapéutico",
    ],
    content: `## Revisión de herramientas

Hacer un inventario explícito con el paciente de todo lo trabajado:
- ¿Qué herramientas han funcionado mejor? (resolución de problemas, exposición cognitiva, tolerancia a la incertidumbre, relajación aplicada, defusión...)
- ¿Cuáles ha usado menos o le han costado más? ¿Por qué?
- ¿En qué situaciones concretas las usa hoy?
- ¿Qué haría diferente si la ansiedad volviera a subir?

Es útil pedir al paciente que redacte, en sus propias palabras, un breve "manual personal" con sus 3-5 herramientas clave y cuándo usar cada una (Tipo 1 → resolución de problemas; Tipo 2 → exposición/aceptación; activación fisiológica → relajación aplicada).

## Plan de prevención de recaídas

**Señales de alarma tempranas** (identificar con el paciente las suyas propias, no una lista genérica):
- Dormir peor / despertares nocturnos
- Aumento de la tensión muscular o síntomas somáticos
- Empezar a evitar situaciones o posponer decisiones
- Reaparición de la búsqueda de reaseguración o comprobación
- Pensamientos de preocupación más frecuentes, intensos o prolongados
- Volver a "creer" en la utilidad de preocuparse

**Diferenciar lapso de recaída** — psicoeducación importante para reducir la catastrofización del propio malestar:
- Un **lapso** es un repunte puntual de ansiedad ante un estresor, esperable y normal
- Una **recaída** implica un patrón sostenido (varias semanas) de vuelta al funcionamiento previo al tratamiento
Normalizar explícitamente: "Es probable que la ansiedad reaparezca en algún momento, sobre todo en épocas de más estrés. Eso no significa que el tratamiento haya fallado ni que estés retrocediendo del todo — es información para poner en marcha lo que ya sabes hacer."

**Plan de acción escrito ante una recaída** (idealmente redactado por el propio paciente y guardado en un lugar accesible):
1. Reconocer la señal sin catastrofizar
2. Retomar el autorregistro de preocupaciones durante unos días
3. Aplicar las herramientas priorizadas: clasificar Tipo 1/Tipo 2, resolución de problemas o exposición cognitiva según corresponda, relajación aplicada
4. Si el malestar persiste con intensidad clínica durante 2-3 semanas pese a aplicar el plan: contactar para una sesión de seguimiento

## Sesiones de seguimiento (booster sessions)
La evidencia sugiere que las sesiones de refuerzo espaciadas tras el alta reducen el riesgo de recaída. Proponer activamente:
- Seguimiento a 1, 3, 6 y 12 meses (presencial, telefónico o breve cuestionario GAD-7 por email)
- Recordar que el TAG tiene, sin tratamiento, un curso característicamente crónico y fluctuante (Yonkers et al., 1996); el seguimiento activo ayuda a sostener las ganancias obtenidas

## Cierre terapéutico

Hacer un cierre emocional explícito, no solo técnico. Revisar el camino recorrido: "¿Cómo estabas cuando empezamos? ¿Dónde estás ahora? ¿Qué ha cambiado, más allá de los síntomas?"

Dejar espacio para que el paciente exprese lo que se lleva del proceso, incluida la relación terapéutica. Normalizar que puede haber momentos difíciles en el futuro, pero que ahora cuenta con un modelo de comprensión de su ansiedad y con herramientas concretas y practicadas.

Cerrar con el plan de seguimiento acordado y la puerta abierta explícita a retomar contacto si lo necesita.`,
    order: 4,
  },

  // ── PÁNICO ────────────────────────────────────────────────────────────────

  {
    id: "panico-eval",
    disorder_id: "panico",
    phase: "evaluacion",
    title: "Evaluación del Trastorno de Pánico",
    objectives: [
      "Caracterizar las crisis de pánico",
      "Evaluar cogniciones asociadas y comportamientos de evitación",
      "Descartar causas médicas urgentes",
      "Evaluar presencia de agorafobia comórbida",
    ],
    content: `## Caracterización de las crisis

**Sobre las crisis en sí**:
- ¿Cómo son las crisis? Descripción detallada de síntomas
- ¿Con qué frecuencia ocurren? ¿Son siempre inesperadas o algunas son situacionales?
- ¿Cuánto duran? ¿Cómo terminan?
- ¿Qué hacen para cortarlas? (sentarse, llamar a alguien, tomar medicación, salir)
- Primera crisis: ¿cuándo y en qué circunstancias?

**Cogniciones asociadas**:
- "¿Qué piensas cuando empieza la crisis?" (miedo a infarto, a volverse loco, a morir, a perder el control)
- "¿Crees que la crisis en sí misma puede hacerte daño físico?"
- "¿Cuánto te preocupa tener otra crisis?"

**Comportamientos de evitación y seguridad**:
- ¿Qué sitios o situaciones evita por miedo a tener una crisis?
- ¿Necesita ir acompañado/a?
- ¿Lleva medicación de rescate siempre? ¿Sale sin salir si no la lleva?
- ¿Comprueba constantemente las pulsaciones u otros síntomas?

## Descarte médico
Derivar o consultar historial si hay: primera crisis sin historia previa, síntomas cardiovasculares atípicos, inicio tardío sin precipitante psicológico claro.

## Instrumentos
- **PDSS** (Panic Disorder Severity Scale)
- **ACQ** (Agoraphobic Cognitions Questionnaire)
- **BSQ** (Body Sensations Questionnaire)
- **MI** (Mobility Inventory): evaluar evitación agorafóbica`,
    order: 1,
  },
  {
    id: "panico-inicio",
    disorder_id: "panico",
    phase: "inicio",
    title: "Psicoeducación y manejo de la crisis",
    objectives: [
      "Desmitificar la crisis de pánico (no es peligrosa)",
      "Explicar el modelo cognitivo del pánico",
      "Entrenar respiración diafragmática",
      "Identificar señales de alarma tempranas",
    ],
    content: `## Psicoeducación sobre el pánico

**El modelo cognitivo de Clark**
El pánico es un falso alarma. Ciclo:
Sensación física → interpretación catastrófica ("me estoy muriendo") → aumento de la ansiedad → más sensaciones → más catastrofismo

**Punto clave**: la crisis de pánico no puede hacerte daño. El corazón no se va a parar. No te vas a volver loco/a. No vas a desmayarte (en el pánico, la presión arterial sube; el desmayo requiere que baje).

**La curva de la ansiedad**
Mostrar la curva: la ansiedad sube, llega a un pico y baja. Siempre. Sin excepción. Lo que parece que "corta" la crisis (salir, sentarse, llamar) es solo coincidencia temporal con la bajada natural.

**Los síntomas físicos tienen una explicación**
- Palpitaciones: el corazón late más fuerte para mandar sangre a los músculos (preparación para huir)
- Mareo: la sangre se redistribuye (alejándose de la cabeza)
- Hormigueos: hiperventilación baja el CO₂
- Desrealización: respuesta normal a la hiperventilación

## Respiración diafragmática
Entrenar en sesión como primera herramienta para la crisis. No para "cortar" la crisis sino para no empeorarla con hiperventilación.

## Tarea: registro de crisis
Registrar cada crisis: fecha, hora, situación, síntomas, pensamientos, qué hizo, duración.`,
    order: 2,
  },
  {
    id: "panico-nucleo",
    disorder_id: "panico",
    phase: "nucleo",
    title: "Reestructuración cognitiva y exposición",
    objectives: [
      "Cuestionar cogniciones catastrofistas sobre las sensaciones físicas",
      "Exposición interoceptiva (inducir síntomas en sesión)",
      "Exposición situacional (si hay agorafobia comórbida)",
      "Eliminar conductas de seguridad",
    ],
    content: `## Reestructuración cognitiva

**Identificar las predicciones catastrofistas**:
"¿Qué crees que va a pasar si tienes una crisis y no haces nada para cortarla?"
"¿Qué pasaría si te desmayaras en el metro?" (raramente ocurre; si ocurriera...)

**Cuestionar las predicciones**:
- Evidencias a favor/en contra
- Probabilidad real vs. estimada
- ¿Cuántas crisis has tenido? ¿Cuántas veces te ha pasado lo que temías?

## Exposición interoceptiva

Objetivo: habituarse a las sensaciones físicas y aprender que son inocuas.

Ejemplos de ejercicios para inducir síntomas (acordar con el paciente):
- **Hiperventilación** (30 seg): reproduce mareo, hormigueo, desrealización
- **Girar en silla** (1 min): reproduce mareo
- **Respirar por una pajita** (2 min): reproduce sensación de ahogo
- **Subir escaleras corriendo**: reproduce taquicardia
- **Tensar todo el cuerpo 30 seg**: reproduce tensión y calor

Protocolo por escalones:
1. Identificar cuáles de estas actividades generan más miedo
2. Ordenarlas de menor a mayor (SUDS)
3. Hacer la exposición interoceptiva en sesión, sin conductas de seguridad
4. Repetir hasta que SUDS < 30

## Eliminar conductas de seguridad
Las conductas de seguridad (llevar medicación, ir acompañado, sentarse cuando empieza) mantienen la creencia de que la crisis es peligrosa. Eliminarlas gradualmente.`,
    order: 3,
  },
  {
    id: "panico-consolidacion",
    disorder_id: "panico",
    phase: "consolidacion",
    title: "Consolidación y vida sin pánico",
    objectives: [
      "Consolidar la eliminación de conductas de evitación",
      "Plan de prevención de recaídas",
      "Recuperar actividades abandonadas",
    ],
    content: `## Recuperar la vida

Muchos pacientes con pánico han ido reduciendo progresivamente sus actividades. Parte esencial de la consolidación es recuperarlas:
- Actividades sociales abandonadas
- Lugares evitados
- Viajes o situaciones temidas

Hacer una lista y planificar la reconquista gradual.

## Plan ante una nueva crisis

Acordar un "plan de emergencia" escrito:
1. Reconocer: "Esto es una crisis de pánico. No es peligrosa."
2. Respirar diafragmáticamente (sin intentar "cortarla")
3. Quedarse en la situación y esperar a que pase
4. No llamar a nadie / no tomar medicación de rescate (salvo indicación médica clara)
5. Registrar la crisis y traerla a la próxima sesión

## Señales de recaída
- Volver a evitar situaciones
- Empezar a llevar "cosas de seguridad" de nuevo
- Preocupación por tener nuevas crisis

## Cierre
Revisitar el camino recorrido. Primera sesión vs. ahora. Qué ha cambiado y cómo.`,
    order: 4,
  },

  // ── TDM ───────────────────────────────────────────────────────────────────

  {
    id: "tdm-eval",
    disorder_id: "tdm",
    phase: "evaluacion",
    title: "Evaluación del Trastorno Depresivo Mayor",
    objectives: [
      "Evaluar criterios diagnósticos DSM-5",
      "Valorar riesgo suicida",
      "Identificar factores precipitantes y de mantenimiento",
      "Descartar bipolaridad y causas orgánicas",
    ],
    content: `## Evaluación del episodio depresivo

**Síntomas actuales**:
- Estado de ánimo: ¿Cómo describirías cómo te sientes? ¿Hay momentos del día peores?
- Anhedonia: ¿Hay cosas que antes te gustaban y ahora no te apetecen?
- Apetito/peso, sueño (¿cuánto duerme? ¿se despierta de madrugada?)
- Energía y fatiga
- Concentración y memoria
- Enlentecimiento o agitación
- Culpa e inutilidad
- Pensamientos de muerte o suicidio

## ⚠️ Evaluación del riesgo suicida (SIEMPRE)

Preguntar directamente: "¿Has tenido pensamientos de hacerte daño o de quitarte la vida?"
Si hay ideación:
- ¿Con qué frecuencia? ¿Cuándo fue la última vez?
- ¿Hay un plan? ¿Tiene acceso a medios?
- ¿Hay intención? ¿Ha habido intentos previos?
- Factores protectores: familia, hijos, proyecto de vida, creencias

Usar escala de valoración (Columbia Suicide Severity Rating Scale - C-SSRS).

## Historia del episodio
- ¿Cuándo empezó? ¿Cómo empezó?
- ¿Ha habido episodios anteriores? ¿Cuántos? ¿Cómo terminaron?
- Factores precipitantes (pérdida, cambio vital, estrés sostenido)
- Historia familiar de depresión o bipolaridad

## Descartar bipolaridad
"¿Ha habido períodos en que te sintieras lo contrario: con mucha energía, pocas horas de sueño, muy activo/a, eufórico/a, gastando mucho dinero o haciendo cosas impulsivas?"

## Instrumentos
- **PHQ-9**: screening y seguimiento
- **BDI-II** (Beck Depression Inventory)
- **HAM-D** (Hamilton Depression Rating Scale)
- **MDQ** (Mood Disorder Questionnaire): descartar bipolaridad`,
    order: 1,
  },
  {
    id: "tdm-inicio",
    disorder_id: "tdm",
    phase: "inicio",
    title: "Psicoeducación y activación conductual",
    objectives: [
      "Psicoeducación sobre la depresión",
      "Iniciar activación conductual",
      "Establecer rutinas básicas de sueño y autocuidado",
      "Trabajo motivacional si hay resistencia al cambio",
    ],
    content: `## Psicoeducación sobre la depresión

**El modelo biopsicosocial**
La depresión no es una debilidad de carácter ni "querer estar mal". Es una respuesta del organismo a factores biológicos (genética, neurobiología), psicológicos (pensamientos, historia) y sociales (estrés, apoyo social).

**El ciclo de la depresión**
Bajo estado de ánimo → retirada de actividades → menos refuerzo → más bajo estado de ánimo → más retirada...

"La depresión nos dice 'no hagas nada porque no tienes energía', y cuando le hacemos caso, empeora."

**La acción precede al estado de ánimo**
"No esperes a tener ganas para hacer cosas. Las ganas vienen después de hacer, no antes."

## Activación conductual

Primera y más importante intervención en depresión.

**Semana 1**: Registro de actividades y estado de ánimo (¿qué hago, cuándo y cómo me afecta al ánimo?)

**Semanas siguientes**: Programar gradualmente actividades de placer y logro:
- Actividades de placer: que antes le gustaban aunque ahora no apetezcan
- Actividades de logro: tareas del hogar, trabajo, ejercicio físico

Empezar MUY pequeño: "¿Qué podrías hacer mañana durante 15 minutos?"

## Higiene del sueño y autocuidado
Establecer horario de sueño regular, limitar pantallas, exposición a la luz natural, movimiento físico aunque sea suave.

## Si hay mucha resistencia
Usar entrevista motivacional para explorar ambivalencia. No forzar la activación si hay resistencia masiva.`,
    order: 2,
  },
  {
    id: "tdm-nucleo",
    disorder_id: "tdm",
    phase: "nucleo",
    title: "Trabajo central: cognición, emoción y sentido",
    objectives: [
      "Reestructuración cognitiva de la triada depresiva",
      "Trabajo emocional: culpa, vergüenza, desesperanza",
      "Exploración de significado y valores",
      "Trabajo con historia y narrativa de vida",
    ],
    content: `## Triada cognitiva de Beck

Tres áreas de distorsión cognitiva en la depresión:
1. **Visión negativa de uno mismo**: "Soy un fracasado", "No valgo nada", "Soy una carga"
2. **Visión negativa del mundo**: "Todo es terrible", "Las cosas siempre me salen mal"
3. **Visión negativa del futuro**: "Las cosas nunca cambiarán", "No tiene sentido"

Trabajo de reestructuración cognitiva en estas tres áreas.

## Errores cognitivos frecuentes en depresión
- Sobregeneralización ("siempre", "nunca", "todo")
- Filtro mental (ver solo lo negativo)
- Descalificación de lo positivo ("fue suerte", "no cuenta")
- Personalización (culparse de lo que no depende de uno)
- Inferencia arbitraria (sacar conclusiones negativas sin evidencia)

## Trabajo emocional

**Culpa**: Distinguir culpa real (hay algo que se hizo mal) de culpa depresiva (todo es culpa mía). Para la culpa real: responsabilidad, reparación, perdón.

**Vergüenza**: Más difícil que la culpa. La vergüenza afecta a la identidad ("no es lo que hice, es lo que soy"). Autocompasión como antídoto.

**Desesperanza**: "¿Hubo algún momento en que te sintieras mejor? ¿Cómo ocurrió? ¿Qué estaba diferente?" Buscar excepciones y recursos.

## Trabajo con sentido y valores (especialmente en depresión recurrente)
- Línea de vida: historia de vida completa, no solo el problema
- Clarificación de valores: ¿qué quiero que sea mi vida?
- Proyecto de vida post-depresión: qué actividades, relaciones, metas

## Autocompasión
Para la autocrítica y la culpa excesivas. "¿Qué le dirías a un amigo que se sintiera así?"`,
    order: 3,
  },
  {
    id: "tdm-consolidacion",
    disorder_id: "tdm",
    phase: "consolidacion",
    title: "Consolidación y prevención de recaídas",
    objectives: [
      "Identificar señales tempranas de recaída",
      "Plan de prevención de recaídas",
      "Afrontar el cierre terapéutico",
      "Referencia a tratamiento de mantenimiento si es recurrente",
    ],
    content: `## Psicoeducación sobre recaídas

La depresión tiende a ser recurrente. El 60% de las personas que tienen un episodio tendrán otro. Esto no es un fracaso: es la naturaleza del trastorno.

"Conocer las señales de alarma es la mejor protección."

## Señales de alarma personalizadas

Con el paciente, identificar sus propias señales tempranas:
- Cambios en el sueño
- Retirada social
- Pensamiento más negativo
- Cambios en el apetito
- Pérdida de interés en actividades

## Plan de acción ante señales de alarma

1. Reconocer: "Esto es el inicio de un episodio. Lo he superado antes."
2. Activar el plan de activación conductual
3. Retomar herramientas: registro de pensamientos, autocuidado
4. Pedir apoyo a personas de confianza
5. Si persiste 1-2 semanas: contactar con terapeuta/médico

## Para depresión recurrente: terapia de mantenimiento
Basada en Mindfulness (MBCT): hay evidencia sólida para prevenir recaídas en personas con 3+ episodios previos.

## Cierre terapéutico
El cierre puede ser difícil si la relación terapéutica ha sido muy significativa. Dedicar tiempo suficiente (2-3 sesiones de cierre). Validar lo logrado. Permitir que el paciente exprese sus emociones sobre el cierre.`,
    order: 4,
  },

  // ── DUELO ─────────────────────────────────────────────────────────────────

  {
    id: "duelo-eval",
    disorder_id: "duelo",
    phase: "evaluacion",
    title: "Evaluación del proceso de duelo",
    objectives: [
      "Explorar la naturaleza de la pérdida",
      "Evaluar el tipo de duelo (normal vs. complicado)",
      "Identificar recursos de apoyo social",
      "Descartar depresión mayor comórbida",
    ],
    content: `## Exploración de la pérdida

**Sobre la pérdida en sí**:
- ¿Qué/a quién has perdido? (no dar por sentado: explorar el tipo de pérdida)
- ¿Cuándo ocurrió?
- ¿Cómo fue? ¿Fue esperado o inesperado?
- ¿Estuviste presente?

**Relación con lo perdido**:
- ¿Cómo era tu relación con [persona/cosa]?
- ¿Qué significaba para ti?
- ¿Había cosas sin resolver entre vosotros?
- ¿Qué es lo que más echas de menos?

**Síntomas actuales**:
- ¿Cómo te sientes? (tristeza, rabia, culpa, alivio, insensibilidad)
- ¿Estás pudiendo hacer tu vida cotidiana?
- ¿Estás durmiendo y comiendo?
- ¿Tienes pensamientos de hacerte daño?

## Señales de duelo complicado (Trastorno de Duelo Prolongado - DSM-5-TR)
- Síntomas de pérdida intensos que persisten >12 meses (>6 meses en niños)
- Incapacidad persistente de aceptar la muerte
- Dificultad para sentir emociones positivas
- Amargura o enfado excesivo
- Sentirse de culpable por sobrevivir
- Dificultad de reinvertir en la vida

## Evaluación del apoyo social
- ¿Cuenta con personas de apoyo?
- ¿Hablan sobre la pérdida o es un tema tabú?
- ¿Ha podido despedirse / participar en rituales de muerte?

## Instrumentos
- **PG-13** (Prolonged Grief Disorder): evaluación del duelo prolongado
- **PHQ-9**: descartar depresión comórbida`,
    order: 1,
  },
  {
    id: "duelo-inicio",
    disorder_id: "duelo",
    phase: "inicio",
    title: "Acompañamiento y psicoeducación sobre el duelo",
    objectives: [
      "Crear un espacio seguro de expresión emocional",
      "Normalizar el proceso de duelo",
      "Presentar modelos de duelo como marco",
      "Identificar tareas del duelo (Worden)",
    ],
    content: `## Lo más importante: acompañar

En las primeras sesiones, la intervención más valiosa es estar presente y sostener. El objetivo no es "hacer que mejore" sino crear un espacio donde la persona pueda sentir lo que siente sin juzgarlo.

Evitar:
- Frases vacías ("Ya pasará", "Fue su hora", "Al menos ya no sufre")
- Precipitar al paciente hacia la resolución
- Llenar el silencio con palabras

## Psicoeducación sobre el duelo

**El duelo no es lineal**
Los modelos de fases (Kübler-Ross) son orientativos, no prescriptivos. El duelo no sigue fases ordenadas. Se puede estar en varias "fases" a la vez o volver atrás.

**El duelo es personal**
No hay un duelo correcto. Algunos lloran mucho; otros no. Algunos necesitan hablar; otros prefieren el silencio. Normalizar la experiencia particular del paciente.

**Las emociones del duelo son todas válidas**
Tristeza, rabia, culpa, alivio, insensibilidad, incluso alegría en momentos. No hay emoción "incorrecta" en el duelo.

## Tareas del duelo (Worden)
Como marco orientativo (no fases prescriptivas):
1. **Aceptar la realidad de la pérdida** (cognitiva y emocionalmente)
2. **Trabajar el dolor del duelo** (no evitarlo)
3. **Adaptarse a un mundo sin el fallecido/la relación**
4. **Encontrar una forma de seguir conectado mientras se emprende una nueva vida**

## Dónde suele estar la persona en las primeras sesiones
Principalmente en las tareas 1 y 2. Respetar el ritmo.`,
    order: 2,
  },
  {
    id: "duelo-nucleo",
    disorder_id: "duelo",
    phase: "nucleo",
    title: "Trabajo central del duelo",
    objectives: [
      "Facilitar el procesamiento emocional de la pérdida",
      "Trabajar asuntos inconclusos",
      "Abordar culpa, rabia y otras emociones complejas",
      "Construir una nueva relación con lo perdido",
    ],
    content: `## Facilitar el procesamiento emocional

El duelo que no se procesa queda "congelado". El trabajo terapéutico es abrir ese espacio de procesamiento.

Técnicas:
- **Exploración emocional**: ¿Qué sientes cuando piensas en [persona]?
- **Silla vacía**: diálogo con la persona perdida. Especialmente útil para asuntos inconclusos.
- **Contar la historia de la pérdida**: repetirla hasta que pierda su carga emocional aguda
- **Carta no enviada**: escribir a la persona todo lo que no se dijo

## Trabajar la culpa del superviviente

Frecuente, especialmente en pérdidas traumáticas o súbitas:
- "Si hubiera llamado ese día..."
- "No estuve ahí cuando más me necesitaba"
- "Debería haber sido yo"

Explorar la culpa con compasión. Distinguir responsabilidad real de culpa depresiva. "¿Hiciste lo mejor que podías con lo que sabías en ese momento?"

## Trabajar la rabia

La rabia en el duelo puede ser:
- Hacia la persona perdida ("¿Cómo me dejó solo/a?")
- Hacia uno mismo
- Hacia el médico, el destino, Dios

Normalizar la rabia como parte del duelo. Darle espacio de expresión (silla vacía, carta).

## Construir la "conexión continuada"
El objetivo del duelo no es olvidar sino encontrar una nueva forma de relacionarse con lo perdido. La persona/relación/era de vida forma parte de quien eres.

"¿Cómo quieres seguir llevando a [persona] contigo?"

## Para el duelo por ruptura
- Validar que la ruptura es una pérdida real y legítima
- Distinguir duelo de la relación y duelo de la persona (no la persona en sí, sino la vida compartida)
- Abordar el proyecto de vida compartido que se ha perdido`,
    order: 3,
  },
  {
    id: "duelo-consolidacion",
    disorder_id: "duelo",
    phase: "consolidacion",
    title: "Reinversión en la vida y cierre",
    objectives: [
      "Reinvestir en nuevas actividades y relaciones",
      "Integrar la pérdida en la narrativa de vida",
      "Construir sentido a partir de la pérdida",
      "Cerrar el proceso terapéutico",
    ],
    content: `## Reinversión en la vida (Tarea 4 de Worden)

La reinversión no significa olvidar ni "pasar página". Significa hacer sitio en la vida para nuevas experiencias, relaciones y proyectos, mientras se mantiene la conexión con lo perdido.

"¿Qué actividades o proyectos te gustaría retomar o empezar?"
"¿Hay relaciones que has descuidado durante el duelo y quieras recuperar?"

## Construcción de sentido

Algunas personas encuentran ayuda en buscar un sentido a la pérdida (no necesariamente religioso o espiritual). Esto no es para todos.

"¿Hay algo que esta pérdida te haya enseñado sobre ti mismo/a, sobre lo que importa?"
"¿Cómo ha cambiado esto tu forma de ver la vida?"

## Ritual de cierre (si es apropiado)
Algunos pacientes se benefician de un ritual simbólico para marcar el fin del duelo activo:
- Visitar el lugar de la pérdida
- Crear un objeto o espacio de recuerdo
- Hacer algo que honre la memoria de la persona
- Escribir una carta final

## Cierre terapéutico
El cierre de la terapia puede evocar emociones del duelo. Es normal. Hablar explícitamente sobre ello.

"¿Cómo te sientes pensando en que esta terapia también va a terminar?"`,
    order: 4,
  },

  // ── PROBLEMAS DE PAREJA ───────────────────────────────────────────────────

  {
    id: "pareja-eval",
    disorder_id: "problemas-pareja",
    phase: "evaluacion",
    title: "Evaluación de los problemas de pareja",
    objectives: [
      "Explorar la historia de la relación y el problema",
      "Identificar patrones de comunicación y conflicto",
      "Valorar motivación de cambio y compromiso con la relación",
      "Descartar violencia de género",
    ],
    content: `## Historia de la relación

"Cuéntame la historia de tu relación desde el principio. ¿Cómo os conocisteis? ¿Cómo era al principio?"

Explorar:
- Años juntos / etapas de la relación
- Lo que les unió inicialmente (valores, atracción, proyectos)
- Cuándo empezaron los problemas y qué los precipitó
- Si han tenido crisis anteriores y cómo las resolvieron

## Patrones de comunicación

**Los 4 jinetes de Gottman** (predictores de ruptura):
1. **Crítica**: atacar la personalidad del otro ("Eres un egoísta")
2. **Desprecio**: superioridad, burla, sarcasmo
3. **Actitud defensiva**: no aceptar responsabilidad, contraatacar
4. **Bloqueo emocional** (stonewalling): silencio, retirada emocional

¿Reconoce alguno de estos patrones?

## Motivación y compromiso

Importante evaluar (individualmente si es posible):
- ¿Quiere seguir en la relación?
- ¿Está en la relación por inercia, miedo o convicción?
- ¿Ha habido infidelidad? ¿Está resuelta?

## ⚠️ Evaluación de violencia de género
Siempre evaluar en sesiones individuales. Si hay violencia o control:
- El objetivo NO es "salvar la pareja"
- El objetivo es la seguridad de la persona
- Aplicar protocolo específico de VG

## Instrumentos
- **DAS** (Dyadic Adjustment Scale)
- **CSI** (Couple Satisfaction Index)
- **GOS** (Gottman Oral History Interview - adaptado)`,
    order: 1,
  },
  {
    id: "pareja-inicio",
    disorder_id: "problemas-pareja",
    phase: "inicio",
    title: "Psicoeducación y comunicación básica",
    objectives: [
      "Psicoeducación sobre los patrones de conflicto de pareja",
      "Habilidades de comunicación asertiva básicas",
      "Identificar las necesidades emocionales de cada miembro",
    ],
    content: `## Psicoeducación sobre los conflictos de pareja

**La circularidad del conflicto**
Los problemas de pareja no son culpa de uno solo: son el resultado de patrones circulares que ambos mantienen.
"Cuando tú... yo hago... y entonces tú..."

Ejemplo típico: Perseguidor-evitador
- Uno busca conexión/discusión → el otro se retira
- La retirada desencadena más búsqueda
- La búsqueda desencadena más retirada

**Los 4 jinetes** (presentar con ejemplos)
Identificar cuáles están presentes en la pareja.

**La diferencia entre crítica y queja**
- Queja: "Me sentí solo/a cuando no viniste a la cena" (conducta específica + sentimiento)
- Crítica: "Nunca apareces cuando te necesito. Eres egoísta" (ataque a la persona)

## Comunicación "yo"
Enseñar la fórmula: "Cuando [situación], me siento [emoción], porque necesito [necesidad]"

Ejemplo: "Cuando llegas tarde sin avisar, me siento preocupada y un poco olvidada, porque necesito saber que puedo contar contigo."

## Necesidades emocionales en la pareja
Explorar (individualmente y luego conjuntamente):
- ¿Qué necesitas de tu pareja que no estás recibiendo?
- ¿Qué crees que necesita tu pareja de ti?`,
    order: 2,
  },
  {
    id: "pareja-nucleo",
    disorder_id: "problemas-pareja",
    phase: "nucleo",
    title: "Trabajo central con la dinámica de pareja",
    objectives: [
      "Transformar patrones de comunicación disfuncionales",
      "Entrenar la puesta de límites personales dentro de la relación",
      "Trabajo emocional: vulnerabilidad y necesidades profundas",
      "Abordar la historia y el bagaje que cada uno trae",
      "Reconstruir la conexión emocional",
    ],
    content: `## Trabajo con el ciclo de conflicto

Mapear el ciclo completo con la pareja:
"¿Qué ocurre primero? ¿Qué hace cada uno? ¿Cómo termina?"

Trabajar la capa más profunda:
- Conducta superficial: "Se pone agresivo/a"
- Emoción secundaria: "Rabia"
- Emoción primaria (más vulnerable): "Miedo a ser abandonado/a", "Vergüenza", "Soledad"
- Necesidad de apego: "Necesito sentirme importante para ti"

El conflicto suele ser una forma torpe de comunicar necesidades de apego.

## Límites personales y autonomía dentro de la pareja

Distinto de trabajar el conflicto: muchas parejas no tienen un problema de comunicación de fondo sino una dificultad para que cada miembro ponga límites claros sin que eso se viva como una amenaza a la relación —ceder sistemáticamente hasta acumular resentimiento, o evitar pedir espacio propio por miedo a la reacción del otro—. Diferenciar con el paciente entre **límites porosos** (dificultad para decir que no, sobreimplicación), **límites rígidos** (distancia excesiva como protección) y **límites sanos** (comunicados con claridad, sostenidos sin necesidad de justificarse en exceso).

Entrenar el guion estructurado **DEAR MAN** (Linehan) para pedir o sostener un límite concreto en una situación real: describir los hechos, expresar la emoción, pedir con claridad, reforzar el beneficio, mantenerse centrado en el tema, mostrar seguridad y estar dispuesto/a a negociar sin ceder en lo innegociable. Ver el protocolo completo en [[limites-personales-dear-man]]. Especialmente relevante cuando la dificultad para poner límites conecta con un patrón de [[apego-ansioso]] (miedo a que pedir espacio propio ponga en riesgo el vínculo).

## Trabajo emocional: vulnerabilidad

Crear espacio para que cada miembro pueda expresar su vulnerabilidad al otro:
"¿Puedes decirle a tu pareja lo que sientes de verdad cuando eso ocurre?"

El terapeuta facilita y protege este momento de vulnerabilidad.

## Historia personal y bagaje familiar

Las dinámicas de pareja están influidas por los modelos de apego aprendidos en la familia de origen:
- "¿Cómo gestionaban el conflicto tus padres?"
- "¿Qué aprendiste sobre el amor en tu familia?"
- Genograma: ver patrones familiares transmitidos

## Reconstrucción de la conexión

Desarrollar "mapas de amor" (Gottman): conocer la vida interna del otro.
Rituales de conexión: momentos cotidianos de conexión intencional.
Admiración y aprecio: entrenar expresar agradecimiento y aprecio.`,
    order: 3,
  },
  {
    id: "pareja-consolidacion",
    disorder_id: "problemas-pareja",
    phase: "consolidacion",
    title: "Consolidación y proyecto común",
    objectives: [
      "Consolidar nuevos patrones de comunicación",
      "Construir o reconstruir el proyecto compartido",
      "Prevención de recaídas en el patrón de conflicto",
    ],
    content: `## Revisión de los cambios

- ¿Qué ha cambiado desde el inicio de la terapia?
- ¿Qué herramientas de comunicación están usando?
- ¿Hay situaciones que siguen siendo difíciles?

## Proyecto compartido

La convivencia necesita un proyecto común explícito:
- ¿Qué queremos que sea nuestra relación?
- ¿Cuáles son nuestros valores compartidos?
- ¿Qué objetivos tenemos juntos a corto, medio y largo plazo?

## Prevención de recaídas

El conflicto en pareja es inevitable. Lo que cambia es cómo se gestiona.
"Plan de reparación": acordar un código o señal para parar una discusión cuando se está escalando y retomar en frío.

## Si se decide la separación

La terapia puede llegar a la conclusión de que la separación es la mejor opción. En ese caso:
- Acompañar el proceso de separación de forma respetuosa
- Derivar individualmente si es necesario
- Si hay hijos, trabajo de "coparentalidad"`,
    order: 4,
  },

  // ── PROBLEMAS FAMILIARES ──────────────────────────────────────────────────

  {
    id: "familia-eval",
    disorder_id: "problemas-familia",
    phase: "evaluacion",
    title: "Evaluación del sistema familiar",
    objectives: [
      "Evaluar la estructura y el ciclo vital de la familia",
      "Identificar quién consulta y la función del 'paciente identificado'",
      "Mapear el sistema mediante genograma: triangulaciones, coaliciones, límites",
      "Evaluar cohesión, flexibilidad y comunicación familiar",
      "Descartar negligencia, maltrato o psicopatología individual subyacente",
    ],
    content: `## Quién consulta y por qué

- ¿Quién pide la cita y quién identifica "el problema"? En perspectiva sistémica, el miembro señalado como problemático (el "paciente identificado") suele expresar una disfunción del sistema completo, no ser su única causa (Minuchin, 1974)
- Recoger el motivo de consulta desde la perspectiva de cada miembro presente — casi nunca coincide
- Situar el problema en el **ciclo vital familiar** (formación de la pareja, crianza de hijos pequeños, hijos adolescentes, salida del hogar, nido vacío — Carter & McGoldrick, 1980): ¿coincide el síntoma con una transición evolutiva no resuelta?

## Estructura familiar (enfoque estructural — Minuchin, 1974)

Evaluar observando la sesión, no solo preguntando:
- **Subsistemas**: parental, conyugal, fraterno — ¿están diferenciados o mezclados?
- **Límites**: ¿claros, difusos (enmarañamiento/fusión) o rígidos (desconexión)?
- **Jerarquía**: ¿quién ejerce la autoridad parental? ¿hay inversión de roles (un hijo parentalizado que cuida o media entre adultos)?
- **Alianzas y coaliciones**: ¿hay un progenitor "aliado" con un hijo en contra del otro progenitor?

## Genograma y patrones transgeneracionales (enfoque de Bowen)

Construir un genograma de al menos 3 generaciones (McGoldrick, Gerson & Petry, 2008) para identificar:
- **Triangulación**: la tensión entre dos miembros se desvía hacia un tercero (con frecuencia un hijo) para estabilizar la relación entre los otros dos
- **Proceso de transmisión multigeneracional**: patrones de relación (distancia, conflicto, fusión) que se repiten de generación en generación
- **Corte emocional**: distanciamiento físico o emocional extremo como forma, poco funcional, de manejar la tensión no resuelta con la familia de origen
- **Nivel de diferenciación del self** de cada progenitor: capacidad de sostener el propio criterio sin fusionarse emocionalmente ni reaccionar de forma automática

## Cohesión y flexibilidad (Modelo Circumplejo — Olson, 2000)

Situar a la familia en dos ejes:
- **Cohesión**: desde desligada (poca conexión emocional) hasta enmarañada (fusión, sin autonomía individual)
- **Flexibilidad**: desde rígida (reglas inamovibles, roles fijos) hasta caótica (ausencia de estructura y roles claros)
El funcionamiento saludable se sitúa en los rangos equilibrados de ambos ejes; los extremos en cualquiera de los dos se asocian a mayor disfunción familiar.

## Comunicación familiar (Satir)

Observar en la propia sesión las posturas comunicacionales de cada miembro: aplacador, acusador, superrazonador, irrelevante, o comunicación congruente. Fijarse en quién habla por quién, quién interrumpe, y las alianzas que se hacen visibles en la sala.

## Descartar

- Maltrato, negligencia o violencia intrafamiliar — si se detecta, protocolo específico con prioridad sobre el trabajo sistémico
- Psicopatología individual no tratada en algún miembro (depresión, TDAH, consumo de sustancias) que esté sobrecargando al sistema
- Impacto evolutivo en los menores presentes en la familia

## Instrumentos
- **FACES-IV** (Family Adaptability and Cohesion Evaluation Scales; Olson, 2000): cohesión y flexibilidad familiar
- **FAD** (Family Assessment Device, McMaster Model; Epstein, Baldwin & Bishop, 1983): resolución de problemas, comunicación, roles, respuesta afectiva, control conductual
- **Genograma familiar**: herramienta central, no solo de evaluación sino terapéutica en sí misma

## Cierre de la evaluación
Devolver una hipótesis sistémica del problema (no individual): cómo la dificultad presentada puede estar cumpliendo una función en el equilibrio del sistema, sin culpabilizar a ningún miembro. Acordar el formato de las sesiones (familia completa, subsistema parental, díadas específicas).`,
    order: 1,
  },
  {
    id: "familia-inicio",
    disorder_id: "problemas-familia",
    phase: "inicio",
    title: "Psicoeducación sistémica y reencuadre",
    objectives: [
      "Psicoeducar sobre la circularidad y la función del síntoma en el sistema",
      "Reencuadrar el problema desde una perspectiva relacional, no individual",
      "Clarificar y reforzar límites y jerarquía parental",
      "Establecer reglas básicas de comunicación dentro de la sesión",
    ],
    content: `## Psicoeducación sistémica

Transmitir con ejemplos concretos de la propia familia (no en abstracto):

**Causalidad circular, no lineal** (Bateson; Watzlawick, Beavin & Jackson, 1967): en un sistema familiar no hay "un culpable" — cada miembro reacciona a las reacciones de los demás en un bucle continuo. "A no causa B; A y B se mantienen mutuamente."

**La función del síntoma** (enfoque estratégico — Haley, 1976; Madanes, 1981): el problema presentado (p. ej. la conducta disruptiva de un hijo) a menudo cumple una función de estabilización del sistema — desviar un conflicto conyugal, mantener unidos a los padres, dar sentido al rol de un cuidador. Esto no implica intencionalidad consciente ni culpa de nadie; es información sobre cómo funciona el sistema, no una acusación.

**Secuencias que mantienen el problema**: identificar junto a la familia la secuencia repetitiva de interacción alrededor del síntoma ("¿qué pasa justo antes? ¿qué hace cada uno? ¿cómo termina, y cómo queda cada uno?"), en lugar de buscar una causa única y lineal.

## Reencuadre (reframing)

Ofrecer una lectura alternativa y no patologizante del problema. Ejemplo: una adolescente que desafía las normas puede reencuadrarse como alguien que "está intentando, de forma torpe, ganar la autonomía que esta familia todavía no le ha dado espacio para ejercer" — sin negar el malestar que genera, pero cambiando el significado atribuido a la conducta.

## Límites y jerarquía parental

Cuando hay enmarañamiento o un hijo parentalizado (que asume el rol de cuidador o mediador de conflictos adultos):
- Psicoeducar sobre la importancia de un subsistema parental unido y diferenciado del subsistema fraterno
- Trabajar activamente para devolver al hijo parentalizado su lugar como hijo (técnica estructural clásica — Minuchin)
- Reforzar la coalición parental: quienes ejercen la crianza deben poder tomar decisiones conjuntas sin que los hijos medien entre ellos

## Reglas de comunicación en sesión

Establecer desde el principio: hablar por uno mismo (evitar "todos pensamos que..."), no interrumpir, dirigirse directamente a la persona en vez de hablar de ella en tercera persona estando presente. El terapeuta puede pedir turnos explícitos y detener secuencias de escalada en el momento en que ocurren.

## Tareas para casa
- Observar y anotar (sin intervenir) una secuencia completa del problema: quién hace qué, y en qué orden
- "Un cambio pequeño": pedir a un miembro que altere levemente su parte habitual de la secuencia (intervención mínima de corte estratégico) y observar qué ocurre en el resto del sistema`,
    order: 2,
  },
  {
    id: "familia-nucleo",
    disorder_id: "problemas-familia",
    phase: "nucleo",
    title: "Reestructuración del sistema y trabajo emocional",
    objectives: [
      "Modificar la estructura familiar disfuncional (límites, jerarquía, subsistemas)",
      "Reducir la triangulación y trabajar la diferenciación del self",
      "Facilitar la expresión emocional directa entre miembros",
      "Intervenir sobre las secuencias que mantienen el síntoma",
    ],
    content: `## Reestructuración del sistema (enfoque estructural — Minuchin)

Técnicas activas dentro de la sesión:
- **Actualización (enactment)**: pedir a la familia que represente en vivo una interacción problemática típica, en lugar de solo hablar de ella, e intervenir en tiempo real sobre el patrón mientras ocurre
- **Marcar límites**: intervenir (verbal o incluso espacialmente en la sala) para interrumpir alianzas o triangulaciones en el momento en que se producen — "Esto es entre vosotros dos como pareja; vuestro hijo no necesita tener una opinión sobre esto"
- **Desequilibrar (unbalancing)**: apoyar temporalmente a un miembro con menos poder en el sistema para modificar una jerarquía disfuncional

## Reducción de la triangulación y diferenciación del self (enfoque de Bowen)

- Ayudar a cada adulto a relacionarse con el otro directamente, sin usar a los hijos como mensajeros, aliados o mediadores
- Trabajar la **diferenciación del self**: la capacidad de mantener la propia posición ("yo pienso, yo siento, yo decido") permaneciendo emocionalmente conectado con la familia, sin fusión ni corte emocional
- **Preguntas circulares** (enfoque de Milán — Selvini Palazzoli, Boscolo, Cecchin & Prata, 1980) para hacer visibles las diferencias de percepción entre miembros: "¿Quién de la familia está más preocupado por esto? ¿Y quién menos? ¿Qué pasaría si mamá dejara de intervenir cuando discutís tú y tu hermano?"

## Intervenciones estratégicas sobre la secuencia (Haley, Madanes)

- Prescribir un cambio pequeño y concreto en la secuencia habitual del síntoma (p. ej. cambiar quién pone los límites, o el momento/lugar donde suele estallar el conflicto)
- **Prescripción del síntoma** (uso selectivo y con precaución clínica): en casos concretos, pedir que el síntoma ocurra de forma deliberada y controlada puede romper la función involuntaria que cumplía dentro del sistema
- Tareas paradójicas: técnica reservada a terapeutas con formación específica en el enfoque estratégico; usar con prudencia y solo cuando esté clínicamente justificado

## Trabajo emocional directo (Terapia Familiar Centrada en las Emociones — Johnson y cols.; Terapia Familiar Basada en el Apego — Diamond, Diamond & Levy, 2014)

- Facilitar que cada miembro exprese directamente a otro las emociones primarias (miedo, tristeza, necesidad de conexión) que suelen quedar ocultas detrás de emociones secundarias más visibles (rabia, desafío, retraimiento)
- Especialmente indicado cuando hay ruptura de confianza entre padres e hijos adolescentes: recrear en sesión, de forma guiada, una conversación reparadora entre ambos

## Programas manualizados con evidencia específica

Para familias con adolescentes con conducta disruptiva, consumo de sustancias o conducta delictiva, considerar derivar o formarse en modelos con ensayos controlados propios:
- **Terapia Familiar Funcional** (FFT — Alexander & Parsons, 1973; Sexton & Alexander, 2003)
- **Terapia Multisistémica** (MST — Henggeler et al., 1998)
Ambos muestran reducción de reincidencia y mejora del funcionamiento familiar en revisiones sistemáticas, con protocolos estructurados por fases.

## Referencias clave de esta fase
- Minuchin, S. (1974). *Families and Family Therapy.*
- Bowen, M. (1978). *Family Therapy in Clinical Practice.*
- Haley, J. (1976). *Problem-Solving Therapy.*
- Selvini Palazzoli, M., Boscolo, L., Cecchin, G., & Prata, G. (1980). *Hypothesizing—circularity—neutrality: Three guidelines for the conductor of the session.*
- Diamond, G. S., Diamond, G. M., & Levy, S. A. (2014). *Attachment-Based Family Therapy for Depressed and Suicidal Adolescents.*`,
    order: 3,
  },
  {
    id: "familia-consolidacion",
    disorder_id: "problemas-familia",
    phase: "consolidacion",
    title: "Consolidación y autonomía del sistema",
    objectives: [
      "Consolidar la nueva estructura y los patrones de comunicación",
      "Reforzar la autonomía del sistema familiar sin el terapeuta",
      "Plan de prevención de recaídas ante nuevas transiciones del ciclo vital",
      "Cierre del proceso terapéutico",
    ],
    content: `## Revisión de cambios estructurales

- ¿Cómo ha cambiado la jerarquía y los límites desde el inicio del proceso?
- ¿Se mantiene la coalición parental? ¿Ha disminuido la triangulación de los hijos?
- ¿Cómo describe cada miembro la relación con los demás ahora, comparado con el inicio?

## Anticipar nuevas transiciones del ciclo vital familiar

Las familias son especialmente vulnerables a la reaparición de síntomas en los puntos de transición evolutiva (Carter & McGoldrick, 1980): nacimiento de un hijo, entrada en la adolescencia, salida del hogar, jubilación, enfermedad o duelo. Psicoeducar sobre esto para normalizar que puedan necesitar apoyo puntual en el futuro, sin que eso signifique que el proceso actual haya fracasado.

## Plan de prevención de recaídas

- Identificar las señales tempranas propias de esta familia: reaparición de triangulaciones, un progenitor "solo" frente al otro, volver a hablarse a través de un hijo, escaladas de conflicto sin resolución
- Acordar qué hará la familia si detecta estas señales: quién lo nombra, cómo se habla de ello, cuándo pedir ayuda de nuevo

## Autonomía del sistema

Espaciar progresivamente las sesiones (de semanal a quincenal, luego mensual) para que la familia practique sostener los cambios sin el andamiaje del terapeuta presente en cada interacción.

## Cierre terapéutico

Sesión de cierre con todos los miembros presentes: reconocer el trabajo realizado por cada uno, explicitar los cambios observados, y dejar espacio para que cada miembro exprese qué se lleva del proceso. Ofrecer disponibilidad para sesiones de seguimiento puntuales ante futuras transiciones vitales.`,
    order: 4,
  },

  // ── AUTOESTIMA ────────────────────────────────────────────────────────────

  {
    id: "autoestima-eval",
    disorder_id: "autoestima",
    phase: "evaluacion",
    title: "Evaluación de la autoestima",
    objectives: [
      "Explorar el origen y la historia de la baja autoestima",
      "Identificar creencias nucleares y reglas de vida",
      "Evaluar áreas de impacto",
      "Descartar trastorno depresivo comórbido",
    ],
    content: `## Historia de la autoestima

"¿Cuándo recuerdas por primera vez no sentirte suficiente?"
"¿Cómo eras en la infancia/adolescencia? ¿Cómo te veías?"
"¿Qué mensajes recibiste sobre tu valor en tu familia? ¿En el colegio?"

Explorar:
- Experiencias tempranas de crítica, rechazo, humillación, abandono
- Logros y momentos de valía que han sido descartados
- Modelos de apego (padres críticos, exigentes, negligentes)

## Creencias nucleares sobre uno mismo

Las creencias nucleares son el núcleo de la baja autoestima:
- "Soy inútil / incompetente"
- "Soy un fracasado/a"
- "No merezco que me quieran"
- "Soy inferior a los demás"
- "Soy una carga"

Identificar con el paciente sus creencias específicas.

## Reglas de vida (compensatorias)

Las personas con baja autoestima desarrollan reglas para "gestionar" sus creencias nucleares:
- "Si soy perfecto/a, nadie verá que no valgo"
- "Si no pido nada, nadie se irá"
- "Si siempre complazo, me aceptarán"
- "Si me machaco primero, los demás no pueden hacerme daño"

## Áreas de impacto
- Relaciones (sumisión, evitación, celos)
- Trabajo (perfeccionismo, miedo al fracaso, bloqueo)
- Ocio (no se permite disfrutar)
- Autocuidado (descuido del propio cuerpo y necesidades)

## Instrumentos
- **RSE** (Rosenberg Self-Esteem Scale)
- **LSAS** si hay componente social
- **PHQ-9** para descartar depresión`,
    order: 1,
  },
  {
    id: "autoestima-inicio",
    disorder_id: "autoestima",
    phase: "inicio",
    title: "Psicoeducación y primeras intervenciones",
    objectives: [
      "Explicar el modelo cognitivo de la autoestima",
      "Identificar el crítico interno",
      "Primeras intervenciones de autocompasión",
      "Establecer rapport y confianza terapéutica",
    ],
    content: `## Psicoeducación sobre la baja autoestima

**La autoestima se construye**
No nacemos con baja autoestima: se forma a través de las experiencias tempranas y los mensajes que recibimos. Lo que se aprendió puede modificarse.

**El crítico interno**
La voz interna negativa es una especie de "protector" que intentó en su día adaptarse a las circunstancias (crítica parental, acoso, fracasos). El problema es que sigue operando incluso cuando ya no es útil.

"¿Cómo sería esa voz si fuera una persona? ¿Qué aspecto tendría? ¿Qué te dice exactamente?"

Dar nombre/identidad al crítico puede ayudar a crear distancia.

## La diferencia entre autocrítica y autocompasión

- **Autocrítica**: "Soy idiota. ¿Cómo pude cometer ese error?"
- **Autocompasión**: "Cometí un error. Es humano. ¿Qué puedo aprender de esto?"

La autocompasión NO es excusa ni autoindulgencia. Es una perspectiva más realista y equilibrada.

## Primeras intervenciones

**Diario de logros y cualidades**
Cada día: escribir 3 cosas que has hecho bien o que te gustan de ti. Por pequeñas que sean.
Objetivo: entrenar el cerebro a notar lo positivo (contra el sesgo de negatividad).

**Pausa de autocompasión**
Ante momentos de autocrítica: parar, reconocer el sufrimiento, recordar la humanidad compartida, poner la mano en el corazón.`,
    order: 2,
  },
  {
    id: "autoestima-nucleo",
    disorder_id: "autoestima",
    phase: "nucleo",
    title: "Trabajo central con las creencias nucleares",
    objectives: [
      "Cuestionar y modificar creencias nucleares negativas",
      "Trabajo con el crítico interno (silla vacía)",
      "Construir una autoestima basada en valores, no en logros",
      "Trabajo con la historia: origen de las creencias",
    ],
    content: `## Trabajo con creencias nucleares

Las creencias nucleares son el objetivo central del trabajo con la autoestima.

**Técnica del continuo**
En lugar de pensar "soy inútil/capaz" (todo o nada):
- Dibuja una línea de 0 (completamente inútil) a 100 (completamente capaz)
- "¿Dónde te pondrías tú?" → Suelen ponerse muy bajo
- "¿Cómo se llamaría alguien en el 0?" (Einstein no, hay que pensarlo bien)
- "¿Y en el 100?"
- "Con toda honestidad, si eres un 8, ¿sería más preciso que 0?"

**Registro histórico de la creencia**
Hacer una línea de vida de evidencias:
- Evidencias que APOYAN la creencia (las que el paciente ya ve)
- Evidencias que la CONTRADICEN (las que el paciente descarta/minimiza)

Trabajar el descarte de evidencias positivas.

## Trabajo con el crítico interno (silla vacía)

Técnica gestáltica en dos sillas:
- Silla A: el crítico interno (habla con dureza al paciente)
- Silla B: la parte herida que recibe las críticas

El terapeuta trabaja para que la parte herida pueda:
1. Expresar cómo se siente siendo criticada
2. Poner límites al crítico
3. El crítico eventualmente se flexibiliza y desarrolla más compasión

## Autoestima basada en valores

La trampa de la autoestima basada en logros y aprobación externa:
"Me valgo si... soy perfecto/me quieren todos/tengo éxito"

Esta autoestima es frágil y condicional.

Alternativa: autoestima basada en valores (quién quiero ser, cómo trato a los demás, qué defiendo). Esta es estable independientemente de los logros externos.

## Trabajo con la historia

Si la baja autoestima tiene raíces profundas en experiencias de la infancia:
- Visualización: el adulto de hoy visita al niño/a que era
- Silla vacía con figuras parentales críticas
- Trabajo de reparentalización`,
    order: 3,
  },
  {
    id: "autoestima-consolidacion",
    disorder_id: "autoestima",
    phase: "consolidacion",
    title: "Consolidación de la nueva imagen de uno mismo",
    objectives: [
      "Consolidar la nueva narrativa de identidad",
      "Desarrollar habilidades asertivas y de límites",
      "Plan de mantenimiento",
    ],
    content: `## Nueva narrativa de identidad

Al final del proceso, el paciente debe tener una imagen de sí mismo más completa y equilibrada.

"¿Cómo te describirías ahora en comparación con cuando empezamos?"
"¿Qué partes de ti has descubierto o rescatado en este proceso?"

Construcción de una "declaración de identidad" más compasiva y realista.

## Asertividad y límites

La baja autoestima suele ir ligada a dificultad para poner límites y expresar necesidades:
- Entrenar expresión de necesidades: "Necesito..."
- Práctica de decir "no" de forma asertiva
- Reducir comportamientos de complacencia excesiva

## Mantenimiento

La autoestima es como un músculo: requiere mantenimiento.
- Continuar con el diario de logros/cualidades
- Practicar autocompasión cotidianamente
- Notar cuándo aparece el crítico interno y responderle con compasión

## Señales de recaída
- Volver a descalificar logros
- Aumento de la autocrítica
- Regresión a conductas de complacencia o evitación

En esos momentos: retomar herramientas, no castigarse por la recaída.`,
    order: 4,
  },

  // ── TEORÍA DEL APEGO ──────────────────────────────────────────────────────

  {
    id: "apego-teoria-eval",
    disorder_id: "apego-teoria",
    phase: "evaluacion",
    title: "Evaluación del estilo de apego",
    objectives: [
      "Explorar la historia de vinculación temprana con las figuras de apego primarias",
      "Evaluar el estilo de apego actual en las relaciones adultas",
      "Situar el estilo de apego como marco transversal de formulación de caso",
    ],
    content: `## Historia de vinculación temprana

Explorar, sin patologizar a los cuidadores (la exploración busca comprensión, no culpabilización):
- ¿Quiénes fueron las figuras de apego primarias? ¿Hubo estabilidad o cambios frecuentes de cuidador?
- ¿Cómo describiría la disponibilidad emocional de sus cuidadores? ¿Consistente, inconsistente, ausente, intrusiva?
- ¿Qué ocurría cuando de niño/a estaba angustiado/a? ¿Encontraba consuelo disponible?
- ¿Hubo separaciones tempranas significativas, pérdidas, o cambios de cuidador principal?
- ¿Cómo se manejaban las emociones en casa? ¿Se permitía y validaba su expresión, o se desalentaba?

## Manifestaciones en las relaciones adultas actuales

- ¿Cómo se siente con la cercanía emocional? ¿Cómoda/o, o le genera incomodidad/necesidad de espacio?
- ¿Le preocupa con frecuencia que le abandonen o que dejen de quererle?
- ¿Le resulta fácil o difícil depender de otras personas, o que otras personas dependan de él/ella?
- ¿Cómo describiría su patrón en relaciones de pareja pasadas? ¿Hay un patrón que se repite?
- ¿Cómo reacciona ante el conflicto en una relación cercana: se acerca, se aleja, ambas cosas de forma alternante?

## Instrumentos
- **ECR-R** (Experiences in Close Relationships-Revised; Fraley, Waller & Brennan, 2000): mide dos dimensiones continuas — ansiedad de apego y evitación de apego — más útil clínicamente que una clasificación categórica rígida
- **ASQ** (Attachment Style Questionnaire; Feeney, Noller & Hanrahan, 1994)
- **AAI** (Adult Attachment Interview; Main, Kaplan & Cassidy, 1985): entrevista semiestructurada en profundidad que clasifica el estado mental respecto al apego (autónomo/seguro, desestimador, preocupado, no resuelto/desorganizado) según la *coherencia narrativa* del relato, no solo su contenido — requiere formación específica para su codificación

## Formulación de caso
El estilo de apego no se evalúa para "etiquetar" al paciente, sino para entender el origen y la función de patrones relacionales que pueden estar manteniendo el problema por el que consulta (ansiedad, problemas de pareja, baja autoestima). Compartir la hipótesis de forma tentativa y colaborativa.`,
    order: 1,
  },
  {
    id: "apego-teoria-inicio",
    disorder_id: "apego-teoria",
    phase: "inicio",
    title: "Psicoeducación: la teoría del apego",
    objectives: [
      "Explicar el sistema de apego y su función (Bowlby)",
      "Presentar la Situación Extraña y los estilos de apego infantil (Ainsworth, Main & Solomon)",
      "Introducir el concepto de modelos internos de trabajo",
    ],
    content: `## El sistema de apego (Bowlby, 1969)

El apego es un sistema conductual innato, no aprendido desde cero: todo bebé humano nace programado para buscar proximidad con una figura de cuidado ante el peligro o el malestar. El cuidador funciona como:
- **Base segura**: desde la que explorar el mundo con confianza
- **Refugio seguro**: al que volver cuando aparece el miedo o el malestar

Cuando este sistema funciona bien, el niño puede alternar libremente entre explorar y buscar proximidad según la necesite. Cuando la disponibilidad del cuidador es inconsistente, rechazante o impredecible, el niño desarrolla estrategias adaptativas (pero costosas a largo plazo) para gestionar esa incertidumbre.

## La Situación Extraña (Ainsworth, Blehar, Waters & Wall, 1978)

Procedimiento experimental: breves separaciones y reencuentros entre el bebé y su cuidador en un entorno desconocido, observando la reacción del bebé al reencuentro (no a la separación, que es angustiante para casi todos). Se identificaron tres patrones, y más tarde un cuarto:

- **Seguro** (~60-65%): busca activamente al cuidador al reencuentro, se deja consolar, y vuelve a explorar. El cuidador ha sido, en conjunto, disponible y sensible a las señales del bebé.
- **Ansioso-ambivalente / resistente** (~10%): muy angustiado durante la separación, pero al reencuentro muestra una mezcla de búsqueda de contacto y resistencia/enfado — le cuesta calmarse del todo. Asociado a disponibilidad *inconsistente* del cuidador.
- **Evitativo** (~15-20%): aparentemente no se angustia, ignora o evita activamente al cuidador en el reencuentro. Sin embargo, medidas fisiológicas (cortisol, frecuencia cardíaca) muestran que sí hay activación de estrés — la evitación es una estrategia de afrontamiento, no ausencia real de malestar. Asociado a rechazo o desaliento sistemático de la búsqueda de consuelo.
- **Desorganizado** (Main & Solomon, 1986) (~15%, mucho mayor en muestras de maltrato o cuidadores con trauma no resuelto): conductas contradictorias, congeladas, desorientadas ante el cuidador — no hay una estrategia coherente frente al estrés, porque el propio cuidador es fuente de miedo además de ser la única fuente posible de consuelo ("miedo sin solución").

## Modelos internos de trabajo (Bowlby)

Estas experiencias tempranas y repetidas se internalizan como expectativas generales — no conscientes, no verbalizadas al inicio — sobre dos preguntas centrales:
- **¿Soy digno/a de amor y cuidado?** (modelo de uno mismo)
- **¿Son las otras personas fiables y estarán disponibles cuando las necesite?** (modelo de los demás)

Estas expectativas se convierten en una plantilla, un mapa relacional, que la persona aplicará (a menudo sin darse cuenta) a sus relaciones futuras — incluida la relación terapéutica.

## Tarea para casa
Pedir al paciente que escriba, sin censura, recuerdos concretos (no generalidades) de momentos de la infancia en que necesitó consuelo o ayuda, y qué ocurrió. Esta narrativa se retomará en la fase central.`,
    order: 2,
  },
  {
    id: "apego-teoria-nucleo",
    disorder_id: "apego-teoria",
    phase: "nucleo",
    title: "De la infancia a la adultez: los estilos de apego adulto",
    objectives: [
      "Explicar la continuidad (parcial) del apego a lo largo del ciclo vital",
      "Presentar el modelo de cuatro categorías de apego adulto (Bartholomew & Horowitz)",
      "Explicar las estrategias de hiperactivación y desactivación (Mikulincer & Shaver)",
      "Situar el apego desorganizado en la vida adulta",
    ],
    content: `## Continuidad del apego a través del ciclo vital

El metaanálisis de Fraley (2002) encuentra una correlación moderada (~.39) entre el apego evaluado en la infancia y el apego evaluado en la adultez: ni hay un determinismo total ("lo que pasó en la infancia me condena"), ni tampoco independencia. Experiencias relacionales posteriores —relaciones reparadoras, terapia, rupturas significativas, duelo no resuelto— pueden modificar sustancialmente el estilo con el que una persona llega a la vida adulta.

## El modelo de cuatro categorías en adultos (Bartholomew & Horowitz, 1991)

Cruzando dos dimensiones —modelo de uno mismo (positivo/negativo) y modelo de los demás (positivo/negativo)— se obtienen cuatro estilos:

- **Seguro** (self+ / other+): cómodo tanto con la intimidad como con la autonomía; confía en que puede depender de otros y en que otros pueden depender de él/ella
- **Preocupado / ansioso** (self- / other+): busca aprobación y cercanía de forma intensa; ve a los demás como potencialmente disponibles pero teme no ser suficiente para retenerlos
- **Evitativo-desdeñoso** (self+ / other-): autosuficiencia compulsiva; minimiza conscientemente la importancia de las relaciones cercanas como forma de protegerse
- **Evitativo-temeroso** (self- / other-): desea la cercanía pero desconfía profundamente y teme el rechazo — patrón de aproximación-evitación, quiere acercarse y a la vez necesita protegerse de acercarse

Correspondencia aproximada con los estilos infantiles: seguro↔seguro, preocupado↔ansioso-ambivalente, desdeñoso↔evitativo, temeroso↔desorganizado.

## Estrategias de regulación: hiperactivación vs. desactivación (Mikulincer & Shaver, 2007)

Cuando la estrategia primaria del sistema de apego —buscar proximidad y confiar en obtener una respuesta— no ha funcionado de forma fiable, se desarrollan estrategias secundarias:

- **Hiperactivación** (típica del apego ansioso): amplificar las señales de necesidad y malestar para maximizar la probabilidad de obtener respuesta del otro — vigilancia constante, protesta activa, rumiación relacional
- **Desactivación** (típica del apego evitativo): suprimir las señales de necesidad, minimizar conscientemente la importancia del vínculo, redirigir la atención hacia la autosuficiencia y otros focos (trabajo, logros, independencia)

Ambas estrategias tuvieron sentido adaptativo en su contexto de origen — no son "defectos de carácter", son soluciones aprendidas ante una disponibilidad poco fiable.

## El apego desorganizado en la adultez

En el AAI se corresponde con la categoría "no resuelto/desorganizado" (unresolved/disorganized), frecuentemente ligada a experiencias de trauma, maltrato o pérdidas no procesadas narrativamente. En la vida adulta puede manifestarse como una oscilación impredecible entre la búsqueda intensa de cercanía y el rechazo o la huida repentina, junto con mayor dificultad para autorregularse dentro de las relaciones íntimas. Con frecuencia coexiste con síntomas disociativos o con un TEPT complejo, y merece especial atención al riesgo de retraumatización dentro del propio proceso terapéutico.`,
    order: 3,
  },
  {
    id: "apego-teoria-consolidacion",
    disorder_id: "apego-teoria",
    phase: "consolidacion",
    title: "Hacia el apego seguro ganado",
    objectives: [
      "Psicoeducar sobre la posibilidad de cambio del estilo de apego en la adultez",
      "Trabajar la función reflexiva como mecanismo de cambio",
      "Consolidar la relación terapéutica y otras relaciones como base segura",
    ],
    content: `## Apego seguro ganado (earned secure attachment)

Pearson, Cohn, Cowan & Cowan (1994) mostraron, mediante el AAI, que adultos con historias tempranas objetivamente difíciles pueden clasificarse como "autónomos/seguros" si han logrado procesar y dar un sentido narrativo *coherente* a esa historia. El factor determinante no es que la infancia haya sido ideal, sino la coherencia con la que la persona puede pensar y hablar sobre ella — integrando tanto lo positivo como lo doloroso sin negación ni desbordamiento.

Este es un mensaje central para transmitir al paciente: el objetivo no es "borrar" la historia de apego temprana, sino poder darle sentido de una forma que ya no dicte automáticamente el presente.

## Función reflexiva / mentalización (Fonagy & Target)

La capacidad de pensar sobre los propios estados mentales y los de los demás —entender que las conductas (propias y ajenas) están motivadas por pensamientos, sentimientos e intenciones, no solo por hechos observables— es el mecanismo que permite "romper el molde" del patrón aprendido. Fomentar esta capacidad a lo largo de la terapia (preguntas como "¿qué crees que sentía tu madre en ese momento?", "¿qué crees que pasaba por tu mente cuando reaccionaste así?") es en sí mismo un ingrediente activo del cambio.

## El vínculo terapéutico como base segura

La relación terapéutica puede funcionar como una experiencia relacional correctiva: consistente, disponible, no punitiva ante la expresión de necesidad — un contexto real (no solo hablado) donde practicar una forma distinta de vincularse. Prestar atención a las rupturas y reparaciones dentro de la propia relación terapéutica, ya que son datos clínicos valiosos sobre el estilo de apego del paciente en tiempo real.

## Relaciones reparadoras fuera de terapia

La investigación sobre resiliencia muestra de forma consistente que una sola relación significativa, estable y disponible —una amistad, una pareja segura, un mentor— puede modificar sustancialmente la trayectoria relacional de una persona. Ayudar al paciente a identificar y cultivar activamente este tipo de vínculos fuera de la consulta.

## Referencias clave de esta categoría
- Bowlby, J. (1969/1982). *Attachment and Loss, Vol. 1: Attachment.*
- Ainsworth, M. D. S., Blehar, M. C., Waters, E., & Wall, S. (1978). *Patterns of Attachment.*
- Main, M., & Solomon, J. (1986). *Discovery of a new, insecure-disorganized/disoriented attachment pattern.*
- Bartholomew, K., & Horowitz, L. M. (1991). *Attachment styles among young adults: A test of a four-category model.*
- Mikulincer, M., & Shaver, P. R. (2007). *Attachment in Adulthood: Structure, Dynamics, and Change.*
- Pearson, J. L., Cohn, D. A., Cowan, P. A., & Cowan, C. P. (1994). *Earned- and continuous-security in adult attachment.*
- Fraley, R. C. (2002). *Attachment stability from infancy to adulthood: Meta-analysis and dynamic modeling.*`,
    order: 4,
  },

  // ── APEGO ANSIOSO ─────────────────────────────────────────────────────────

  {
    id: "apego-ansioso-eval",
    disorder_id: "apego-ansioso",
    phase: "evaluacion",
    title: "Evaluación del patrón de apego ansioso",
    objectives: [
      "Identificar manifestaciones del apego ansioso en la historia relacional",
      "Evaluar el grado de activación del sistema de apego en relaciones actuales",
      "Explorar comorbilidad y descartar otros cuadros",
    ],
    content: `## Historia de vinculación

Explorar la crianza buscando específicamente **disponibilidad inconsistente**: cuidadores que a veces estaban atentos y disponibles, y otras veces ausentes, sobrepasados o absortos en sus propios problemas (no necesariamente negligencia severa — la inconsistencia puede ser sutil). Este patrón se asocia en la literatura al desarrollo del apego ansioso-ambivalente infantil (Ainsworth et al., 1978).

## Manifestaciones a explorar en la vida adulta

- Necesidad frecuente de reaseguración explícita en la pareja o en relaciones cercanas ("¿me quieres?", "¿seguro que no estás enfadado/a?")
- Hipervigilancia a señales de distancia o desinterés del otro — interpretar la neutralidad o el silencio como rechazo
- Dificultad marcada para estar solo/a o para tolerar la distancia física/emocional temporal
- Rumiación relacional intensa tras conflictos, silencios o distanciamientos percibidos
- Historia repetida de relaciones con personas evitativas o poco disponibles

## Instrumentos
- **ECR-R**: subescala de ansiedad de apego
- **ASQ** (Attachment Style Questionnaire)

## Descartar / explorar comorbilidad
Alta frecuencia de solapamiento con TAG (revisar guía de [[apego-teoria]] y de [[tag]]), con dependencia emocional y, en su forma más marcada, con rasgos del Trastorno de Personalidad Dependiente o Límite — evaluar la rigidez y generalización del patrón más allá del ámbito estrictamente relacional.`,
    order: 1,
  },
  {
    id: "apego-ansioso-inicio",
    disorder_id: "apego-ansioso",
    phase: "inicio",
    title: "Psicoeducación: la estrategia de hiperactivación",
    objectives: [
      "Explicar el mecanismo de hiperactivación del sistema de apego",
      "Reencuadrar el patrón como estrategia aprendida, no como rasgo de carácter",
      "Introducir el autorregistro de activación del apego",
    ],
    content: `## Psicoeducación: la estrategia de hiperactivación

Cuando de niño/a la disponibilidad del cuidador fue inconsistente —a veces respondía, a veces no, de forma impredecible— el sistema de apego "aprendió" que había que amplificar la señal de necesidad para tener alguna posibilidad de obtener respuesta (Mikulincer & Shaver, 2007). Fue una estrategia adaptativa en su origen: en un entorno de disponibilidad incierta, insistir más aumentaba las probabilidades de ser atendido.

## El refuerzo intermitente

Principio conductual clave para entender por qué este patrón es tan difícil de modificar: cuando la respuesta del cuidador (o, de adulto, de la pareja) es impredecible —a veces sí, a veces no— el vínculo resultante es psicológicamente **más potente y resistente a la extinción** que uno con respuesta constante. Es el mismo mecanismo que sostiene la persistencia en las máquinas tragaperras. Esto explica por qué cuesta tanto "soltar" relaciones inestables: el sistema ha aprendido que a veces sí funciona insistir, y esa incertidumbre mantiene enganchada la búsqueda.

## Reencuadre

"No eres una persona 'demasiado necesitada' o 'dramática'. Aprendiste, en un contexto real, que tenías que esforzarte activamente para conseguir la atención que necesitabas. Eso tuvo sentido entonces. El problema es que ahora se activa incluso cuando no hace falta."

## Primer registro
Autorregistro de activación del apego: *situación* (distancia, silencio de la pareja, tardanza en responder mensajes, etc.) — *pensamiento automático* — *intensidad de la urgencia de contactar o comprobar* (0-100) — *qué hizo*. Este registro será la base del trabajo en la fase central.`,
    order: 2,
  },
  {
    id: "apego-ansioso-nucleo",
    disorder_id: "apego-ansioso",
    phase: "nucleo",
    title: "Tolerancia a la distancia y regulación de la búsqueda",
    objectives: [
      "Identificar y modificar conductas de protesta",
      "Trabajar la tolerancia gradual a la distancia e incertidumbre relacional",
      "Reestructurar interpretaciones automáticas de abandono",
      "Fortalecer la autoestima y la regulación emocional independiente de la validación externa",
    ],
    content: `## Conductas de protesta (protest behavior)

Levine & Heller (2010) describen las conductas de protesta típicas del apego ansioso activado: llamadas o mensajes repetidos, el silencio como forma de castigo, provocar celos deliberadamente, amenazar con terminar la relación para comprobar el nivel de compromiso del otro. Identificar junto al paciente cuáles usa y su función real: intentar restaurar, de forma torpe, la sensación de proximidad y seguridad perdida.

## Tolerancia a la distancia relacional

Trabajo gradual, con la misma lógica que una exposición: tolerar intervalos cada vez mayores sin buscar contacto o reaseguración (empezando por intervalos breves y de bajo coste), registrando la ansiedad anticipada frente a la ansiedad real experimentada, y observando de forma sistemática que casi siempre desciende sin necesidad de actuar sobre ella.

## Reestructuración de interpretaciones automáticas

Cuestionar específicamente la lectura automática "silencio = abandono / desinterés": generar, junto al paciente, interpretaciones alternativas igualmente plausibles ("puede estar ocupado/a", "puede necesitar un momento para sí mismo/a sin que signifique nada sobre la relación").

## Autoestima y validación interna

El apego ansioso suele apoyarse en la validación externa constante para regular la propia valía. Trabajar en paralelo con clarificación de valores y con la técnica de [[definicion-por-partes]] para reducir la dependencia exclusiva de la aprobación del otro como fuente de seguridad.

## El patrón de atracción hacia el apego evitativo

Explorar con el paciente por qué, con frecuencia, las personas con apego ansioso se sienten atraídas por personas evitativas: la intermitencia y la dificultad de acceso mantienen el sistema de apego más activado (mayor "enganche"), mientras que la disponibilidad estable de una persona segura puede sentirse, paradójicamente, "poco intensa" o "aburrida" al principio, precisamente por no reactivar el patrón conocido. Ver también la guía de [[apego-dinamicas]].`,
    order: 3,
  },
  {
    id: "apego-ansioso-consolidacion",
    disorder_id: "apego-ansioso",
    phase: "consolidacion",
    title: "Consolidación: sostener la seguridad ganada",
    objectives: [
      "Consolidar las herramientas de autorregulación y tolerancia a la distancia",
      "Favorecer el reconocimiento y la elección de vínculos seguros",
      "Prevención de recaída en el patrón de hiperactivación",
    ],
    content: `## Revisión de cambios

¿Cómo ha cambiado la necesidad de reaseguración constante? ¿Tolera mejor la distancia y la incertidumbre relacional? ¿Ha logrado modificar las conductas de protesta identificadas en la fase central?

## Elegir y sostener vínculos seguros

Psicoeducar de forma explícita sobre algo contraintuitivo: un vínculo seguro puede sentirse inicialmente "poco intenso" precisamente porque no reactiva el sistema de alarma habitual. Normalizar esa sensación de "calma extraña" como una señal de progreso, no como una señal de que el vínculo no importa o de desinterés del otro.

## Señales de alarma de vuelta al patrón

Aumento de la necesidad de comprobación y reaseguración, vuelta a interpretaciones catastrofistas del silencio, tendencia a elegir de nuevo parejas con disponibilidad inconsistente.

## Cierre

Reforzar que el cambio de estilo de apego es gradual y no lineal; la seguridad "ganada" se construye con la repetición sostenida de experiencias relacionales distintas, tanto dentro como fuera de terapia — no con una única comprensión intelectual del patrón.`,
    order: 4,
  },

  // ── APEGO EVITATIVO ───────────────────────────────────────────────────────

  {
    id: "apego-evitativo-eval",
    disorder_id: "apego-evitativo",
    phase: "evaluacion",
    title: "Evaluación del patrón de apego evitativo",
    objectives: [
      "Identificar manifestaciones del apego evitativo en la historia relacional",
      "Evaluar el grado de desactivación de las necesidades de vinculación",
      "Explorar el deseo de conexión subyacente, habitualmente enmascarado",
    ],
    content: `## Historia de vinculación

Explorar la crianza buscando específicamente **rechazo o desaliento de la expresión de necesidad emocional**: mensajes como "no llores", "sé fuerte", poco contacto físico o consuelo activo tras el malestar, valoración explícita de la independencia precoz. Este patrón se asocia en la literatura al desarrollo del apego evitativo infantil (Ainsworth et al., 1978).

## Manifestaciones a explorar en la vida adulta

- Incomodidad marcada con la cercanía emocional o física sostenida en el tiempo
- Preferencia sistemática por la independencia incluso cuando genera un coste relacional evidente
- Dificultad para pedir ayuda o para expresar necesidad de forma directa
- Minimización habitual de conflictos o del propio malestar ("no es para tanto", "no necesito hablar de esto")
- Historia de relaciones cortas, terminadas justo cuando aumentaba la intimidad, o sostenidas a base de mantener distancia emocional

## Instrumentos
- **ECR-R**: subescala de evitación de apego
- **ASQ**

## Explorar el deseo de conexión subyacente
Punto clave de la evaluación: en la gran mayoría de los casos, la desactivación enmascara un deseo de conexión activo pero suprimido (no ausencia genuina de interés). Explorar con cuidado, sin forzar, si el paciente reconoce este deseo cuando se le pregunta de forma indirecta (p. ej. a través de la fantasía o de momentos puntuales de añoranza).`,
    order: 1,
  },
  {
    id: "apego-evitativo-inicio",
    disorder_id: "apego-evitativo",
    phase: "inicio",
    title: "Psicoeducación: la estrategia de desactivación",
    objectives: [
      "Explicar el mecanismo de desactivación del sistema de apego",
      "Mostrar el coste fisiológico oculto de la desactivación",
      "Reencuadrar el patrón como estrategia aprendida de protección",
    ],
    content: `## Psicoeducación: la estrategia de desactivación

Cuando de niño/a buscar consuelo no obtenía respuesta, o incluso generaba rechazo o burla, el sistema de apego "aprendió" a desactivarse: dejar de expresar la necesidad reduce el riesgo de un nuevo rechazo (Mikulincer & Shaver, 2007). Al igual que la hiperactivación en el apego ansioso, es una estrategia adaptativa en su origen, no un defecto de carácter ni una elección deliberada de "no querer" a los demás.

## El coste oculto

La desactivación no elimina la necesidad de vínculo, solo la saca de la conciencia. Estudios psicofisiológicos muestran activación del sistema de estrés (cortisol, frecuencia cardíaca) en personas con apego evitativo durante separaciones significativas, incluso cuando subjetivamente reportan no sentirse afectadas (Fraley & Shaver, 1998, observación de despedidas en aeropuertos). El cuerpo registra lo que la conciencia ha aprendido a no registrar.

## Reencuadre

"No es que no te importen las relaciones. Aprendiste que mostrar que te importan tenía un coste — quizás burla, rechazo, o simplemente que no cambiaba nada. Desactivar la necesidad fue una forma de protegerte de ese coste."

## Primer registro
Autorregistro de desactivación: *situación* (la pareja pide más cercanía, más tiempo juntos, habla de sentimientos) — *impulso de alejarse, minimizar o cambiar de tema* (0-100) — *qué hizo*.`,
    order: 2,
  },
  {
    id: "apego-evitativo-nucleo",
    disorder_id: "apego-evitativo",
    phase: "nucleo",
    title: "Tolerancia a la cercanía y reconexión con la necesidad de vínculo",
    objectives: [
      "Identificar conductas de desactivación en las relaciones actuales",
      "Trabajar la tolerancia gradual a la vulnerabilidad relacional",
      "Reconectar con la necesidad de vínculo desactivada",
      "Explorar el coste relacional de la autosuficiencia compulsiva",
    ],
    content: `## Identificar conductas de desactivación

- Enfriar el contacto justo después de un momento de intimidad ("dar un paso atrás" tras haberse acercado)
- Centrarse selectivamente en los defectos de la pareja precisamente cuando la relación se vuelve más seria (idealización de la salida, "esto no es tan bueno como para quedarme")
- Priorizar de forma sistemática el trabajo o la independencia sobre el tiempo relacional, incluso cuando no es estrictamente necesario
- Minimizar el impacto emocional de rupturas o conflictos ("no me afectó tanto", dicho de forma poco creíble incluso para el propio paciente)

## Tolerancia gradual a la cercanía

Trabajo con la misma lógica que una exposición, pero orientado a aumentar (no reducir) la proximidad: incrementos graduales de vulnerabilidad relacional deliberada — compartir una necesidad concreta, pedir ayuda en algo pequeño, permanecer en una conversación emocionalmente cargada sin desviar el tema ni cambiarlo por humor. Registrar la incomodidad experimentada y observar que, igual que en cualquier exposición, es tolerable y tiende a disminuir con la repetición.

## Reconectar con la necesidad de vínculo

Ejercicios de exploración emocional dirigidos específicamente a identificar la necesidad de conexión que suele estar desactivada, no ausente. Validar explícitamente que sentir esa necesidad no es debilidad ni contradice la propia autonomía.

## El coste relacional de la autosuficiencia compulsiva

Explorar con el paciente, con delicadeza, el impacto real que la desactivación tiene sobre sus parejas o relaciones cercanas (sensación de distancia, rechazo percibido por el otro, agotamiento de quien persigue sin obtener respuesta) como motivación genuina para el cambio — sin patologizar el patrón ni convertirlo en motivo de culpa. Ver también la guía de [[apego-dinamicas]] para el ciclo perseguidor-distanciador.`,
    order: 3,
  },
  {
    id: "apego-evitativo-consolidacion",
    disorder_id: "apego-evitativo",
    phase: "consolidacion",
    title: "Consolidación: sostener la cercanía tolerada",
    objectives: [
      "Consolidar las herramientas de tolerancia a la vulnerabilidad relacional",
      "Favorecer la elección y el sostenimiento de vínculos donde practicar la cercanía",
      "Prevención de recaída en el patrón de desactivación",
    ],
    content: `## Revisión de cambios

¿Cómo ha cambiado la capacidad de tolerar la cercanía emocional? ¿Pide ayuda o expresa necesidades con más facilidad que al inicio? ¿Ha modificado las conductas de desactivación identificadas en la fase central?

## Elegir y sostener vínculos donde practicar

Psicoeducar sobre que la cercanía seguirá generando cierta incomodidad residual durante un tiempo, incluso en relaciones sanas — el objetivo no es eliminar esa incomodidad, sino no dejar que dicte automáticamente la conducta de alejamiento.

## Señales de alarma de vuelta al patrón

Aumento del enfriamiento tras momentos de intimidad, evitar sistemáticamente conversaciones emocionales, volver a priorizar la independencia de forma rígida incluso cuando la relación lo pide explícitamente.

## Cierre

Reforzar que el cambio, igual que en el apego ansioso, es gradual y se sostiene en la práctica repetida de la vulnerabilidad tolerada — no en la comprensión intelectual del origen del patrón, aunque esa comprensión ayude a sostener la motivación.`,
    order: 4,
  },

  // ── DINÁMICAS DE APEGO Y ROLES ────────────────────────────────────────────

  {
    id: "apego-dinamicas-eval",
    disorder_id: "apego-dinamicas",
    phase: "evaluacion",
    title: "Evaluación del sistema relacional y los roles recurrentes",
    objectives: [
      "Mapear el estilo de apego de cada miembro del sistema relacional",
      "Identificar el ciclo relacional recurrente",
      "Identificar los roles relacionales que tiende a ocupar el paciente",
    ],
    content: `## Mapear el sistema relacional

Cuando es posible (terapia de pareja o familiar, o a través del relato individual), evaluar de forma aproximada el estilo de apego de ambos miembros de la pareja o de las figuras clave del sistema — la dinámica se entiende mejor en interacción que evaluando a una sola persona de forma aislada. Ver las guías de [[apego-ansioso]] y [[apego-evitativo]] para la evaluación individual de cada estilo.

## Identificar el ciclo recurrente

Preguntas de formulación del ciclo (análogas a la formulación sistémica del conflicto de pareja): "¿Qué ocurre primero? ¿Qué hace cada uno? ¿Cómo termina, y cómo queda cada uno al final?" Mapear el ciclo de forma visual junto al paciente o la pareja.

## Identificar roles relacionales

Observar si el paciente tiende a ocupar de forma recurrente alguno de los roles del Triángulo Dramático (víctima, perseguidor, salvador — ver fase de inicio) en sus relaciones, en qué tipo de vínculos aparece con más claridad (pareja, familia, amistad, trabajo), y si rota entre roles según el contexto o la fase de la relación.`,
    order: 1,
  },
  {
    id: "apego-dinamicas-inicio",
    disorder_id: "apego-dinamicas",
    phase: "inicio",
    title: "El ciclo perseguidor-distanciador y el Triángulo Dramático",
    objectives: [
      "Explicar el ciclo perseguidor-distanciador entre estilos ansioso y evitativo",
      "Presentar otras combinaciones de estilos de apego en pareja",
      "Introducir el Triángulo Dramático de Karpman y sus tres roles",
      "Conectar los roles del triángulo con los estilos de apego",
    ],
    content: `## El ciclo perseguidor-distanciador (pursue-withdraw)

Descrito en profundidad en la Terapia Centrada en las Emociones (Johnson) y como "patrón de demanda-retirada" en la investigación de pareja (Christensen & Heavey, 1990):
- La persona con apego ansioso, al sentir distancia, intensifica la búsqueda de proximidad (perseguir, reclamar, cuestionar, exigir explicaciones)
- La persona con apego evitativo, al sentir esa búsqueda como invasiva o excesiva, se retira aún más (distanciarse, minimizar, guardar silencio)
- Cada respuesta intensifica la conducta del otro: un ciclo autoalimentado, muy estable, y difícil de romper sin una intervención explícita sobre el patrón mismo (no solo sobre el contenido de cada discusión)

## Por qué se atraen los estilos ansioso y evitativo

Paradójicamente, cada estilo confirma el modelo interno de trabajo del otro: la persona ansiosa "necesita" perseguir para sentir que el vínculo importa de verdad; la persona evitativa "necesita" distancia para sentir que conserva su autonomía. La intermitencia resultante de esta combinación refuerza intensamente el vínculo (ver el principio de refuerzo intermitente en la guía de [[apego-ansioso]]), lo que explica por qué estas parejas, pese al sufrimiento que generan, resultan tan difíciles de dejar.

## Otras combinaciones de estilos

- **Ansioso-ansioso**: intensidad emocional muy alta, ciclos frecuentes de ruptura y reconciliación, ambos miembros temen el abandono y pueden amplificarse mutuamente
- **Evitativo-evitativo**: relación de baja intimidad sostenida en el tiempo por un acuerdo tácito de mantener distancia; riesgo de desconexión progresiva sin conflicto explícito
- **Seguro con cualquier otro estilo**: el estilo seguro tiende a actuar como regulador dentro de la relación, ofreciendo una base más estable que, con el tiempo, puede ayudar al otro miembro a modificar su estrategia — aunque no sustituye al trabajo terapéutico cuando el patrón del otro es marcado

## El Triángulo Dramático de Karpman (1968)

Modelo del análisis transaccional, ampliamente utilizado en la práctica clínica para nombrar roles relacionales rígidos e intercambiables:
- **Víctima**: se percibe impotente, sin recursos propios, necesitada de ser rescatada; evita asumir responsabilidad activa sobre su propia situación
- **Perseguidor**: culpa, critica o controla; ejerce el poder de forma coercitiva, a menudo presentándose como quien "solo dice la verdad"
- **Salvador / Rescatador**: interviene para "arreglar" al otro, con frecuencia sin que se lo pidan, obteniendo su propio sentido de valía al sentirse necesitado — pero, sin quererlo, perpetúa la impotencia de quien ocupa el rol de víctima

Los roles no son fijos: es habitual rotar entre ellos dentro de la misma relación, o incluso dentro de la misma discusión (el salvador que, al no sentirse reconocido, pasa a perseguidor; el perseguidor que después se victimiza; la víctima que en otro contexto rescata a otros).

## Conexión entre los roles y los estilos de apego

- El rol de **víctima** puede conectar con un apego ansioso: refuerza la necesidad de ser cuidado/a y rescatado/a para sentirse seguro/a en el vínculo
- El rol de **salvador** puede conectar con una estrategia evitativa disfrazada de cuidado: cuidar del otro permite mantener el control de la distancia emocional y evitar mostrar la propia vulnerabilidad
- El rol de **perseguidor** puede aparecer tanto desde la hiperactivación ansiosa (perseguir para obtener respuesta del otro) como desde una desactivación defensiva que usa la crítica como forma de mantener distancia emocional`,
    order: 2,
  },
  {
    id: "apego-dinamicas-nucleo",
    disorder_id: "apego-dinamicas",
    phase: "nucleo",
    title: "Salir del triángulo y romper el ciclo",
    objectives: [
      "Trabajar alternativas funcionales a cada rol del Triángulo Dramático",
      "Intervenir directamente sobre el ciclo perseguidor-distanciador",
      "Explorar el origen de los roles relacionales en la historia familiar",
    ],
    content: `## Salir del Triángulo Dramático: alternativas funcionales

Desarrollo posterior a la propuesta original de Karpman (conocido como "Empowerment Dynamic" o Triángulo del Empoderamiento) que propone un rol alternativo más funcional para cada vértice:
- Víctima → **Creador/a**: reconocerse con capacidad de agencia y elección, incluso dentro de circunstancias objetivamente difíciles
- Perseguidor → **Retador/a constructivo/a**: cuestionar y confrontar de forma orientada al crecimiento propio y del otro, no al castigo o al control
- Salvador → **Facilitador/a**: apoyar activamente sin quitarle al otro su responsabilidad ni su capacidad de resolver por sí mismo/a

Trabajar con el paciente qué significaría, en una situación relacional concreta y reciente, ocupar la versión alternativa de su rol habitual.

## Romper el ciclo perseguidor-distanciador

- **Para el patrón de persecución**: practicar la pausa antes de intensificar la búsqueda; nombrar la necesidad de forma directa en lugar de a través de la protesta ("necesito sentir que te importa esto, ¿podemos hablar diez minutos?" en vez de mensajes repetidos o reproches)
- **Para el patrón de distanciamiento**: practicar quedarse en la conversación un poco más de lo cómodo; nombrar explícitamente la propia necesidad de espacio en lugar de desaparecer sin explicación ("necesito un momento para pensar, pero no me estoy yendo de esta conversación ni de la relación")
- **Trabajo conjunto** (en pareja o familia): hacer visible el ciclo como "el enemigo común" del sistema, no como la culpa de un solo miembro — técnica de externalización del patrón, útil para reducir la escalada defensiva

## Origen de los roles en la historia familiar

Explorar con el paciente de dónde viene el rol que tiende a ocupar: ¿hubo una figura parentalizada, un "salvador" designado en la familia de origen (ver también la guía de [[problemas-familia]])? ¿Un progenitor que ocupaba sistemáticamente el rol de víctima o de perseguidor? Los roles relacionales adultos con frecuencia reproducen, de forma no consciente, una posición aprendida y reforzada durante años en el sistema familiar original.`,
    order: 3,
  },
  {
    id: "apego-dinamicas-consolidacion",
    disorder_id: "apego-dinamicas",
    phase: "consolidacion",
    title: "Consolidación: reconocer el patrón antes de quedar atrapado en él",
    objectives: [
      "Revisar los cambios en el ciclo relacional y en los roles ocupados",
      "Elaborar un plan de prevención de recaída específico para el ciclo identificado",
      "Cerrar el proceso reforzando la naturaleza aprendida (y por tanto modificable) del patrón",
    ],
    content: `## Revisión

¿Ha cambiado el ciclo relacional identificado al inicio del proceso? ¿El paciente reconoce los roles del triángulo antes de quedar completamente atrapado en ellos, o solo a posteriori?

## Plan de prevención

Identificar las señales tempranas propias de reactivación del ciclo o de un rol rígido (p. ej. empezar a sentir "tengo que arreglar esto por los dos", o "si no insisto, se va a olvidar de mí"). Acordar qué hacer al detectarlas: nombrar el patrón en voz alta con la pareja o la familia, usando el lenguaje compartido construido en terapia ("creo que estamos entrando en el ciclo").

## Cierre

Reforzar que estos patrones son aprendidos —en la historia de apego temprana y reforzados después en relaciones sucesivas— y que, por ser aprendidos, son modificables con práctica sostenida. El objetivo realista no es dejar de activarlos nunca, sino reconocerlos cada vez con más rapidez y tener alternativas concretas ya practicadas para responder de forma distinta.

## Referencias clave de esta guía
- Karpman, S. (1968). *Fairy tales and script drama analysis.*
- Johnson, S. M. (2004). *The Practice of Emotionally Focused Couple Therapy.*
- Christensen, A., & Heavey, C. L. (1990). *Gender and social structure in the demand/withdraw pattern of marital conflict.*
- Mikulincer, M., & Shaver, P. R. (2007). *Attachment in Adulthood: Structure, Dynamics, and Change.*`,
    order: 4,
  },

  // ── IMAGEN CORPORAL Y ALIMENTACIÓN ────────────────────────────────────────

  {
    id: "cuerpo-eval",
    disorder_id: "imagen-corporal-alimentacion",
    phase: "evaluacion",
    title: "Cribado y decisión de abordaje vs. derivación",
    objectives: [
      "Detectar cuándo la imagen corporal o la alimentación aparecen como tema secundario en terapia",
      "Aplicar un cribado breve (SCOFF) ante cualquier indicio de posible TCA",
      "Establecer con claridad los límites de este abordaje y el criterio de derivación",
      "Evaluar cómo se relaciona el tema con el motivo de consulta principal",
    ],
    content: `## Cuándo prestar atención a este tema

La insatisfacción corporal y las dificultades con la alimentación rara vez son el motivo de consulta explícito fuera de un TCA, pero aparecen con mucha frecuencia como parte de otros procesos: baja autoestima, depresión, ansiedad social, posparto, duelo por cambios corporales (enfermedad, cirugía, envejecimiento), o simplemente como comentarios recurrentes del paciente sobre su cuerpo o su alimentación. Prestar atención a menciones repetidas de peso, comida, ejercicio "obligatorio", comparación con otros cuerpos, evitación de espejos o fotos, o autocrítica corporal frecuente.

## Cribado breve: el cuestionario SCOFF

Ante cualquier indicio de que el problema podría ser más que insatisfacción corporal general, aplicar el **SCOFF** (Morgan, Reid & Lacey, 1999) — 5 preguntas de sí/no, validado como cribado rápido (2 o más respuestas afirmativas sugieren posible TCA y justifican evaluación especializada):

1. ¿Te provocas el vómito porque te sientes incómodamente lleno/a?
2. ¿Te preocupa haber perdido el control sobre lo que comes?
3. ¿Has perdido recientemente más de 6 kg en un período de 3 meses?
4. ¿Crees que estás gordo/a aunque otros digan que estás demasiado delgado/a?
5. ¿Dirías que la comida domina tu vida?

Si el resultado sugiere riesgo (≥2 síes) o hay dudas razonables: **no continuar con este abordaje generalista** — derivar para evaluación especializada. Puede complementarse con el **EAT-26** (Eating Attitudes Test) para una valoración algo más detallada si se dispone de tiempo.

## Señales de alarma para derivación inmediata (independientemente del resultado del SCOFF)

- Restricción alimentaria marcada o reglas alimentarias muy rígidas
- Conductas compensatorias: vómito autoinducido, uso de laxantes o diuréticos, ejercicio compulsivo, ayunos prolongados
- Atracones recurrentes con sensación de pérdida de control
- Pérdida de peso significativa o rápida, o fluctuaciones marcadas
- Amenorrea, mareos, síncopes u otros signos de alarma médica
- La preocupación por el cuerpo o la comida ocupa una parte desproporcionada del día y limita gravemente el funcionamiento

Ante cualquiera de estos signos: derivar a un equipo especializado (dietista-nutricionista especializado en TCA, psiquiatría, y valoración médica si hay sospecha de compromiso físico). **Este no es terreno para "esperar a ver" desde un abordaje generalista.**

## Si no hay señales de alarma: evaluar el tema como aspecto secundario

- ¿Cómo se relaciona la insatisfacción corporal con el motivo de consulta principal? (¿lo alimenta, es independiente, es consecuencia?)
- ¿Qué función cumple la autocrítica corporal? A menudo conectada con la autoestima general — ver también la guía de [[autoestima]]
- ¿Hay comparación social intensa, especialmente en redes sociales?
- ¿Cómo describe su relación general con la comida: flexible, rígida, con culpa, con reglas propias?

## Consentimiento sobre el alcance del trabajo

Ser transparente con el paciente sobre el alcance de este abordaje: se trabajará la relación con el cuerpo y la comida como parte del proceso general, no como un tratamiento especializado de un TCA. Si en cualquier momento aparecen señales de alarma, se ofrecerá derivación sin que eso implique abandonar el acompañamiento en lo demás.`,
    order: 1,
  },
  {
    id: "cuerpo-inicio",
    disorder_id: "imagen-corporal-alimentacion",
    phase: "inicio",
    title: "Psicoeducación: cultura de la dieta, objetificación y cuerpo funcional",
    objectives: [
      "Psicoeducar sobre el origen sociocultural de la insatisfacción corporal",
      "Introducir el concepto de objetificación y autovigilancia corporal",
      "Diferenciar la neutralidad corporal de la exigencia de 'amar' el cuerpo",
      "Introducir de forma psicoeducativa los principios básicos de una relación no restrictiva con la comida",
    ],
    content: `## De dónde viene la insatisfacción corporal

La insatisfacción con el propio cuerpo no surge en el vacío: se desarrolla en un contexto cultural que promueve un ideal corporal estrecho e inalcanzable para la mayoría de los cuerpos, y que asocia el valor personal con la apariencia. Nombrar esto reduce la vivencia de "me pasa algo a mí" y sitúa el malestar en un contexto más amplio, sin negar la experiencia individual.

## Teoría de la objetificación (Fredrickson & Roberts, 1997)

Cuando una persona internaliza la mirada externa sobre su cuerpo como si fuera la propia perspectiva, empieza a **autovigilarse** (self-surveillance): monitorizar constantemente su apariencia como si se viera desde fuera. Esta autovigilancia se asocia, en la investigación, a más vergüenza corporal, ansiedad y menor conexión con las señales internas del propio cuerpo (hambre, saciedad, cansancio, placer). Ayudar al paciente a identificar sus propios momentos de autovigilancia (revisarse en escaparates, comparar fotos, pesarse o medirse de forma repetida) como primer paso.

## Insatisfacción normativa vs. patológica

La mayoría de las personas, en la cultura actual, sienten cierta insatisfacción corporal — que sea estadísticamente frecuente no significa que sea saludable, pero sí ayuda a des-patologizar la experiencia del paciente. La diferencia clave con un cuadro clínico está en el **impacto funcional**: si limita gravemente la alimentación, la vida social, si el ejercicio se vuelve compulsivo, o si aparecen las señales de alarma revisadas en la fase de evaluación.

## Neutralidad corporal frente a "amar tu cuerpo"

Presentar una alternativa realista al mandato de "amar tu cuerpo", que a menudo genera más presión y frustración cuando no se consigue: la **neutralidad corporal** (body neutrality) no exige amar el propio cuerpo, sino centrar la atención en lo que el cuerpo permite hacer (funcionalidad) en vez de en cómo se ve, y reducir el tiempo mental dedicado a evaluarlo estéticamente.

## Cultura de la dieta y relación no restrictiva con la comida

Introducir, de forma psicoeducativa (no como protocolo de reintroducción alimentaria clínica), una mirada crítica sobre la "cultura de la dieta": la restricción alimentaria sostenida se asocia, en la literatura, a mayor probabilidad de atracones y de preocupación obsesiva por la comida, no a una mejor relación con el cuerpo. El marco de **alimentación intuitiva** (Tribole & Resch) —comer en respuesta a señales internas de hambre y saciedad, sin categorías morales de alimentos "buenos" y "malos"— cuenta con apoyo empírico creciente (validado con la Intuitive Eating Scale; Tylka & Kroon Van Diest, 2013) como marco general saludable, útil incluso solo a nivel psicoeducativo.

## Tarea para casa
Registro simple de momentos de autovigilancia corporal: cuándo, dónde, qué disparó la comparación o la autocrítica — sin intervenir todavía, solo observar.`,
    order: 2,
  },
  {
    id: "cuerpo-nucleo",
    disorder_id: "imagen-corporal-alimentacion",
    phase: "nucleo",
    title: "Técnicas para la relación con el cuerpo y la comida",
    objectives: [
      "Reducir la evitación corporal mediante exposición guiada frente al espejo",
      "Reorientar la atención de la apariencia a la funcionalidad del cuerpo",
      "Aplicar el modelo de disonancia cognitiva del Body Project",
      "Trabajar la defusión de pensamientos autocríticos sobre el cuerpo",
      "Fomentar una relación más flexible y menos moralizada con la comida",
    ],
    content: `## Exposición corporal (Mirror Exposure)

Cuando hay evitación activa del propio cuerpo —evitar espejos, fotos, ropa ajustada, o mirarse solo de forma parcial y rápida—, esa evitación mantiene el malestar de la misma forma que la evitación mantiene cualquier miedo: impide comprobar que el malestar baja si se sostiene el contacto. La **exposición corporal guiada** (Delinsky & Wilson, 2006; Vocks et al., 2008) consiste en describir el propio cuerpo frente al espejo en voz alta, de forma neutra y descriptiva —no evaluativa—, incluyendo las zonas evitadas, registrando el malestar antes/durante/después y repitiendo hasta que ese malestar se habitúe. Ver el protocolo completo en [[exposicion-corporal-espejo]]. **No iniciar si hay señales de alarma o sospecha de TCA** (ver fase de evaluación): en ese caso corresponde a un equipo especializado.

## Apreciación de la funcionalidad corporal

Ejercicio estructurado —no una simple sugerencia genérica de "valora tu cuerpo"— basado en la intervención validada "Expand Your Horizon" (Alleva et al., 2015): guiar al paciente a escribir o reflexionar, por categorías concretas (capacidades físicas, procesos internos, comunicación corporal, creatividad, funciones sensoriales), sobre todo lo que su cuerpo le permite hacer. Reorienta activamente la atención de la evaluación estética a la apreciación funcional. Ver el protocolo completo en [[apreciacion-funcionalidad-corporal]].

## Reducir la autovigilancia y la comparación social

- Identificar y reducir gradualmente conductas de "comprobación corporal" (body checking) distintas de la exposición guiada: pesarse repetidamente, medirse, comparar fotos, revisarse de forma crítica en escaparates
- Trabajar el consumo de redes sociales: la investigación (Fardouly & Vartanian, 2016) muestra una asociación consistente entre el tiempo en redes centradas en la imagen y la insatisfacción corporal — no se trata de eliminar el uso, sino de hacerlo consciente (dejar de seguir cuentas que disparan la comparación, limitar el tiempo en momentos de vulnerabilidad)

## Disonancia cognitiva sobre el ideal corporal (The Body Project — Stice, Shaw et al.)

Programa de prevención con el mayor respaldo empírico en múltiples ensayos controlados para reducir la insatisfacción corporal en población subclínica —precisamente el perfil al que se dirige esta guía—. Su mecanismo: pedir a la persona que argumente **activamente en contra** del ideal de delgadez/belleza culturalmente impuesto (por escrito, en voz alta, en role-play), lo que genera disonancia entre haber interiorizado ese ideal y estar defendiendo su cuestionamiento, reduciendo la interiorización del ideal de forma más eficaz que la psicoeducación pasiva. Ver el protocolo completo en [[disonancia-corporal-body-project]].

## Defusión de la autocrítica corporal

Aplicar principios de defusión cognitiva (ver [[defusion-cognitiva]]) específicamente a pensamientos sobre el cuerpo: "estoy teniendo el pensamiento de que mi cuerpo no está bien" en vez de fusionarse con "mi cuerpo no está bien". Reduce la creencia de que un pensamiento crítico sobre el cuerpo debe ser verdad solo por aparecer con intensidad o frecuencia.

## Relación con la comida: hacia la flexibilidad

- Identificar reglas alimentarias rígidas y su origen (dietas previas, mensajes familiares, comparación social)
- Psicoeducar sobre el ciclo restricción-atracón: la restricción mantenida —incluso solo mental, sin llegar a la conducta— aumenta el riesgo de episodios de pérdida de control con la comida
- Introducir, de forma gradual y solo si no hay señales de alarma, los principios básicos de alimentación intuitiva: reconectar con señales de hambre y saciedad, permiso incondicional para comer todos los alimentos, y separar la alimentación de la regulación emocional cuando sea posible, sin patologizar el comer emocional ocasional, que es parte normal de la experiencia humana

## Límite explícito de esta fase
Si en cualquier momento de este trabajo aparecen señales de alarma (ver fase de evaluación) o el malestar no mejora con este abordaje básico, revisar la derivación con el paciente sin demora.`,
    order: 3,
  },
  {
    id: "cuerpo-consolidacion",
    disorder_id: "imagen-corporal-alimentacion",
    phase: "consolidacion",
    title: "Mantenimiento y criterio de derivación a largo plazo",
    objectives: [
      "Consolidar una relación más flexible con el cuerpo y la comida",
      "Mantener la vigilancia clínica ante posibles señales de alarma futuras",
      "Reforzar los límites del abordaje y la disponibilidad de derivación si es necesario",
    ],
    content: `## Revisión de cambios

¿Ha disminuido la autovigilancia corporal? ¿Hay más flexibilidad en la relación con la comida? ¿El tema ocupa menos espacio mental que al inicio del proceso?

## Prevención de recaída en patrones restrictivos

Psicoeducar sobre que el inicio de una nueva dieta restrictiva, aunque socialmente se presente como algo positivo ("me estoy cuidando"), es en sí misma una señal a vigilar, dado el vínculo bien documentado entre restricción y aumento del riesgo de atracón o de preocupación obsesiva por la comida.

## Señales de alarma a mantener vigiladas

Repasar de nuevo, de forma explícita, las señales que justificarían una derivación si aparecieran en el futuro (ver fase de evaluación). Este es un punto para revisar periódicamente a lo largo de todo el proceso terapéutico, no solo al principio.

## Cierre

Reforzar que el objetivo de este trabajo no ha sido "solucionar" la imagen corporal de forma definitiva —es un aspecto con el que casi todo el mundo convive en mayor o menor grado en la cultura actual—, sino reducir su interferencia con el bienestar general y con el problema que motivó la consulta. Mantener la puerta abierta a la derivación especializada si el patrón se agrava en el futuro.

## Referencias clave de esta guía
- Fredrickson, B. L., & Roberts, T.-A. (1997). *Objectification theory: Toward understanding women's lived experiences and mental health risks.*
- Stice, E., Shaw, H., et al. *The Body Project* (programa de prevención basado en disonancia cognitiva).
- Tribole, E., & Resch, E. (1995/2020). *Intuitive Eating.*
- Morgan, J. F., Reid, F., & Lacey, J. H. (1999). *The SCOFF questionnaire: assessment of a new screening tool for eating disorders.*
- Bacon, L., & Aphramor, L. (2011). *Weight science: evaluating the evidence for a paradigm shift.*
- Fardouly, J., & Vartanian, L. R. (2016). *Social media and body image concerns: current research and future directions.*`,
    order: 4,
  },

  // ── FUNDAMENTOS DEL TRAUMA ────────────────────────────────────────────────

  {
    id: "trauma-fundamentos-eval",
    disorder_id: "trauma-fundamentos",
    phase: "evaluacion",
    title: "Reconocer el trauma cuando aparece en terapia",
    objectives: [
      "Identificar cuándo hay trauma de fondo aunque no sea el motivo de consulta explícito",
      "Diferenciar tipos de trauma (suceso único, prolongado, del desarrollo, vicario)",
      "Evaluar el impacto funcional sin necesidad de que el paciente narre el suceso en detalle",
      "Establecer los límites de este abordaje y el criterio de derivación a especialista",
    ],
    content: `## Cuándo sospechar que hay trauma de fondo

El trauma rara vez se presenta con esa etiqueta en la primera sesión — aparece disfrazado de ansiedad inexplicable, dificultad para confiar, reactividad emocional desproporcionada, evitación de ciertos lugares, personas o temas, síntomas físicos sin causa médica clara, o patrones relacionales que se repiten sin que la persona entienda por qué. Prestar atención a: sobresaltos frecuentes, dificultad para dormir, hipervigilancia, "lagunas" en la historia personal, disociación leve (desconexión, "irse" mentalmente), o reacciones emocionales que parecen desproporcionadas respecto al disparador actual.

## Qué es el trauma (definición de trabajo)

El trauma no es el suceso en sí, sino la respuesta del sistema nervioso ante un suceso que desborda, en ese momento, la capacidad de la persona de procesarlo e integrarlo. Dos personas pueden vivir el mismo suceso objetivo y una desarrollar una respuesta traumática y la otra no — depende de la intensidad y duración del suceso, de los recursos disponibles en ese momento, y del apoyo recibido después (van der Kolk, 2014).

## Tipos de trauma

- **Trauma de suceso único (Tipo I — Terr, 1991)**: un evento delimitado en el tiempo (accidente, agresión puntual, catástrofe natural)
- **Trauma prolongado o repetido (Tipo II)**: exposición sostenida en el tiempo (maltrato, violencia doméstica, guerra, cautiverio) — suele generar respuestas más complejas, ver [[trauma-complejo]]
- **Trauma del desarrollo**: ocurre durante la infancia, en el contexto de las relaciones de cuidado — tiene un impacto particular porque interfiere con la formación misma de la identidad y la capacidad de regulación (ver también [[apego-teoria]])
- **Trauma vicario o secundario**: por exposición repetida al sufrimiento ajeno (profesionales sanitarios, cuidadores, el propio terapeuta) — relevante también para el autocuidado profesional
- **"Trauma con T mayúscula" vs. "trauma con t minúscula"**: distinción informal pero clínicamente útil entre sucesos que cumplirían el criterio de amenaza a la vida o la integridad física, y experiencias adversas que, sin llegar a ese umbral, pueden generar respuestas traumáticas significativas (rupturas, humillaciones, abandono, negligencia emocional) — ambas merecen atención clínica seria

## Evaluación sin necesidad de que el paciente narre el detalle

No es necesario, ni recomendable en las primeras fases, que el paciente relate el suceso traumático con detalle para poder empezar a trabajar con seguridad. Preguntas útiles que no requieren narración completa:
- "¿Hay algo en tu historia que sientes que sigue afectándote, aunque haya pasado tiempo?"
- "¿Hay lugares, personas, fechas o situaciones que evitas sin saber muy bien por qué?"
- "En una escala del 0 al 10, ¿cuánto dirías que ese suceso sigue presente en tu día a día?"

Explicar al paciente, de entrada, que no hace falta contar los detalles para poder empezar a trabajar — esto reduce la ansiedad anticipatoria y previene una exposición prematura no controlada.

## Límites de este abordaje y criterio de derivación

Trabajar con seguridad con el trauma requiere distinguir con claridad entre:
- **Lo que sí corresponde a un abordaje generalista**: psicoeducación, estabilización, regulación, fortalecimiento de recursos (ver [[trauma-estabilizacion]])
- **Lo que requiere formación y, en muchos casos, certificación específica**: cualquier técnica de reprocesamiento activo del recuerdo traumático (EMDR, exposición prolongada, terapia de procesamiento cognitivo, Somatic Experiencing en profundidad)

Señales que indican derivación a un especialista en trauma: síntomas disociativos marcados (amnesia extensa, sensación de fragmentación de la identidad, episodios de "tiempo perdido"), riesgo de autolesión o suicidio, historia de trauma complejo o del desarrollo con desregulación severa, o cuando la persona pide explícitamente trabajar el recuerdo en profundidad.`,
    order: 1,
  },
  {
    id: "trauma-fundamentos-inicio",
    disorder_id: "trauma-fundamentos",
    phase: "inicio",
    title: "Psicoeducación: neurobiología del trauma",
    objectives: [
      "Psicoeducar sobre la respuesta de amenaza y sus variantes (lucha/huida/parálisis/sumisión)",
      "Introducir la teoría polivagal como marco de comprensión",
      "Presentar el modelo de fases de Herman como hoja de ruta compartida",
      "Normalizar los síntomas como respuestas adaptativas, no como 'estar roto/a'",
    ],
    content: `## La respuesta de amenaza: más allá de lucha o huida

Psicoeducación central para casi cualquier paciente con historia de trauma: el sistema nervioso tiene varias respuestas posibles ante una amenaza, no solo "lucha o huida":

- **Lucha (fight)**: activación para enfrentar la amenaza — irritabilidad, ira, confrontación
- **Huida (flight)**: activación para escapar — ansiedad, inquietud, evitación
- **Parálisis (freeze)**: inmovilización cuando ni luchar ni huir parecen posibles — sensación de "quedarse congelado/a", desconexión, disociación
- **Sumisión o apaciguamiento (fawn/appease — Walker, 2013)**: apaciguar activamente a la fuente de amenaza para sobrevivir, especialmente relevante en trauma interpersonal prolongado — conecta con patrones de complacencia excesiva y dificultad para poner límites (ver [[limites-personales-dear-man]])

Ninguna de estas respuestas es una elección consciente ni un fallo de carácter: son respuestas automáticas del sistema nervioso autónomo. Transmitir esto de forma explícita reduce la vergüenza asociada ("¿por qué no hice nada?", "¿por qué no me defendí?").

## Teoría polivagal (Porges, 1995, 2011)

Marco que ayuda a entender por qué las respuestas al trauma no son solo psicológicas sino fisiológicas, y por qué la regulación fisiológica es un paso necesario antes —o junto con— el trabajo verbal:

- **Sistema ventral vagal**: estado de seguridad y conexión social — permite la calma, la curiosidad, la relación
- **Sistema simpático**: estado de movilización — lucha o huida
- **Sistema dorsal vagal**: estado de inmovilización — parálisis, colapso, disociación, desconexión

El sistema nervioso se desplaza entre estos estados de forma automática según la **neurocepción** (evaluación inconsciente y no verbal de seguridad o peligro) — de ahí que una persona pueda "saber" racionalmente que está a salvo y aun así sentir el cuerpo en alarma: la neurocepción opera por debajo del pensamiento consciente.

## El modelo de fases de Herman (1992) como hoja de ruta

Presentar —al paciente, de forma accesible, y como marco interno para el propio terapeuta— las tres fases del trabajo con trauma:

1. **Seguridad y estabilización**: establecer seguridad física y emocional, desarrollar recursos de regulación, antes de tocar el contenido del recuerdo
2. **Recuerdo y duelo**: procesar el recuerdo traumático de forma contenida (esta fase requiere formación especializada en la mayoría de los casos)
3. **Reconexión**: reconstruir la vida, las relaciones y la identidad más allá del trauma

Este modelo no es rígido ni estrictamente lineal —puede haber idas y venidas—, pero el orden importa: procesar el contenido del trauma sin suficiente estabilización previa puede desbordar al paciente y empeorar el cuadro (retraumatización). La mayor parte del trabajo generalista se sitúa, con seguridad, en la Fase 1.

## Normalización

Frase clave para transmitir: *"Lo que sientes no es que estés roto/a — es que tu sistema nervioso hizo exactamente lo que sabe hacer para intentar mantenerte a salvo. El problema no es la respuesta en sí, sino que se quedó 'encendida' después de que el peligro ya pasó."*`,
    order: 2,
  },
  {
    id: "trauma-fundamentos-nucleo",
    disorder_id: "trauma-fundamentos",
    phase: "nucleo",
    title: "La ventana de tolerancia como marco de trabajo",
    objectives: [
      "Aplicar el concepto de ventana de tolerancia a la práctica clínica diaria",
      "Reconocer señales de hiperactivación e hipoactivación en el paciente",
      "Ajustar el ritmo e intensidad del trabajo terapéutico según el estado de activación",
      "Introducir el principio de titulación y pendulación",
    ],
    content: `## La ventana de tolerancia (Siegel, 1999)

Concepto central para trabajar con cualquier contenido emocionalmente intenso, no solo trauma: la "ventana" es el rango de activación dentro del cual una persona puede sentir, pensar y responder de forma integrada, sin quedar desbordada ni desconectada.

Fuera de esa ventana, hay dos zonas de desregulación:
- **Hiperactivación** (por encima de la ventana): ansiedad intensa, pánico, ira, sensación de descontrol, pensamiento acelerado, hipervigilancia — el sistema simpático dominante
- **Hipoactivación** (por debajo de la ventana): entumecimiento, desconexión, disociación, sensación de vacío, dificultad para pensar o hablar, fatiga súbita — el sistema dorsal vagal dominante

## Reconocer la activación en sesión

Señales observables de que el paciente ha salido de su ventana:
- Hiperactivación: habla muy rápido, respiración acelerada, agitación motora, escalada emocional que no se calma con la intervención habitual
- Hipoactivación: mirada perdida, voz plana o muy baja, respuestas lentas o ausentes, sensación de "no estar del todo presente", disminución brusca del tono emocional

## Ajustar el trabajo según el estado de activación

Regla práctica: **no es seguro ni útil profundizar en contenido emocional intenso cuando el paciente está fuera de su ventana de tolerancia**. Si aparecen señales de hiper o hipoactivación:
1. Detener el contenido temático inmediatamente
2. Priorizar la regulación (ver técnicas de estabilización en [[trauma-estabilizacion]]) antes de continuar
3. Solo retomar el contenido cuando el paciente haya vuelto a un estado dentro de la ventana

## El principio de titulación y pendulación (Levine, Somatic Experiencing)

Trabajar con contenido traumático "en dosis pequeñas" en lugar de de una vez: aproximarse brevemente a la activación, y volver a la regulación antes de que se desborde, en un movimiento de ida y vuelta (**pendulación**). Este principio, aunque proviene de un enfoque especializado, es aplicable como criterio general de prudencia en cualquier conversación donde surja contenido traumático: ir despacio, en pequeñas dosis, con regreso frecuente a la regulación, es más seguro que "abrir" mucho contenido de golpe.

## Mapa personal de la ventana de tolerancia

Ejercicio a realizar con el paciente (ver protocolo completo en [[ventana-tolerancia-mapa]]): identificar de forma personalizada qué señales corporales y conductuales indican que se está acercando a los límites de su ventana, y qué le ayuda a volver a ella — esto le da al propio paciente una herramienta de autoobservación fuera de sesión.`,
    order: 3,
  },
  {
    id: "trauma-fundamentos-consolidacion",
    disorder_id: "trauma-fundamentos",
    phase: "consolidacion",
    title: "Reconexión, integración y los límites del trabajo generalista",
    objectives: [
      "Trabajar la fase de reconexión del modelo de Herman",
      "Revisar de forma explícita los límites del trabajo realizado",
      "Facilitar una derivación bien construida si es necesaria",
      "Cerrar el proceso reforzando los recursos de regulación desarrollados",
    ],
    content: `## La fase de reconexión (Herman)

Cuando hay suficiente estabilización —y, si fue necesario y posible, se ha trabajado el contenido traumático con el profesional adecuado—, el proceso se orienta a reconstruir una vida más allá del trauma: recuperar actividades, relaciones y proyectos que quedaron limitados por la respuesta traumática, y reconstruir un sentido de identidad que no esté centrado exclusivamente en lo ocurrido.

Preguntas útiles: "¿Qué parte de tu vida ha quedado en pausa por esto?" "¿Qué te gustaría recuperar, ahora que tienes más herramientas para regularte?"

## Revisar los límites del trabajo realizado

En el cierre —o en cualquier punto del proceso—, ser explícito con el paciente sobre qué se ha trabajado (estabilización, regulación, comprensión del propio funcionamiento) y qué queda fuera del alcance de este abordaje (el procesamiento activo del recuerdo, si no se ha hecho). Esto evita que el paciente sienta que "ya debería estar resuelto" cuando en realidad se ha trabajado una fase específica y valiosa, pero no todas.

## Construir una derivación cuidadosa

Si se decide derivar a un especialista en trauma (EMDR, Somatic Experiencing, TF-CBT u otro), preparar al paciente:
- Explicar en qué consiste, en términos generales, el enfoque al que se deriva (ver panorama en [[trauma-estabilizacion]])
- Validar que seguir necesitando ayuda especializada no es un fracaso del proceso hecho hasta ahora
- Ofrecer continuar el acompañamiento en paralelo o después, si tiene sentido clínicamente

## Cierre

Reforzar los recursos de regulación desarrollados como una adquisición permanente, independientemente de si se continúa o no con trabajo de trauma específico. Cerrar validando el camino recorrido: *"Has aprendido a reconocer cuándo tu sistema nervioso se activa, y tienes herramientas para ayudarlo a volver a la calma. Eso no desaparece, esté donde esté el trabajo que viene después."*

## Referencias clave de esta categoría
- Herman, J. (1992). *Trauma and Recovery.*
- van der Kolk, B. (2014). *The Body Keeps the Score.*
- Siegel, D. (1999). *The Developing Mind.*
- Porges, S. (2011). *The Polyvagal Theory.*
- Levine, P. (1997). *Waking the Tiger: Healing Trauma.*
- Walker, P. (2013). *Complex PTSD: From Surviving to Thriving.*`,
    order: 4,
  },

  // ── TRAUMA COMPLEJO ───────────────────────────────────────────────────────

  {
    id: "trauma-complejo-eval",
    disorder_id: "trauma-complejo",
    phase: "evaluacion",
    title: "Reconocer el trauma complejo",
    objectives: [
      "Diferenciar el trauma complejo del trauma de suceso único",
      "Evaluar las tres áreas de alteración de la autoorganización (DSO)",
      "Explorar la historia de trauma relacional/del desarrollo con prudencia",
      "Evaluar el riesgo de disociación y establecer el criterio de derivación",
    ],
    content: `## Qué distingue al trauma complejo

El trauma complejo (TEPT Complejo, reconocido formalmente en la CIE-11 aunque no en el DSM-5) se asocia a exposición prolongada o repetida a trauma, típicamente de naturaleza interpersonal y con inicio en la infancia: maltrato, negligencia, violencia doméstica sostenida, abuso sexual repetido, cautiverio. A diferencia del trauma de suceso único, no solo genera síntomas de intrusión, evitación e hiperactivación, sino que interfiere con el desarrollo mismo de la regulación emocional, el autoconcepto y la capacidad relacional — porque ocurrió, con frecuencia, precisamente en el contexto de las relaciones que deberían haber ofrecido protección.

## Las tres áreas de alteración de la autoorganización (DSO — CIE-11)

Además de los síntomas nucleares de estrés postraumático, explorar:

1. **Desregulación afectiva**: dificultad para modular las emociones — desde la explosividad hasta el entumecimiento, a menudo alternando entre ambos extremos
2. **Autoconcepto negativo persistente**: creencias profundas y estables sobre el propio valor ("estoy dañado/a", "no valgo", "es culpa mía") que van más allá de la autocrítica situacional — conecta con el trabajo de [[autoestima]] y de [[definicion-por-partes]]
3. **Dificultades relacionales graves**: patrones de evitación relacional extrema, o de vínculos caóticos e inestables — conecta directamente con el apego desorganizado (ver [[apego-dinamicas]])

## Explorar la historia con prudencia

A diferencia de una anamnesis estándar, la exploración de la historia de trauma del desarrollo requiere ir despacio:
- No es necesario obtener el relato completo en la evaluación inicial
- Preguntar por el impacto funcional actual antes que por los detalles del suceso: "¿Cómo te afecta hoy?" antes que "¿qué pasó exactamente?"
- Estar atento a signos de activación durante la propia entrevista (ver ventana de tolerancia en [[trauma-fundamentos]]) y frenar si aparecen

## Evaluación del riesgo de disociación

El continuo disociativo va desde fenómenos normales (ensoñación, "conducir en automático") hasta cuadros clínicos graves:
- Despersonalización o desrealización (sentirse desconectado de uno mismo o de la realidad)
- Amnesia disociativa (lagunas de memoria no explicadas por olvido ordinario)
- Fragmentación más severa de la identidad (en el extremo, Trastorno de Identidad Disociativo)

Preguntas de cribado: "¿Te ha pasado encontrarte en un sitio sin recordar cómo llegaste?" "¿Sientes a veces que te observas a ti mismo/a desde fuera?" "¿Hay periodos de tu vida de los que no recuerdes casi nada?"

**Cualquier sospecha fundada de un trastorno disociativo requiere derivación a un especialista en trauma y disociación** — no es terreno para el abordaje generalista de estabilización que se describe en esta categoría.`,
    order: 1,
  },
  {
    id: "trauma-complejo-inicio",
    disorder_id: "trauma-complejo",
    phase: "inicio",
    title: "Psicoeducación sobre el trauma complejo y sus orígenes relacionales",
    objectives: [
      "Psicoeducar sobre por qué el trauma relacional temprano tiene un impacto distinto al trauma de adulto",
      "Presentar el modelo de disociación estructural de forma accesible",
      "Conectar los síntomas actuales con su función adaptativa original",
      "Validar sin patologizar",
    ],
    content: `## Por qué el trauma relacional temprano es distinto

Cuando el trauma ocurre en la infancia y proviene de una figura de la que el niño depende para sobrevivir (un cuidador), se genera una paradoja irresoluble: la misma persona es fuente de amenaza y única fuente posible de seguridad. Esto es distinto, en su impacto, de un trauma de adulto por un suceso externo — interfiere con la formación misma del apego y de la regulación emocional (ver [[apego-teoria]]). El niño, además, no tiene los recursos cognitivos ni la posibilidad real de escapar que puede tener un adulto.

## El modelo de disociación estructural (van der Hart, Nijenhuis & Steele, 2006)

Presentar de forma simplificada —es un modelo complejo, aquí solo para comprensión, no para intervención directa sin formación—: ante un trauma abrumador, la personalidad puede fragmentarse funcionalmente en:
- **Parte Aparentemente Normal (PAN)**: la parte que sigue funcionando en la vida cotidiana, evitando el recuerdo traumático
- **Parte Emocional (PE)**: la parte que retiene la experiencia traumática no procesada, con sus emociones y sensaciones asociadas

En su forma más leve, esto puede explicar por qué una persona "funciona" en el día a día y, sin embargo, ciertos disparadores activan una reacción emocional que parece "no encajar" con su funcionamiento habitual. En sus formas más severas, este modelo describe la base teórica de los trastornos disociativos — territorio que requiere derivación especializada.

## Función adaptativa de los síntomas actuales

Conectar explícitamente los patrones actuales con su origen adaptativo, sin patologizar:
- La hipervigilancia que hoy interfiere en las relaciones fue, en su momento, una respuesta necesaria a un entorno impredecible
- La desconexión emocional que hoy dificulta la intimidad fue, en su momento, la única forma de sobrevivir emocionalmente a algo insoportable
- La dificultad para poner límites (respuesta de sumisión/fawn) fue, en su momento, la estrategia más segura ante alguien con poder sobre la propia supervivencia

## Validación sin patologización

Frase clave: *"No hay nada de tu forma de reaccionar hoy que esté 'mal' en sí misma — son estrategias que en algún momento te mantuvieron a salvo. La pregunta no es por qué las tienes, sino si te siguen sirviendo ahora, en un contexto distinto."*`,
    order: 2,
  },
  {
    id: "trauma-complejo-nucleo",
    disorder_id: "trauma-complejo",
    phase: "nucleo",
    title: "Estabilización específica para trauma complejo",
    objectives: [
      "Priorizar la estabilización de la regulación afectiva antes que cualquier contenido",
      "Trabajar el autoconcepto negativo persistente con prudencia",
      "Abordar patrones relacionales disfuncionales conectándolos con su origen",
      "Mantener vigilancia continua sobre el riesgo de desbordamiento",
    ],
    content: `## Prioridad clínica: regulación antes que contenido

En trauma complejo, el riesgo de desbordamiento al abordar contenido emocional es mayor que en trauma de suceso único, precisamente por la desregulación afectiva de base. La secuencia recomendada es aún más conservadora que en el trauma simple: sostener un período prolongado —a menudo meses— de trabajo exclusivamente en regulación y estabilización (ver el catálogo completo en [[trauma-estabilizacion]]) antes de plantearse cualquier trabajo de contenido, y ese trabajo de contenido, si se hace, debe quedar en manos de un especialista en trauma complejo.

## Trabajar el autoconcepto negativo persistente

A diferencia de la autocrítica situacional, el autoconcepto negativo en trauma complejo suele ser una creencia nuclear muy arraigada, formada en la infancia como parte de la propia identidad. Es coherente trabajarla con las mismas herramientas usadas en autoestima (ver [[flecha-descendente]], [[definicion-por-partes]], [[autocompasion]]), pero con expectativas realistas sobre el ritmo: estas creencias no cambian rápido, y forzar el cambio puede generar más vergüenza ("ni siquiera puedo dejar de sentirme así").

## Patrones relacionales: nombrar sin forzar el cambio inmediato

Ayudar al paciente a reconocer sus propios patrones relacionales (evitación extrema, vínculos caóticos, dificultad para confiar, repetición de dinámicas dañinas) como estrategias aprendidas, no como rasgos fijos de personalidad — conectando con el trabajo de [[apego-dinamicas]] cuando sea pertinente. El objetivo en esta fase es la comprensión y la reducción de la autoculpa, no necesariamente el cambio conductual inmediato, que puede requerir más tiempo y, con frecuencia, trabajo especializado adicional.

## Vigilancia continua

Revisar en cada sesión —no solo al principio del proceso— el estado de regulación del paciente y estar preparado/a para frenar y volver a estabilización en cualquier momento, incluso en sesiones avanzadas del proceso: el trauma complejo no sigue un curso lineal ni predecible.`,
    order: 3,
  },
  {
    id: "trauma-complejo-consolidacion",
    disorder_id: "trauma-complejo",
    phase: "consolidacion",
    title: "Los límites de este trabajo y el valor de lo construido",
    objectives: [
      "Ser explícito sobre lo que este abordaje puede y no puede resolver en trauma complejo",
      "Reconocer avances en regulación y autoconocimiento como logros reales",
      "Facilitar la derivación a tratamiento especializado cuando corresponda",
      "Mantener una perspectiva de proceso a largo plazo",
    ],
    content: `## Ser explícito sobre los límites

El trauma complejo, por su naturaleza y su impacto en el desarrollo, con frecuencia requiere abordajes especializados y de mayor duración —terapias específicas para trauma complejo, trabajo con equipos especializados en disociación cuando corresponde— que exceden el alcance de un abordaje generalista. Reconocer esto abiertamente con el paciente no es un fracaso: es información clínica honesta que le permite decidir con más elementos.

## Reconocer avances reales, aunque parciales

Aunque no se haya trabajado el contenido traumático en profundidad, los avances en regulación emocional, en comprensión de los propios patrones, y en reducción de la autoculpa son logros terapéuticos genuinos y tienen impacto real en la calidad de vida, incluso sin "resolver" el trauma de fondo.

## Facilitar la derivación

Cuando corresponda derivar (ver señales de alarma en la fase de evaluación), hacerlo de forma que preserve la alianza y la sensación de continuidad: explicar el motivo con honestidad, ofrecer acompañar la transición, y dejar claro que la puerta sigue abierta.

## Perspectiva a largo plazo

El trabajo con trauma complejo rara vez sigue un calendario predecible. Psicoeducar sobre esto desde el principio evita expectativas de "cura rápida" que generan frustración tanto en el paciente como en el terapeuta.

## Referencias clave de esta guía
- Herman, J. (1992). *Trauma and Recovery.*
- van der Hart, O., Nijenhuis, E., & Steele, K. (2006). *The Haunted Self: Structural Dissociation and the Treatment of Chronic Traumatization.*
- Ford, J. D., & Courtois, C. A. (2014). *Complex PTSD, Attachment, and Emotion Regulation.*
- Organización Mundial de la Salud (2019). *CIE-11: Trastorno de Estrés Postraumático Complejo (6B41).*`,
    order: 4,
  },

  // ── ESTABILIZACIÓN Y REGULACIÓN ───────────────────────────────────────────

  {
    id: "trauma-estabilizacion-eval",
    disorder_id: "trauma-estabilizacion",
    phase: "evaluacion",
    title: "Evaluar el estado de regulación y los recursos disponibles",
    objectives: [
      "Evaluar la ventana de tolerancia habitual del paciente",
      "Identificar recursos internos y externos ya disponibles",
      "Descartar contraindicaciones para el trabajo de estabilización generalista",
      "Establecer con el paciente el alcance y el objetivo de esta fase",
    ],
    content: `## Qué evaluar antes de empezar

- ¿Cuál es el estado habitual de regulación del paciente? ¿Predomina la hiperactivación, la hipoactivación, o alterna entre ambas?
- ¿Qué recursos de afrontamiento usa ya, aunque no sean "técnicas formales"? (una persona, una actividad, un lugar, una rutina que le ayuda a sentirse mejor)
- ¿Hay apoyo social disponible? ¿Hay alguien con quien pueda contar en momentos difíciles?
- ¿Hay consumo de sustancias u otras conductas de riesgo usadas para regularse?

## Descartar contraindicaciones

Antes de proponer trabajo de estabilización desde un abordaje generalista, confirmar la ausencia de señales de alarma (ver [[trauma-fundamentos]] y [[trauma-complejo]]): disociación severa, riesgo de autolesión o suicidio, sospecha de trastorno disociativo. Si están presentes, la estabilización en sí puede seguir siendo apropiada, pero debe hacerse en coordinación con —o derivando a— un especialista.

## Consentimiento sobre el objetivo de esta fase

Explicar al paciente que el objetivo de este trabajo es que su sistema nervioso disponga de más herramientas para regularse — no procesar ni "revivir" el trauma. Esto reduce la ansiedad anticipatoria de muchos pacientes, que temen que "hablar de esto" signifique tener que revivirlo en detalle.`,
    order: 1,
  },
  {
    id: "trauma-estabilizacion-inicio",
    disorder_id: "trauma-estabilizacion",
    phase: "inicio",
    title: "El botiquín de regulación: primeras herramientas",
    objectives: [
      "Introducir el grounding como primera herramienta de anclaje",
      "Enseñar la respiración como herramienta de regulación fisiológica",
      "Empezar a construir el mapa personal de la ventana de tolerancia",
      "Identificar y reforzar recursos ya existentes",
    ],
    content: `## Grounding: anclaje al presente

Herramienta de primera línea para interrumpir la disociación o la hiperactivación aguda. Ver el protocolo completo en [[grounding-5-sentidos]]. Practicar en sesión, en un momento de calma, no solo reservarla para el momento de crisis — la práctica repetida en estado regulado facilita que esté disponible cuando se necesite.

## Regulación fisiológica: respiración y cuerpo

La activación traumática es, en gran medida, fisiológica — por eso las herramientas puramente verbales no siempre bastan. Introducir respiración diafragmática (ver [[respiracion-diafragmatica]]) y, si el paciente lo tolera bien, relajación muscular progresiva (ver [[relajacion-muscular-progresiva]]) como herramientas de regulación del sistema nervioso autónomo.

**Precaución**: para algunas personas con trauma, cerrar los ojos o dirigir la atención hacia dentro del cuerpo puede aumentar la activación en vez de reducirla —especialmente si el cuerpo fue el "escenario" del trauma—. Ofrecer siempre alternativas (ojos abiertos, mirar un punto fijo, mantener contacto con los pies en el suelo) y verificar con el paciente qué le funciona.

## Mapa personal de la ventana de tolerancia

Empezar —se completará y refinará en la fase núcleo— a identificar con el paciente sus propias señales de hiper e hipoactivación, y qué le ayuda a volver a la regulación. Ver el protocolo completo en [[ventana-tolerancia-mapa]].

## Identificar y reforzar recursos existentes

Antes de enseñar herramientas nuevas, hacer inventario de lo que ya funciona: personas, lugares, actividades, objetos, recuerdos positivos que generan sensación de seguridad o calma. Reforzar explícitamente estos recursos como parte legítima del trabajo terapéutico, no solo como "lo que hace fuera de terapia".`,
    order: 2,
  },
  {
    id: "trauma-estabilizacion-nucleo",
    disorder_id: "trauma-estabilizacion",
    phase: "nucleo",
    title: "Trabajo de recursos y estabilización más profunda",
    objectives: [
      "Aplicar la técnica de recursos y lugar seguro",
      "Profundizar en la práctica de titulación y pendulación",
      "Consolidar el mapa personal de la ventana de tolerancia",
      "Psicoeducar sobre el panorama de enfoques especializados para una derivación informada",
    ],
    content: `## Recursos y lugar seguro (Resourcing)

Técnica central de estabilización en prácticamente todos los enfoques de trauma (EMDR, Somatic Experiencing, terapias centradas en el apego): construir e "instalar" deliberadamente una sensación de seguridad y recursos internos, a la que el paciente pueda volver de forma activa. Ver el protocolo completo en [[recursos-lugar-seguro]]. A diferencia del grounding —que ancla al presente—, el trabajo de recursos construye activamente un estado positivo al que volver.

## Titulación y pendulación en la práctica

Retomar el principio introducido en [[trauma-fundamentos]]: cuando surja contenido activador en sesión —aunque no se esté haciendo un trabajo de exposición formal—, practicar el movimiento de pendulación: acercarse brevemente al contenido, y volver deliberadamente a un recurso o a la regulación, en pequeños ciclos, en lugar de sostener la activación de forma prolongada.

## Consolidar el mapa de la ventana de tolerancia

Revisar y ampliar el mapa iniciado en la fase anterior: ¿qué señales tempranas indican que el paciente se está acercando al límite de su ventana? ¿Qué ha funcionado, de lo practicado, para volver a la regulación? Ajustar el "botiquín personal" de herramientas según lo que cada paciente encuentra efectivo — no todas las técnicas funcionan igual de bien para todo el mundo.

## Panorama de enfoques especializados (para poder derivar con criterio)

Conocer, a nivel general, en qué consisten los principales enfoques especializados en trauma —sin practicarlos sin formación— permite explicar al paciente qué le espera en una derivación y elegir la más adecuada:

- **EMDR** (Eye Movement Desensitization and Reprocessing; Shapiro, 1989): reprocesamiento del recuerdo traumático mediante estimulación bilateral (movimientos oculares u otra estimulación alternante), con protocolo estructurado en 8 fases. Requiere formación y certificación específicas.
- **Terapia de Exposición Prolongada** (Foa et al.): exposición sistemática, en imaginación y en vivo, al recuerdo y a los estímulos evitados. Muy eficaz pero requiere formación específica en el protocolo y una dosificación cuidadosa.
- **Terapia de Procesamiento Cognitivo** (Resick & Schnicke): combina elementos cognitivos con procesamiento del trauma, centrada en las creencias distorsionadas sobre el suceso ("puntos de atasco").
- **Somatic Experiencing** (Levine): trabajo centrado en la descarga de la activación fisiológica retenida, mediante seguimiento minucioso de las sensaciones corporales. Requiere formación específica extensa.
- **TF-CBT** (Trauma-Focused CBT; Cohen, Mannarino & Deblinger): protocolo estructurado específico para niños y adolescentes, con participación de cuidadores.
- **Terapia Sensoriomotriz** (Ogden): integra el cuerpo en el procesamiento del trauma desde un marco relacional.

Ninguno de estos enfoques debe practicarse sin la formación correspondiente — el valor de conocerlos, en este contexto, es exclusivamente para poder informar al paciente y derivar con criterio.`,
    order: 3,
  },
  {
    id: "trauma-estabilizacion-consolidacion",
    disorder_id: "trauma-estabilizacion",
    phase: "consolidacion",
    title: "Mantenimiento de la regulación y transición",
    objectives: [
      "Consolidar el uso autónomo de las herramientas de regulación",
      "Evaluar si el trabajo de estabilización es suficiente o si corresponde derivar para procesamiento",
      "Preparar al paciente para una eventual derivación",
      "Cerrar reforzando la regulación lograda como una adquisición estable",
    ],
    content: `## Consolidar el uso autónomo

Revisar con el paciente qué herramientas ha incorporado a su vida cotidiana, no solo a la sesión: ¿usa grounding cuando lo necesita, fuera de terapia? ¿Reconoce sus propias señales de activación con más rapidez que al inicio?

## Evaluar el paso siguiente

Con el paciente, revisar honestamente: ¿la estabilización alcanzada es suficiente para el nivel de funcionamiento que busca, o persiste un malestar significativo ligado al contenido traumático no procesado? En este segundo caso, es el momento de plantear la derivación a un enfoque especializado (ver panorama en la fase núcleo).

## Preparar la transición

Si se deriva, ayudar al paciente a que llegue a la primera cita de trauma especializado ya con recursos de regulación practicados — esto suele facilitar el trabajo posterior, ya que muchos protocolos especializados (EMDR incluido) también dedican una fase inicial a la estabilización, que en este caso ya estaría parcialmente hecha.

## Cierre

*"Da igual lo que venga después — ya tienes un sistema nervioso que sabe, cada vez mejor, cómo volver a la calma. Eso es tuyo, para siempre, independientemente del camino que sigas a partir de aquí."*

## Referencias clave de esta guía
- Ogden, P., Minton, K., & Pain, C. (2006). *Trauma and the Body: A Sensorimotor Approach to Psychotherapy.*
- Levine, P. (1997). *Waking the Tiger: Healing Trauma.*
- Shapiro, F. (2001). *Eye Movement Desensitization and Reprocessing (EMDR): Basic Principles, Protocols, and Procedures.*
- Foa, E. B., Hembree, E. A., & Rothbaum, B. O. (2007). *Prolonged Exposure Therapy for PTSD.*
- Cohen, J. A., Mannarino, A. P., & Deblinger, E. (2006). *Treating Trauma and Traumatic Grief in Children and Adolescents.*`,
    order: 4,
  },
]

export function getSessionGuidesByDisorder(disorderId: string): SessionGuide[] {
  return sessionGuides
    .filter((g) => g.disorder_id === disorderId)
    .sort((a, b) => {
      const order = { evaluacion: 0, inicio: 1, nucleo: 2, consolidacion: 3 }
      return order[a.phase] - order[b.phase]
    })
}
