import { Disorder } from "@/types"

export const disorders: Disorder[] = [
  // ── ANSIEDAD ──────────────────────────────────────────────────────────────

  {
    id: "tag",
    category_id: "ansiedad",
    name: "Trastorno de Ansiedad Generalizada",
    short_name: "TAG",
    slug: "tag",
    dsm_code: "F41.1",
    description:
      "Ansiedad y preocupación excesivas, persistentes y difíciles de controlar, sobre múltiples áreas de la vida. Acompañada de síntomas somáticos como tensión muscular, fatiga o alteraciones del sueño.",
    prevalence_notes:
      "Prevalencia 12 meses: ~3% en adultos. Más frecuente en mujeres (2:1). Inicio típico en la treintena, aunque puede aparecer en cualquier edad. Curso crónico y fluctuante.",
    differential_notes:
      "Diferencia con Ansiedad por Enfermedad: preocupación centrada exclusivamente en enfermedades. Diferencia con TOC: obsesiones intrusas egodistónicas. Diferencia con TEPT: preocupaciones ligadas al trauma. Excluir causas médicas (hipertiroidismo, cafeína).",
    dsm_criteria: {
      criteria: [
        {
          letter: "A",
          text: "Ansiedad y preocupación excesivas (expectación aprensiva) sobre diferentes actividades o eventos (como el trabajo o el rendimiento escolar) que se produce durante más días de los que ha estado ausente durante un mínimo de 6 meses.",
        },
        {
          letter: "B",
          text: "Al individuo le es difícil controlar la preocupación.",
        },
        {
          letter: "C",
          text: "La ansiedad y la preocupación se asocian a tres (o más) de los síntomas siguientes (en niños basta con uno):",
          threshold: "≥3 síntomas en adultos / ≥1 en niños",
          subcriteria: [
            { number: 1, text: "Inquietud o tensión interior" },
            { number: 2, text: "Fácil fatigabilidad" },
            { number: 3, text: "Dificultad de concentración o mente en blanco" },
            { number: 4, text: "Irritabilidad" },
            { number: 5, text: "Tensión muscular" },
            { number: 6, text: "Problemas de sueño (dificultad para conciliar o mantener el sueño, o sueño inquieto e insatisfactorio)" },
          ],
        },
        {
          letter: "D",
          text: "La ansiedad, la preocupación o los síntomas físicos causan malestar clínicamente significativo o deterioro social, laboral u en otras áreas importantes del funcionamiento.",
        },
        {
          letter: "E",
          text: "La alteración no se puede atribuir a los efectos fisiológicos de una sustancia ni a otra afección médica (p. ej., hipertiroidismo).",
        },
        {
          letter: "F",
          text: "La alteración no se explica mejor por otro trastorno mental.",
        },
      ],
      specifiers: ["Con malestar somático predominante"],
      duration_note: "≥6 meses de duración",
    },
    order: 1,
  },

  {
    id: "panico",
    category_id: "ansiedad",
    name: "Trastorno de Pánico",
    short_name: "Pánico",
    slug: "panico",
    dsm_code: "F41.0",
    description:
      "Crisis de pánico inesperadas y recurrentes seguidas de preocupación persistente por nuevas crisis o sus consecuencias, o cambios desadaptativos de comportamiento.",
    prevalence_notes:
      "Prevalencia 12 meses: 2-3%. Más frecuente en mujeres (2:1). Inicio bimodal: adolescencia tardía y mediados de los 30. Frecuente comorbilidad con agorafobia (30-40%).",
    differential_notes:
      "Crisis de pánico ≠ Trastorno de Pánico (las crisis pueden ser síntoma de otro trastorno). Excluir causas médicas: arritmias, hipertiroidismo, hipoglucemia, feocromocitoma, epilepsia. Considerar abuso de cafeína o estimulantes.",
    dsm_criteria: {
      criteria: [
        {
          letter: "A",
          text: "Crisis de pánico imprevisibles y recurrentes. Una crisis de pánico es la aparición súbita de miedo intenso o de malestar intenso que alcanza su máxima expresión en minutos y durante ese tiempo se producen cuatro (o más) de los síntomas siguientes:",
          threshold: "≥4 síntomas por crisis",
          subcriteria: [
            { number: 1, text: "Palpitaciones, golpeteo del corazón o aceleración de la frecuencia cardíaca" },
            { number: 2, text: "Sudoración" },
            { number: 3, text: "Temblor o sacudidas" },
            { number: 4, text: "Sensación de dificultad para respirar o de asfixia" },
            { number: 5, text: "Sensación de ahogamiento" },
            { number: 6, text: "Dolor o molestias en el tórax" },
            { number: 7, text: "Náuseas o malestar abdominal" },
            { number: 8, text: "Sensación de mareo, inestabilidad, aturdimiento o desmayo" },
            { number: 9, text: "Escalofríos o sensación de calor" },
            { number: 10, text: "Parestesias (entumecimiento u hormigueo)" },
            { number: 11, text: "Desrealización (sensación de irrealidad) o despersonalización (separarse de uno mismo)" },
            { number: 12, text: "Miedo a perder el control o de «volverse loco»" },
            { number: 13, text: "Miedo a morir" },
          ],
          note: "Pueden producirse síntomas específicos de la cultura (p. ej., acúfenos, dolor de cuello, cefalea, gritos o llanto incontrolable). Estos síntomas no cuentan como uno de los cuatro síntomas requeridos.",
        },
        {
          letter: "B",
          text: "Al menos a una de las crisis le han seguido un mes (o más) de uno o los dos hechos siguientes:",
          subcriteria: [
            { number: 1, text: "Inquietud o preocupación continua acerca de otras crisis de pánico o de sus consecuencias (p. ej., perder el control, tener un ataque al corazón, «volverse loco»)" },
            { number: 2, text: "Un cambio significativo de mala adaptación en el comportamiento relacionado con las crisis (p. ej., comportamientos destinados a evitar las crisis de pánico, como evitación del ejercicio o de las situaciones no familiares)" },
          ],
        },
        {
          letter: "C",
          text: "La alteración no se puede atribuir a los efectos fisiológicos de una sustancia ni a otra afección médica.",
        },
        {
          letter: "D",
          text: "La alteración no se explica mejor por otro trastorno mental.",
        },
      ],
      specifiers: ["Con agorafobia (codificar aparte)", "Sin agorafobia"],
    },
    order: 2,
  },

  {
    id: "agorafobia",
    category_id: "ansiedad",
    name: "Agorafobia",
    short_name: "Agorafobia",
    slug: "agorafobia",
    dsm_code: "F40.00",
    description:
      "Miedo o ansiedad intensa en ≥2 de las siguientes situaciones: transporte público, espacios abiertos, espacios cerrados, estar en fila o en una multitud, y estar fuera de casa solo. La persona teme o evita estas situaciones por pensar que podría ser difícil escapar o que no podría disponer de ayuda.",
    prevalence_notes:
      "Prevalencia 12 meses: ~1.7%. Inicio generalmente antes de los 35 años. Curso crónico sin tratamiento. Mayor discapacidad funcional que otros trastornos de ansiedad.",
    differential_notes:
      "Distinguir de Fobia Específica situacional. Si los criterios de Trastorno de Pánico también se cumplen, ambos diagnósticos se codifican por separado. Excluir ansiedad por separación (miedo a alejarse de figuras de apego vs. miedo a la situación por si misma).",
    dsm_criteria: {
      criteria: [
        {
          letter: "A",
          text: "Miedo o ansiedad intensa acerca de dos (o más) de las cinco situaciones siguientes:",
          threshold: "≥2 situaciones",
          subcriteria: [
            { number: 1, text: "Uso del transporte público (p. ej., automóviles, autobuses, trenes, barcos, aviones)" },
            { number: 2, text: "Estar en espacios abiertos (p. ej., zonas de estacionamiento, mercados, puentes)" },
            { number: 3, text: "Estar en sitios cerrados (p. ej., tiendas, teatros, cines)" },
            { number: 4, text: "Hacer cola o estar en medio de una multitud" },
            { number: 5, text: "Estar fuera de casa solo" },
          ],
        },
        {
          letter: "B",
          text: "El individuo teme o evita estas situaciones debido a la idea de que escapar podría ser difícil o que podría no disponer de ayuda en caso de desarrollar síntomas de pánico u otros síntomas incapacitantes o humillantes.",
        },
        {
          letter: "C",
          text: "Las situaciones agorafóbicas casi siempre provocan miedo o ansiedad.",
        },
        {
          letter: "D",
          text: "Las situaciones agorafóbicas se evitan activamente, requieren la presencia de un acompañante o se soportan con miedo o ansiedad intensa.",
        },
        {
          letter: "E",
          text: "El miedo o la ansiedad es desproporcionado al peligro real que plantean las situaciones agorafóbicas y al contexto sociocultural.",
        },
        {
          letter: "F",
          text: "El miedo, la ansiedad o la evitación es continuo, y dura típicamente 6 o más meses.",
        },
        {
          letter: "G",
          text: "El miedo, la ansiedad o la evitación causa malestar clínicamente significativo o deterioro en lo social, laboral u otras áreas importantes del funcionamiento.",
        },
        {
          letter: "H",
          text: "Si existe otra afección médica (p. ej., enfermedad intestinal inflamatoria, enfermedad de Parkinson), el miedo, la ansiedad o la evitación es claramente excesiva.",
        },
        {
          letter: "I",
          text: "El miedo, la ansiedad o la evitación no se explica mejor por los síntomas de otro trastorno mental.",
        },
      ],
      duration_note: "≥6 meses",
    },
    order: 3,
  },

  {
    id: "fobia-social",
    category_id: "ansiedad",
    name: "Trastorno de Ansiedad Social (Fobia Social)",
    short_name: "Fobia Social",
    slug: "fobia-social",
    dsm_code: "F40.10",
    description:
      "Miedo o ansiedad intensa en situaciones sociales en las que el individuo puede ser expuesto al escrutinio por parte de otras personas. El individuo teme actuar de cierta manera o mostrar síntomas de ansiedad que se valoren negativamente.",
    prevalence_notes:
      "Prevalencia 12 meses: ~7%. Uno de los trastornos de ansiedad más prevalentes. Inicio típico: adolescencia (13 años de media). Curso crónico si no se trata.",
    differential_notes:
      "Diferencia de timidez normal: la fobia social causa deterioro funcional significativo. TAG: preocupación en múltiples dominios, no solo social. Trastorno Evitativo de la Personalidad: versión más severa y generalizada del mismo espectro.",
    dsm_criteria: {
      criteria: [
        {
          letter: "A",
          text: "Miedo o ansiedad intensa en una o más situaciones sociales en las que el individuo está expuesto al posible examen por parte de otras personas. Algunos ejemplos son las interacciones sociales (p. ej., mantener una conversación, reunirse con personas extrañas), ser observado (p. ej., comiendo o bebiendo) y actuar delante de otras personas (p. ej., dar una charla).",
          note: "En los niños, la ansiedad se puede producir en las reuniones con individuos de su misma edad y no solamente en la interacción con los adultos.",
        },
        {
          letter: "B",
          text: "El individuo tiene miedo de actuar de cierta manera o de mostrar síntomas de ansiedad que se valoren negativamente (es decir, que lo humillen o avergüencen; que se traduzca en rechazo o que ofenda a otras personas).",
        },
        {
          letter: "C",
          text: "Las situaciones sociales casi siempre provocan miedo o ansiedad.",
        },
        {
          letter: "D",
          text: "Las situaciones sociales se evitan o resisten con miedo o ansiedad intensa.",
        },
        {
          letter: "E",
          text: "El miedo o la ansiedad son desproporcionados a la amenaza real planteada por la situación social y al contexto sociocultural.",
        },
        {
          letter: "F",
          text: "El miedo, la ansiedad o la evitación es persistente, y dura típicamente seis o más meses.",
        },
        {
          letter: "G",
          text: "El miedo, la ansiedad o la evitación causa malestar clínicamente significativo o deterioro en lo social, laboral u otras áreas importantes del funcionamiento.",
        },
        {
          letter: "H",
          text: "El miedo, la ansiedad o la evitación no se puede atribuir a los efectos fisiológicos de una sustancia ni a otra afección médica.",
        },
        {
          letter: "I",
          text: "El miedo, la ansiedad o la evitación no se explica mejor por los síntomas de otro trastorno mental.",
        },
        {
          letter: "J",
          text: "Si existe otra afección médica (p. ej., enfermedad de Parkinson, obesidad, desfiguración por quemaduras o lesiones) el miedo, la ansiedad o la evitación están claramente no relacionados o son excesivos.",
        },
      ],
      specifiers: ["Solo de actuación: el miedo se limita a hablar o actuar en público"],
      duration_note: "≥6 meses",
    },
    order: 4,
  },

  {
    id: "fobia-especifica",
    category_id: "ansiedad",
    name: "Fobia Específica",
    short_name: "Fobia Específica",
    slug: "fobia-especifica",
    dsm_code: "F40.2x",
    description:
      "Miedo o ansiedad intensa por un objeto o situación específica (animal, entorno natural, sangre/inyección/herida, situaciones como aviones o ascensores, u otros), que se evita activamente o se soporta con intensa ansiedad.",
    prevalence_notes:
      "Prevalencia 12 meses: 7-9%. Inicio temprano (infancia). Curso persistente sin tratamiento. Los tipos 'animal' y 'entorno natural' tienen inicio más temprano; el tipo 'situacional' (aviones, ascensores) aparece más tarde.",
    differential_notes:
      "Diferencia de Agorafobia: en la fobia específica el miedo se limita a una situación concreta. Si el miedo en situaciones agorafóbicas es solo por una situación, considerar fobia específica. TAG: preocupación difusa, no limitada a un estímulo.",
    dsm_criteria: {
      criteria: [
        {
          letter: "A",
          text: "Miedo o ansiedad intensa por un objeto o situación específica (p. ej., volar, alturas, animales, administración de una inyección, ver sangre).",
          note: "En niños, el miedo o la ansiedad puede expresarse con llanto, rabietas, quedarse paralizados o aferrarse.",
        },
        {
          letter: "B",
          text: "El objeto o la situación fóbica casi siempre provoca miedo o ansiedad inmediata.",
        },
        {
          letter: "C",
          text: "El objeto o la situación fóbica se evita o resiste activamente con miedo o ansiedad intensa.",
        },
        {
          letter: "D",
          text: "El miedo o la ansiedad es desproporcionado al peligro real que plantea el objeto o la situación específica y al contexto sociocultural.",
        },
        {
          letter: "E",
          text: "El miedo, la ansiedad o la evitación es persistente, y dura típicamente seis o más meses.",
        },
        {
          letter: "F",
          text: "El miedo, la ansiedad o la evitación causa malestar clínicamente significativo o deterioro en lo social, laboral u otras áreas importantes del funcionamiento.",
        },
        {
          letter: "G",
          text: "La alteración no se explica mejor por los síntomas de otro trastorno mental.",
        },
      ],
      specifiers: [
        "Animal (p. ej., arañas, insectos, perros)",
        "Entorno natural (p. ej., alturas, tormentas, agua)",
        "Sangre-inyección-herida (p. ej., agujas, procedimientos médicos invasivos)",
        "Situacional (p. ej., aviones, ascensores, recintos cerrados)",
        "Otro (p. ej., situaciones que pueden llevar al ahogamiento, vómitos, o adquirir una enfermedad)",
      ],
      duration_note: "≥6 meses",
    },
    order: 5,
  },

  {
    id: "ansiedad-separacion",
    category_id: "ansiedad",
    name: "Trastorno de Ansiedad de Separación",
    short_name: "Ansiedad Separación",
    slug: "ansiedad-separacion",
    dsm_code: "F93.0",
    description:
      "Miedo o ansiedad excesivos e inapropiados para el nivel de desarrollo del individuo, concernientes a su separación de las personas a las que está vinculado. No se limita a la infancia: puede diagnosticarse en adultos.",
    prevalence_notes:
      "Prevalencia 12 meses: 4% en niños, 1.6% en adultos. En adultos suele iniciarse en la etapa adulta, sin necesariamente haber tenido el trastorno de niño. Puede contribuir a evitación de situaciones laborales o sociales.",
    differential_notes:
      "Diferencia de Agorafobia: en la ansiedad de separación el miedo se centra en alejarse de figuras de apego, no en las situaciones en sí. TAG: preocupación difusa. TEPT: ansiedad relacionada con el trauma.",
    dsm_criteria: {
      criteria: [
        {
          letter: "A",
          text: "Miedo o ansiedad excesiva e inapropiada para el nivel de desarrollo del individuo concerniente a su separación de aquellas personas por las que siente apego, puesta de manifiesto por al menos tres de las siguientes circunstancias:",
          threshold: "≥3 de las siguientes",
          subcriteria: [
            { number: 1, text: "Malestar excesivo y recurrente cuando se prevé o se vive una separación del hogar o de las figuras de mayor apego" },
            { number: 2, text: "Preocupación excesiva y persistente por la posible pérdida de las figuras de mayor apego o de que estas puedan sufrir un posible daño, como una enfermedad, daño, calamidades o muerte" },
            { number: 3, text: "Preocupación excesiva y persistente por la posibilidad de que un acontecimiento adverso (p. ej., perderse, ser raptado, tener un accidente, enfermar) cause la separación de una figura de gran apego" },
            { number: 4, text: "Resistencia o rechazo persistente a salir, lejos de casa, al trabajo, al colegio o a otro lugar por miedo a la separación" },
            { number: 5, text: "Miedo excesivo y persistente o resistencia a estar solo o sin las figuras de mayor apego en casa o en otros lugares" },
            { number: 6, text: "Resistencia o rechazo persistente a dormir fuera de casa o a dormir sin estar cerca de una figura de gran apego" },
            { number: 7, text: "Pesadillas repetidas sobre el tema de la separación" },
            { number: 8, text: "Quejas repetidas de síntomas físicos (p. ej., cefaleas, dolores de estómago, náuseas, vómitos) cuando se produce o se prevé la separación de las figuras de mayor apego" },
          ],
        },
        {
          letter: "B",
          text: "El miedo, la ansiedad o la evitación es persistente, dura al menos cuatro semanas en niños y adolescentes, y típicamente seis o más meses en adultos.",
        },
        {
          letter: "C",
          text: "La alteración causa malestar clínicamente significativo o deterioro en lo social, académico, laboral u otras áreas importantes del funcionamiento.",
        },
        {
          letter: "D",
          text: "La alteración no se explica mejor por otro trastorno mental.",
        },
      ],
      duration_note: "≥4 semanas en niños/adolescentes; ≥6 meses en adultos",
    },
    order: 6,
  },

  // ── DEPRESIÓN ─────────────────────────────────────────────────────────────

  {
    id: "tdm",
    category_id: "depresion",
    name: "Trastorno Depresivo Mayor",
    short_name: "TDM",
    slug: "tdm",
    dsm_code: "F32 / F33",
    description:
      "Episodios depresivos mayores caracterizados por estado de ánimo deprimido o pérdida de interés/placer, junto con síntomas asociados que causan deterioro significativo del funcionamiento.",
    prevalence_notes:
      "Prevalencia 12 meses: ~7% en adultos. Más frecuente en mujeres (3:2). Inicio típico: 20-30 años. Curso recurrente en el 60% de los casos. Principal causa de discapacidad mundial.",
    differential_notes:
      "Excluir episodio maníaco/hipomaníaco (→ Trastorno Bipolar). Diferenciar de Distimia (duración >2 años, síntomas menos intensos). Excluir causas médicas (hipotiroidismo, anemia). Duelo: en DSM-5 el duelo NO excluye el diagnóstico de TDM.",
    dsm_criteria: {
      criteria: [
        {
          letter: "A",
          text: "Cinco (o más) de los síntomas siguientes han estado presentes durante el mismo período de dos semanas y representan un cambio del funcionamiento anterior; al menos uno de los síntomas es (1) estado de ánimo deprimido o (2) pérdida de interés o de placer:",
          threshold: "≥5 síntomas, al menos uno debe ser (1) o (2)",
          subcriteria: [
            { number: 1, text: "Estado de ánimo deprimido la mayor parte del día, casi todos los días, según se desprende de la información subjetiva o de la observación por parte de otras personas" },
            { number: 2, text: "Disminución importante del interés o el placer por todas o casi todas las actividades la mayor parte del día, casi todos los días" },
            { number: 3, text: "Pérdida importante de peso sin hacer dieta o aumento de peso, o disminución o aumento del apetito casi todos los días" },
            { number: 4, text: "Insomnio o hipersomnia casi todos los días" },
            { number: 5, text: "Agitación o retraso psicomotor casi todos los días (observable por parte de otros, no simplemente la sensación subjetiva de inquietud o de enlentecimiento)" },
            { number: 6, text: "Fatiga o pérdida de energía casi todos los días" },
            { number: 7, text: "Sentimiento de inutilidad o culpa excesiva o inapropiada (que puede ser delirante) casi todos los días (no simplemente el autoreproche o culpa por estar enfermo)" },
            { number: 8, text: "Disminución de la capacidad para pensar o concentrarse, o para tomar decisiones, casi todos los días" },
            { number: 9, text: "Pensamientos de muerte recurrentes (no solo miedo a la muerte), ideas suicidas recurrentes sin un plan determinado, intento de suicidio o un plan específico para llevarlo a cabo" },
          ],
        },
        {
          letter: "B",
          text: "Los síntomas causan malestar clínicamente significativo o deterioro en lo social, laboral u otras áreas importantes del funcionamiento.",
        },
        {
          letter: "C",
          text: "El episodio no se puede atribuir a los efectos fisiológicos de una sustancia o de otra afección médica.",
        },
        {
          letter: "D",
          text: "El episodio de depresión mayor no se explica mejor por un trastorno esquizoafectivo, esquizofrenia, trastorno esquizofreniforme, trastorno delirante, u otro trastorno especificado o no especificado del espectro de la esquizofrenia y otros trastornos psicóticos.",
        },
        {
          letter: "E",
          text: "Nunca ha habido un episodio maníaco o hipomaníaco.",
        },
      ],
      specifiers: [
        "Con características ansiosas",
        "Con características mixtas",
        "Con melancolía",
        "Con características atípicas",
        "Con características psicóticas congruentes con el estado de ánimo",
        "Con características psicóticas no congruentes con el estado de ánimo",
        "Con catatonía",
        "Con inicio en el periparto",
        "Con patrón estacional",
        "Episodio único / Recurrente",
      ],
      duration_note: "≥2 semanas (duración del episodio)",
    },
    order: 1,
  },

  {
    id: "distimia",
    category_id: "depresion",
    name: "Trastorno Depresivo Persistente (Distimia)",
    short_name: "Distimia",
    slug: "distimia",
    dsm_code: "F34.1",
    description:
      "Estado de ánimo deprimido durante la mayor parte del día, más días que no, durante al menos 2 años (1 año en niños/adolescentes). Sintomatología menos intensa que el TDM pero más crónica.",
    prevalence_notes:
      "Prevalencia 12 meses: ~2%. Inicio temprano (antes de los 21 años) en el 50% de los casos. Asociado a mayor cronicidad y deterioro funcional acumulado que el TDM. Alta comorbilidad con TDM ('doble depresión').",
    differential_notes:
      "TDM: episódico, síntomas más intensos. Si se cumplen criterios de TDM durante la distimia, se diagnostican ambos ('doble depresión'). Trastorno Bipolar II: periodos de hipomanía. Trastorno de Personalidad: patrón de funcionamiento general, no solo estado de ánimo.",
    dsm_criteria: {
      criteria: [
        {
          letter: "A",
          text: "Estado de ánimo deprimido durante la mayor parte del día, presente más días que los que está ausente, según se desprende de la información subjetiva o de la observación por parte de otras personas, durante un mínimo de dos años.",
          note: "En niños y adolescentes, el estado de ánimo puede ser irritable y la duración ha de ser como mínimo de un año.",
        },
        {
          letter: "B",
          text: "Presencia, durante la depresión, de dos (o más) de los síntomas siguientes:",
          threshold: "≥2 síntomas",
          subcriteria: [
            { number: 1, text: "Poco apetito o sobrealimentación" },
            { number: 2, text: "Insomnio o hipersomnia" },
            { number: 3, text: "Poca energía o fatiga" },
            { number: 4, text: "Baja autoestima" },
            { number: 5, text: "Dificultad para concentrarse o para tomar decisiones" },
            { number: 6, text: "Sentimientos de desesperanza" },
          ],
        },
        {
          letter: "C",
          text: "Durante el período de dos años (un año en niños y adolescentes) de la alteración, el individuo nunca ha estado sin los síntomas de los Criterios A y B durante más de dos meses seguidos.",
        },
        {
          letter: "D",
          text: "Los criterios para el trastorno de depresión mayor pueden estar continuamente presentes durante dos años.",
        },
        {
          letter: "E",
          text: "Nunca ha habido un episodio maníaco o un episodio hipomaníaco, y nunca se han cumplido los criterios para el trastorno ciclotímico.",
        },
        {
          letter: "F",
          text: "La alteración no se explica mejor por un trastorno esquizoafectivo persistente, esquizofrenia, trastorno delirante, u otro trastorno especificado o no especificado del espectro de la esquizofrenia y otros trastornos psicóticos.",
        },
        {
          letter: "G",
          text: "Los síntomas no se pueden atribuir a los efectos fisiológicos de una sustancia o a otra afección médica.",
        },
        {
          letter: "H",
          text: "Los síntomas causan malestar clínicamente significativo o deterioro en lo social, laboral u otras áreas importantes del funcionamiento.",
        },
      ],
      specifiers: [
        "Con estado de ánimo ansioso",
        "Con características mixtas",
        "Con características melancólicas",
        "Con características atípicas",
        "Con características psicóticas congruentes con el estado de ánimo",
        "Con características psicóticas no congruentes con el estado de ánimo",
        "Con inicio temprano: antes de los 21 años",
        "Con inicio tardío: a partir de los 21 años",
        "Con síndrome distímico puro",
        "Con episodio de depresión mayor persistente",
        "Con episodios de depresión mayor intermitentes, con episodio actual",
        "Con episodios de depresión mayor intermitentes, sin episodio actual",
      ],
      duration_note: "≥2 años en adultos / ≥1 año en niños/adolescentes",
    },
    order: 2,
  },

  {
    id: "tdpm",
    category_id: "depresion",
    name: "Trastorno Disfórico Premenstrual",
    short_name: "TDPM",
    slug: "tdpm",
    dsm_code: "N94.3",
    description:
      "En la mayoría de los ciclos menstruales, al menos cinco síntomas en la última semana antes del inicio de la menstruación, que empiezan a mejorar a los pocos días del inicio y se minimizan o desaparecen en la semana posterior a la menstruación.",
    prevalence_notes:
      "Prevalencia 12 meses: 1.8-5.8% de mujeres en edad fértil. Importante no confundir con el síndrome premenstrual (SPM), que es menos grave y no cumple criterios de deterioro funcional. El TDPM se asocia a mayor riesgo de TDM.",
    differential_notes:
      "SPM: síntomas similares pero sin criterio de deterioro funcional significativo. TDM con inicio premenstrual: síntomas presentes fuera de la fase lútea también. Trastorno Bipolar: los ciclos no siguen el patrón menstrual.",
    dsm_criteria: {
      criteria: [
        {
          letter: "A",
          text: "En la mayoría de los ciclos menstruales, al menos cinco síntomas han de estar presentes en la última semana antes del inicio de la menstruación, empezar a mejorar unos pocos días después del inicio de la menstruación y hacerse mínimos o desaparecer en la semana después de la menstruación.",
        },
        {
          letter: "B",
          text: "Uno (o más) de los síntomas siguientes han de estar presentes:",
          threshold: "≥1 de los síntomas del grupo B",
          subcriteria: [
            { number: 1, text: "Labilidad afectiva intensa (p. ej., cambios de humor; de repente está triste o llorosa, o aumento de la sensibilidad al rechazo)" },
            { number: 2, text: "Irritabilidad intensa, o enfado o aumento de los conflictos interpersonales" },
            { number: 3, text: "Estado de ánimo intensamente deprimido, sentimiento de desesperanza, o ideas de autodesprecio" },
            { number: 4, text: "Ansiedad, tensión y/o sensación intensa de estar excitada o con los nervios a flor de piel" },
          ],
        },
        {
          letter: "C",
          text: "Además, uno (o más) de los síntomas siguientes han de estar presentes para alcanzar un total de cinco síntomas combinados de los Criterios B y C:",
          subcriteria: [
            { number: 1, text: "Disminución del interés por las actividades habituales (p. ej., trabajo, escuela, amigos, aficiones)" },
            { number: 2, text: "Dificultad subjetiva de concentración" },
            { number: 3, text: "Letargo, fatigabilidad fácil o intensa falta de energía" },
            { number: 4, text: "Cambio importante del apetito, sobrealimentación o antojos de alimentos específicos" },
            { number: 5, text: "Hipersomnia o insomnio" },
            { number: 6, text: "Sensación de estar agobiada o sin control" },
            { number: 7, text: "Síntomas físicos como dolor o tumefacción mamaria, dolor articular o muscular, sensación de «hinchazón» o aumento de peso" },
          ],
        },
        {
          letter: "D",
          text: "Los síntomas se asocian a malestar clínicamente significativo o interferencia en el trabajo, la escuela, las actividades sociales habituales o la relación con otras personas.",
        },
        {
          letter: "E",
          text: "La alteración no es simplemente una exacerbación de los síntomas de otro trastorno.",
        },
        {
          letter: "F",
          text: "El Criterio A debe confirmarse mediante valoraciones diarias prospectivas durante al menos dos ciclos sintomáticos.",
        },
        {
          letter: "G",
          text: "Los síntomas no se pueden atribuir a los efectos fisiológicos de una sustancia o de otra afección médica.",
        },
      ],
      duration_note: "Última semana de la fase lútea; confirmación prospectiva en ≥2 ciclos",
    },
    order: 3,
  },

  // ── DUELO ─────────────────────────────────────────────────────────────────

  {
    id: "duelo",
    category_id: "duelo",
    name: "Duelo",
    short_name: "Duelo",
    slug: "duelo",
    dsm_code: null,
    description:
      "Proceso de adaptación ante la pérdida de algo o alguien significativo: fallecimiento de un ser querido, ruptura sentimental, pérdida de un trabajo, de la salud, etc. No es un trastorno mental per se, pero puede requerir acompañamiento terapéutico.",
    prevalence_notes:
      "El duelo es una experiencia universal. Aproximadamente el 10-15% de los casos evoluciona hacia un Trastorno de Duelo Prolongado (TDP), especialmente ante pérdidas traumáticas. La ruptura sentimental es una de las pérdidas más reportadas en consulta.",
    differential_notes:
      "Duelo normal vs. Duelo Prolongado (TDP, DSM-5-TR): el TDP implica síntomas de duelo intensos que persisten >12 meses (>6 en niños) tras la pérdida y causan deterioro funcional. El TDM puede coexistir con el duelo.",
    dsm_criteria: null,
    order: 1,
  },

  // ── RELACIONAL ────────────────────────────────────────────────────────────

  {
    id: "problemas-pareja",
    category_id: "relacional",
    name: "Problemas Relacionales de Pareja",
    short_name: "Pareja",
    slug: "problemas-pareja",
    dsm_code: null,
    description:
      "Dificultades en la relación de pareja: conflictos recurrentes, problemas de comunicación, infidelidad, desequilibrios de poder, distancia emocional, celos, dependencia emocional o proceso de separación.",
    prevalence_notes:
      "Los problemas de pareja son uno de los motivos de consulta más frecuentes. Las investigaciones de Gottman identifican cuatro predictores de ruptura: crítica, desprecio, actitud defensiva y bloqueo emocional ('Los Cuatro Jinetes').",
    differential_notes:
      "Descartar Trastorno de Personalidad (especialmente límite o narcisista) cuando los patrones son rígidos y egosintónicos. Violencia de género: requiere evaluación de seguridad y protocolo específico.",
    dsm_criteria: null,
    order: 1,
  },

  {
    id: "problemas-familia",
    category_id: "relacional",
    name: "Problemas Relacionales Familiares",
    short_name: "Familia",
    slug: "problemas-familia",
    dsm_code: null,
    description:
      "Dificultades en el sistema familiar: comunicación disfuncional, roles rígidos o caóticos, límites inadecuados (fusión o desconexión), conflictos entre padres e hijos, dinámicas de triangulación o parentalización.",
    prevalence_notes:
      "Las dinámicas familiares disfuncionales son un factor de riesgo transversal para múltiples trastornos. La terapia familiar sistémica y los enfoques estructurales tienen evidencia sólida para estos problemas.",
    differential_notes:
      "Evaluar si los problemas relacionales son consecuencia o causa de un trastorno individual (ej. TDM, TDAH, alcohol). En menores, contemplar el impacto en el desarrollo. Descartar situaciones de negligencia o maltrato.",
    dsm_criteria: null,
    order: 2,
  },

  // ── AUTOESTIMA ────────────────────────────────────────────────────────────

  {
    id: "autoestima",
    category_id: "autoestima",
    name: "Baja Autoestima y Autoconcepto",
    short_name: "Autoestima",
    slug: "autoestima",
    dsm_code: null,
    description:
      "Valoración global negativa de uno mismo: creencias de incompetencia, inutilidad o indignidad. Frecuentemente asociada a autocrítica excesiva, miedo al juicio, perfeccionismo y dificultades para establecer límites.",
    prevalence_notes:
      "La baja autoestima no es un diagnóstico DSM pero es un factor transversal presente en la mayoría de los trastornos (depresión, ansiedad social, TLP, trastornos alimentarios). La autoestima se construye en la infancia y se consolida en la adolescencia.",
    differential_notes:
      "Diferencia de TDM: en la depresión la baja autoestima es episódica y parte de un cuadro más amplio. En la baja autoestima crónica, el patrón es estable y egosintónico. Evaluar si hay un Trastorno de Personalidad subyacente.",
    dsm_criteria: null,
    order: 1,
  },

  // ── APEGO ─────────────────────────────────────────────────────────────────

  {
    id: "apego-teoria",
    category_id: "apego",
    name: "Teoría del Apego: Fundamentos y Tipos",
    short_name: "Teoría del Apego",
    slug: "apego-teoria",
    dsm_code: null,
    description:
      "Modelo de Bowlby y Ainsworth sobre el vínculo temprano y su continuidad en la vida adulta. Los estilos de apego (seguro, ansioso, evitativo, desorganizado) como plantilla relacional aprendida en la infancia.",
    prevalence_notes:
      "En muestras normativas de adultos (Mickelson, Kessler & Shaver, 1997): ~59% seguro, ~25% evitativo, ~11% ansioso, resto desorganizado/no clasificable. En la infancia (Ainsworth et al., 1978; Main & Solomon, 1986): ~60-65% seguro, ~15-20% evitativo, ~10% ansioso-ambivalente, ~15% desorganizado (mucho mayor en muestras de maltrato).",
    differential_notes:
      "No es un diagnóstico DSM: es un marco transdiagnóstico que ayuda a comprender el origen y el mantenimiento de patrones presentes en muchos cuadros (ansiedad, depresión, problemas de pareja, TLP). Útil como lente de formulación de caso, no como categoría diagnóstica en sí misma.",
    dsm_criteria: null,
    order: 1,
  },
  {
    id: "apego-ansioso",
    category_id: "apego",
    name: "Apego Ansioso-Preocupado",
    short_name: "Apego Ansioso",
    slug: "apego-ansioso",
    dsm_code: null,
    description:
      "Estilo de apego caracterizado por hipervigilancia hacia la disponibilidad del otro, miedo al abandono y necesidad intensa de proximidad y validación en las relaciones cercanas.",
    prevalence_notes:
      "~10-15% de la población adulta en muestras normativas (Mickelson, Kessler & Shaver, 1997). Más frecuente en personas con historia de crianza inconsistente o impredecible por parte de los cuidadores primarios.",
    differential_notes:
      "Diferenciar del Trastorno de Personalidad Dependiente (patrón más generalizado y rígido, no limitado a relaciones íntimas) y de la fase aguda de un trastorno de ansiedad. El apego ansioso es un patrón relacional específico, diana legítima de intervención aunque no sea un diagnóstico clínico per se.",
    dsm_criteria: null,
    order: 2,
  },
  {
    id: "apego-evitativo",
    category_id: "apego",
    name: "Apego Evitativo (Desactivador)",
    short_name: "Apego Evitativo",
    slug: "apego-evitativo",
    dsm_code: null,
    description:
      "Estilo de apego caracterizado por la desactivación de las necesidades de vinculación, incomodidad con la intimidad y la dependencia, y autosuficiencia compulsiva como estrategia de regulación emocional.",
    prevalence_notes:
      "~15-25% de la población adulta en muestras normativas (Mickelson, Kessler & Shaver, 1997). Asociado con frecuencia a una crianza que rechazó o desalentó la expresión emocional y la búsqueda de consuelo.",
    differential_notes:
      "Diferenciar de rasgos de personalidad esquizoide (menor deseo subyacente de conexión) y del Trastorno de Personalidad Evitativa (centrado en el miedo al juicio social, no específicamente en la intimidad relacional). Explorar si hay un deseo de conexión enmascarado por la desactivación (lo más frecuente) o una ausencia genuina de interés.",
    dsm_criteria: null,
    order: 3,
  },
  {
    id: "apego-dinamicas",
    category_id: "apego",
    name: "Dinámicas entre Estilos de Apego y Roles Relacionales",
    short_name: "Dinámicas de Apego",
    slug: "apego-dinamicas",
    dsm_code: null,
    description:
      "Cómo interactúan entre sí los diferentes estilos de apego en las relaciones adultas (el ciclo perseguidor-distanciador), y los roles relacionales recurrentes del Triángulo Dramático de Karpman (víctima, perseguidor, salvador) que pueden reproducir patrones de vinculación temprana.",
    prevalence_notes:
      "No es un cuadro clínico en sí mismo, sino un marco de análisis relacional aplicable especialmente en terapia de pareja y familiar, y en el trabajo individual sobre patrones repetidos en las relaciones.",
    differential_notes:
      "El Triángulo Dramático (Karpman, 1968) es una herramienta del análisis transaccional, no una clasificación clínica formal; se usa aquí de forma integrada con la teoría del apego por su utilidad práctica para nombrar roles relacionales rígidos.",
    dsm_criteria: null,
    order: 4,
  },

  // ── IMAGEN CORPORAL Y ALIMENTACIÓN ───────────────────────────────────────

  {
    id: "imagen-corporal-alimentacion",
    category_id: "cuerpo-alimentacion",
    name: "Imagen Corporal y Relación con la Alimentación (abordaje no especializado)",
    short_name: "Imagen Corporal",
    slug: "imagen-corporal-alimentacion",
    dsm_code: null,
    description:
      "Guía de mínimos para trabajar la insatisfacción corporal y la relación con la comida cuando aparecen como parte de otro proceso terapéutico (autoestima, ansiedad, depresión, posparto, etc.), sin que constituyan un Trastorno de la Conducta Alimentaria. Incluye criterios explícitos de cribado y derivación.",
    prevalence_notes:
      "La insatisfacción corporal subclínica es extremadamente prevalente (diversas encuestas la sitúan por encima del 50% de mujeres adultas, y en aumento en hombres) y no siempre progresa a un TCA, pero es un factor de riesgo conocido. Los TCA con diagnóstico formal (Anorexia, Bulimia, Trastorno por Atracón) requieren equipo especializado (nutrición clínica, psiquiatría, medicina) y quedan fuera del alcance de esta guía.",
    differential_notes:
      "Diferenciar activamente de un TCA instaurado mediante cribado (SCOFF, EAT-26) ante cualquier sospecha. Señales de alarma para derivación inmediata: restricción alimentaria marcada, conductas compensatorias (vómito autoinducido, laxantes, ejercicio compulsivo, ayunos prolongados), atracones recurrentes con pérdida de control, pérdida de peso significativa o rápida, amenorrea, mareos o síncopes, y preocupación por el peso/la comida que ocupa la mayor parte del día. Ante cualquiera de estos signos: derivar a un equipo especializado y no abordarlo desde un marco generalista.",
    dsm_criteria: null,
    order: 1,
  },

  // ── TRAUMA ────────────────────────────────────────────────────────────────

  {
    id: "trauma-fundamentos",
    category_id: "trauma",
    name: "Fundamentos del Trauma: Neurobiología y Modelo de Fases",
    short_name: "Fundamentos del Trauma",
    slug: "trauma-fundamentos",
    dsm_code: null,
    description:
      "Marco teórico de base para entender qué es el trauma a nivel neurobiológico y cómo se organiza el trabajo terapéutico en fases (Herman, 1992): seguridad y estabilización → procesamiento del recuerdo → reconexión. Este modelo de fases es el que determina qué es seguro trabajar sin formación especializada y en qué punto corresponde derivar.",
    prevalence_notes:
      "La exposición a al menos un evento potencialmente traumático a lo largo de la vida es muy alta (estimaciones por encima del 70% de la población). La reacción al trauma es enormemente variable y depende tanto de la naturaleza del suceso como de factores de vulnerabilidad y protección previos y posteriores (apoyo social, historia de apego, trauma previo) — la mayoría de las reacciones traumáticas que aparecen en consulta no cumplen criterios de un cuadro clínico formal, y no por eso dejan de requerir un abordaje cuidadoso.",
    differential_notes:
      "No es un diagnóstico en sí mismo, sino el marco conceptual que sostiene el resto de la categoría. Ver [[trauma-complejo]] para presentaciones ligadas a trauma prolongado o del desarrollo, y [[trauma-estabilizacion]] para el conjunto de herramientas seguras de aplicación generalista.",
    dsm_criteria: null,
    order: 1,
  },
  {
    id: "trauma-complejo",
    category_id: "trauma",
    name: "Trauma Complejo (TEPT Complejo)",
    short_name: "Trauma Complejo",
    slug: "trauma-complejo",
    dsm_code: null,
    description:
      "Presentación clínica asociada a trauma prolongado, repetido o del desarrollo (maltrato infantil, violencia doméstica sostenida, cautiverio), que añade a los síntomas nucleares del TEPT alteraciones marcadas en la regulación emocional, el autoconcepto y las relaciones interpersonales. Reconocido como diagnóstico formal en la CIE-11 (6B41), no incluido como categoría separada en el DSM-5.",
    prevalence_notes:
      "Más frecuente en supervivientes de trauma interpersonal prolongado y de inicio temprano (maltrato infantil, negligencia, violencia de pareja sostenida) que en trauma de suceso único. Con frecuencia coexiste con trastornos disociativos, TLP y dificultades de apego significativas — ver también [[apego-teoria]] y [[apego-dinamicas]].",
    differential_notes:
      "Diferenciar del trauma de suceso único por la presencia de alteraciones de la autoorganización (DSO): desregulación afectiva marcada, autoconcepto negativo persistente ('estoy dañado/a, sin valor'), y dificultades relacionales graves (evitar o buscar relaciones de forma desregulada). Diferenciar de TLP: hay solapamiento importante y hoy se debate si son constructos distintos o un espectro común; el trauma complejo requiere una historia de trauma identificable como eje central. Cualquier sospecha de trastorno disociativo (amnesia extensa, fragmentación de la identidad) requiere derivación a especialista en trauma y disociación.",
    dsm_criteria: null,
    order: 2,
  },
  {
    id: "trauma-estabilizacion",
    category_id: "trauma",
    name: "Estabilización y Regulación: Herramientas para la Práctica Generalista",
    short_name: "Estabilización",
    slug: "trauma-estabilizacion",
    dsm_code: null,
    description:
      "Conjunto de herramientas de la Fase 1 del modelo de Herman (seguridad y estabilización) que sí pueden aplicarse sin formación especializada en técnicas de reprocesamiento del trauma. Incluye la ventana de tolerancia, el trabajo de recursos, y un mapa claro de qué corresponde a un abordaje generalista y qué requiere derivación.",
    prevalence_notes:
      "Aplicable como marco transversal siempre que el trauma aparezca como parte del cuadro clínico, con independencia de si se cumplen o no los criterios completos de TEPT — igual que la imagen corporal o el apego, es una lente que atraviesa otros procesos terapéuticos.",
    differential_notes:
      "Esta guía es deliberadamente conservadora en su alcance: no cubre técnicas de reprocesamiento (EMDR, exposición prolongada, terapia de procesamiento cognitivo, Somatic Experiencing en profundidad), que requieren formación y, en muchos casos, certificación específica. Su función es dotar de herramientas seguras de estabilización y de un criterio claro de cuándo derivar para el trabajo de procesamiento propiamente dicho.",
    dsm_criteria: null,
    order: 3,
  },
]

export function getDisordersByCategory(categorySlug: string): Disorder[] {
  const catMap: Record<string, string> = {
    ansiedad: "ansiedad",
    depresion: "depresion",
    duelo: "duelo",
    relacional: "relacional",
    autoestima: "autoestima",
    apego: "apego",
    "cuerpo-alimentacion": "cuerpo-alimentacion",
    trauma: "trauma",
  }
  const catId = catMap[categorySlug]
  return disorders.filter((d) => d.category_id === catId)
}

export function getDisorderBySlug(slug: string): Disorder | undefined {
  return disorders.find((d) => d.slug === slug)
}
