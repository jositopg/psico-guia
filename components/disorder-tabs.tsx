"use client"

import * as Tabs from "@radix-ui/react-tabs"
import { Category, Disorder, SessionGuide, PHASES, APPROACH_COLORS } from "@/types"
import { Technique } from "@/types"
import { cn } from "@/lib/utils"
import ReactMarkdown from "react-markdown"

interface Props {
  disorder: Disorder
  guides: SessionGuide[]
  techniques: Array<{ technique: Technique; phase: string; notes?: string }>
  category: Category
}

export function DisorderTabs({ disorder, guides, techniques, category }: Props) {
  const tabs = [
    ...(disorder.dsm_criteria ? [{ id: "dsm", label: "Criterios DSM" }] : []),
    { id: "guia", label: "Guía de sesión" },
    { id: "tecnicas", label: "Técnicas" },
    { id: "clinico", label: "Clínica" },
  ]

  const defaultTab = disorder.dsm_criteria ? "dsm" : "guia"

  return (
    <Tabs.Root defaultValue={defaultTab}>
      {/* Tab list */}
      <Tabs.List className="flex gap-1 border-b border-border mb-6">
        {tabs.map((tab) => (
          <Tabs.Trigger
            key={tab.id}
            value={tab.id}
            className={cn(
              "px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px",
              "text-text-muted border-transparent hover:text-text",
              "data-[state=active]:text-primary data-[state=active]:border-primary"
            )}
          >
            {tab.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {/* DSM Criteria */}
      {disorder.dsm_criteria && (
        <Tabs.Content value="dsm" className="outline-none">
          <DsmCriteriaView criteria={disorder.dsm_criteria} category={category} disorder={disorder} />
        </Tabs.Content>
      )}

      {/* Session Guide */}
      <Tabs.Content value="guia" className="outline-none">
        <SessionGuideView guides={guides} />
      </Tabs.Content>

      {/* Techniques */}
      <Tabs.Content value="tecnicas" className="outline-none">
        <TechniquesView techniques={techniques} />
      </Tabs.Content>

      {/* Clinical Notes */}
      <Tabs.Content value="clinico" className="outline-none">
        <ClinicalView disorder={disorder} />
      </Tabs.Content>
    </Tabs.Root>
  )
}

function DsmCriteriaView({ criteria, category, disorder }: { criteria: NonNullable<Disorder["dsm_criteria"]>; category: Category; disorder: Disorder }) {
  return (
    <div className="space-y-5">
      {criteria.duration_note && (
        <div className="text-sm px-4 py-2.5 rounded-lg bg-surface-low text-text-muted inline-flex items-center gap-2">
          <span>⏱</span>
          <span className="font-medium">{criteria.duration_note}</span>
        </div>
      )}

      {criteria.criteria.map((c) => (
        <div key={c.letter} className="bg-surface rounded-xl border border-border overflow-hidden">
          <div className="flex items-start gap-4 p-5">
            <div
              className="size-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 mt-0.5"
              style={{ backgroundColor: category.bg_color, color: category.color }}
            >
              {c.letter}
            </div>
            <div className="flex-1">
              <p className="text-sm text-text leading-relaxed">{c.text}</p>
              {c.threshold && (
                <p className="text-xs font-medium text-text-muted mt-2 italic">{c.threshold}</p>
              )}
              {c.note && (
                <p className="text-xs text-text-muted/70 mt-2 italic border-l-2 border-border pl-3">{c.note}</p>
              )}
            </div>
          </div>

          {c.subcriteria && c.subcriteria.length > 0 && (
            <div className="border-t border-border/50 bg-bg px-5 py-3">
              <div className="space-y-2">
                {c.subcriteria.map((sub, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-xs font-mono font-medium text-text-muted/70 mt-0.5 shrink-0 w-5">
                      {sub.number ?? sub.letter ?? i + 1}.
                    </span>
                    <p className="text-sm text-text-muted leading-relaxed">{sub.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {criteria.specifiers && criteria.specifiers.length > 0 && (
        <div className="bg-surface rounded-xl border border-border p-5">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Especificadores</h3>
          <div className="flex flex-wrap gap-2">
            {criteria.specifiers.map((s) => (
              <span
                key={s}
                className="text-xs px-2.5 py-1 rounded-full border border-border text-text-muted"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function SessionGuideView({ guides }: { guides: SessionGuide[] }) {
  if (guides.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted/70 text-sm">
        Próximamente — guía de sesión en construcción.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {guides.map((guide) => {
        const phase = PHASES[guide.phase]
        return (
          <div key={guide.id} className="bg-surface rounded-xl border border-border overflow-hidden">
            {/* Phase header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-border/50">
              <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full", phase.color)}>
                {phase.label}
              </span>
              <h3 className="font-semibold text-text text-sm">{guide.title}</h3>
            </div>

            {/* Objectives */}
            {guide.objectives.length > 0 && (
              <div className="px-5 pt-4 pb-3 border-b border-border/50 bg-bg">
                <p className="text-xs font-semibold text-text-muted/70 uppercase tracking-wider mb-2">Objetivos</p>
                <ul className="space-y-1">
                  {guide.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                      <span className="text-border mt-0.5">✓</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Content */}
            <div className="px-5 py-4 prose">
              <ReactMarkdown>{guide.content}</ReactMarkdown>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function TechniquesView({ techniques }: { techniques: Array<{ technique: Technique; phase: string; notes?: string }> }) {
  if (techniques.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted/70 text-sm">
        Sin técnicas asignadas todavía.
      </div>
    )
  }

  const byPhase = ["evaluacion", "inicio", "nucleo", "consolidacion"].map((phase) => ({
    phase: phase as keyof typeof PHASES,
    items: techniques.filter((t) => t.phase === phase),
  })).filter((g) => g.items.length > 0)

  return (
    <div className="space-y-6">
      {byPhase.map(({ phase, items }) => {
        const phaseInfo = PHASES[phase]
        return (
          <div key={phase}>
            <div className="flex items-center gap-2 mb-3">
              <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full", phaseInfo.color)}>
                {phaseInfo.label}
              </span>
            </div>
            <div className="space-y-2">
              {items.map(({ technique, notes }) => (
                <div key={technique.id} className="bg-surface rounded-xl border border-border p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h4 className="font-medium text-text text-sm">{technique.name}</h4>
                        {technique.therapeutic_approach.map((a) => (
                          <span
                            key={a}
                            className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded", APPROACH_COLORS[a] || "bg-surface-low text-text-muted")}
                          >
                            {a}
                          </span>
                        ))}
                        {technique.duration_minutes && (
                          <span className="text-[10px] text-text-muted/70">{technique.duration_minutes} min</span>
                        )}
                      </div>
                      <p className="text-xs text-text-muted line-clamp-2 mb-1">{technique.description}</p>
                      {notes && (
                        <p className="text-xs text-text-muted/70 italic border-l-2 border-border pl-2">{notes}</p>
                      )}
                    </div>
                    <details className="shrink-0">
                      <summary className="text-xs text-text-muted/70 hover:text-text-muted cursor-pointer select-none list-none">
                        Ver instrucciones
                      </summary>
                      <div className="mt-3 border-t border-border/50 pt-3 prose">
                        <ReactMarkdown>{technique.instructions}</ReactMarkdown>
                      </div>
                    </details>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function ClinicalView({ disorder }: { disorder: Disorder }) {
  return (
    <div className="space-y-4">
      {disorder.prevalence_notes && (
        <div className="bg-surface rounded-xl border border-border p-5">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
            Epidemiología y prevalencia
          </h3>
          <p className="text-sm text-text leading-relaxed">{disorder.prevalence_notes}</p>
        </div>
      )}

      {disorder.differential_notes && (
        <div className="bg-surface rounded-xl border border-border p-5">
          <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
            Diagnóstico diferencial
          </h3>
          <p className="text-sm text-text leading-relaxed">{disorder.differential_notes}</p>
        </div>
      )}

      {!disorder.prevalence_notes && !disorder.differential_notes && (
        <div className="text-center py-12 text-text-muted/70 text-sm">
          Sin notas clínicas adicionales.
        </div>
      )}
    </div>
  )
}
