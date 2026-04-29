/**
 * SIA-FBS: Proyecto de Transformación Digital e IA
 * Documentación oficial para aprobación institucional
 */

export const PROJECT_DOC = {
  title: "SIA-FBS: Sistema de Inteligencia y Automatización - Fondo de Bienestar Social",
  summary: "Implementación de una solución integral basada en IA Generativa y Business Intelligence para el Fondo de Bienestar Social de la Contraloría General de la República.",
  problemDefinition: {
    context: "El Fondo de Bienestar Social (FBS) de la Contraloría General de la República gestiona servicios críticos de bienestar, salud, educación y servicios financieros (cesantías y créditos) para funcionarios a nivel nacional. Actualmente, la gestión de estos procesos presenta retos en términos de integración de datos, automatización de trámites y cumplimiento de la política nacional de Cero Papel.",
    specificNeed: "Se requiere unificar la información dispersa de los procesos misionales (Créditos de Vivienda, Vehículo, Bienestar y Calamidad) y administrativos en una plataforma única que utilice IA para el análisis predictivo, atención al ciudadano optimizada y automatización de flujos de trabajo documentales.",
    impactExpected: "Reducción del 90% en el uso de papel físico, disminución del 40% en tiempos de respuesta para aprobación de créditos y bienestar, y una mejora sustancial en la toma de decisiones basada en datos en tiempo real (Business Intelligence)."
  },
  objectives: {
    general: "Diseñar e implementar una plataforma tecnológica avanzada que integre Inteligencia Artificial y Business Intelligence para automatizar, analizar y gestionar los procesos del FBS, garantizando la eficiencia administrativa y la sostenibilidad ambiental.",
    specifics: [
      "Automatizar el ciclo de vida de los créditos (desde la solicitud hasta el desembolso) eliminando soportes físicos.",
      "Implementar un asistente de IA generativa para la atención personalizada y resolución de dudas de los funcionarios.",
      "Desarrollar tableros de Business Intelligence para el monitoreo en tiempo real de indicadores de bienestar, financieros y operativos.",
      "Asegurar la gobernanza de datos y el cumplimiento ético en el uso de modelos de IA aplicados a la función pública."
    ]
  },
  scope: {
    included: [
      "Plataforma web integrada para funcionarios y stakeholders.",
      "Motor de IA Generativa para soporte y análisis documental.",
      "Dashboard de Business Intelligence con KPIs misionales.",
      "Sistema de gestión documental 'Cero Papel' compatible con firma digital.",
      "Módulo de integración para procesos de Salud, Educación y Vivienda."
    ],
    notIncluded: [
      "Hardware físico (servidores locales, escáneres).",
      "Migración de archivos físicos históricos anteriores a 2010 (excepto según necesidad crítica).",
      "Desarrollo de infraestructura de red externa."
    ]
  },
  stakeholders: [
    { name: "Directivos FBS", role: "Patrocinadores del proyecto", responsibility: "Aprobación de presupuesto y visión estratégica." },
    { name: "Funcionarios CGR", role: "Usuarios finales", responsibility: "Retroalimentación sobre usabilidad y adopción del sistema." },
    { name: "Oficina de TI", role: "Equipo técnico", responsibility: "Mantenimiento de infraestructura e integración de sistemas." },
    { name: "Gobierno Nacional", role: "Entidad reguladora", responsibility: "Supervisión del cumplimiento de la Directiva Presidencial 04 de 2012." }
  ],
  feasibility: {
    technical: "Alta. La disponibilidad de modelos de IA como Gemini y herramientas de BI modernas permiten una integración fluida con sistemas existentes vía APIs.",
    operational: "Media-Alta. Requiere un plan de capacitación intensivo para la transición de procesos manuales a digitales.",
    economic: "Positiva. El retorno de inversión (ROI) se proyecta en la reducción de costos operativos de archivo, impresión y optimización de tiempos del personal."
  },
  aiGovernance: {
    ethicalRisks: "Sesgo en la aprobación automatizada de créditos o priorización de servicios.",
    responsibleUse: "Los datos sensibles de salud y finanzas serán anonimizados para el entrenamiento y consulta de modelos externos.",
    transparency: "Cada decisión asistida por IA tendrá una 'explicación de modelo' clara para el funcionario responsable.",
    biasPrevention: "Auditorías periódicas a los algoritmos para asegurar equidad en la asignación de cupos y beneficios."
  },
  workPlan: [
    { phase: "Fase 1: Diagnóstico y Diseño", deliverables: ["Mapa de procesos digitalizados", "Arquitectura de datos", "Prototipo UI/UX"] },
    { phase: "Fase 2: Desarrollo e Integración", deliverables: ["Módulos misionales automatizados", "Motor de IA configurado", "Dashboards de BI"] },
    { phase: "Fase 3: Implementación y Piloto", deliverables: ["Pruebas de estrés", "Piloto regional", "Ajuste de modelos de IA"] },
    { phase: "Fase 4: Lanzamiento y Evolución", deliverables: ["Puesta en marcha nacional", "Capacitación masiva", "Informe de impacto Cero Papel"] }
  ],
  kpis: [
    { name: "Índice de Digitalización", target: "100% de expedientes nuevos digitales" },
    { name: "Tiempo de Respuesta Crédito", target: "Máximo 3 días hábiles" },
    { name: "Satisfacción del Usuario (IA)", target: "> 85% de consultas resueltas satisfactoriamente" },
    { name: "Ahorro Administrativo", target: "Reducción del 25% en costos operativos anuales" }
  ]
};
