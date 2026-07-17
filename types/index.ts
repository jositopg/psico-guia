export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  color: string
  bg_color: string
  is_diagnostic: boolean
  description: string
  order: number
}

export interface DsmCriterion {
  letter: string
  text: string
  subcriteria?: { number?: number; letter?: string; text: string }[]
  threshold?: string
  note?: string
}

export interface DsmCriteria {
  criteria: DsmCriterion[]
  specifiers?: string[]
  duration_note?: string
  note?: string
}

export interface Disorder {
  id: string
  category_id: string
  category?: Category
  name: string
  short_name: string
  slug: string
  dsm_code: string | null
  description: string
  dsm_criteria: DsmCriteria | null
  prevalence_notes: string | null
  differential_notes: string | null
  order: number
}

export interface SessionGuide {
  id: string
  disorder_id: string
  phase: "evaluacion" | "inicio" | "nucleo" | "consolidacion"
  title: string
  content: string
  objectives: string[]
  order: number
}

export interface Technique {
  id: string
  name: string
  slug: string
  description: string
  instructions: string
  therapeutic_approach: string[]
  duration_minutes: number | null
  materials: string[]
}

export interface DisorderTechnique {
  disorder_id: string
  technique_id: string
  technique?: Technique
  recommended_phase: string | null
  notes: string | null
}

export interface Resource {
  id: string
  disorder_id: string | null
  disorder?: Disorder
  name: string
  type: "escala" | "registro" | "folleto" | "libro" | "web" | "otro"
  description: string
  url: string | null
}

export interface PersonalNote {
  id: string
  disorder_id: string
  content: string
  created_at: string
  updated_at: string
}

export const PHASES = {
  evaluacion: { label: "Evaluación", color: "bg-surface-low text-text-muted" },
  inicio: { label: "Inicio", color: "bg-ochre-container text-ochre" },
  nucleo: { label: "Trabajo central", color: "bg-mauve-container text-mauve" },
  consolidacion: { label: "Consolidación", color: "bg-sage-container text-sage" },
} as const

export const APPROACH_COLORS: Record<string, string> = {
  TCC: "bg-primary-container text-primary",
  ACT: "bg-sage-container text-sage",
  Gestalt: "bg-ochre-container text-ochre",
  Humanista: "bg-terracotta-container text-terracotta",
  Sistémico: "bg-mauve-container text-mauve",
  IPT: "bg-steel-container text-steel",
}

export const RESOURCE_TYPE_LABELS: Record<string, string> = {
  escala: "Escala",
  registro: "Registro",
  folleto: "Folleto",
  libro: "Libro",
  web: "Web",
  otro: "Otro",
}
