"use client"

import { useEffect, useState } from "react"
import { Technique, APPROACH_COLORS } from "@/types"
import { cn } from "@/lib/utils"
import ReactMarkdown from "react-markdown"

const ALL_APPROACHES = ["TCC", "ACT", "Gestalt", "Humanista", "Sistémico", "IPT"]

export function TechniquesList({ techniques, initialOpenSlug }: { techniques: Technique[]; initialOpenSlug?: string }) {
  const [filter, setFilter] = useState<string | null>(null)
  const [open, setOpen] = useState<string | null>(() => techniques.find((t) => t.slug === initialOpenSlug)?.id ?? null)

  useEffect(() => {
    if (!initialOpenSlug) return
    const target = techniques.find((t) => t.slug === initialOpenSlug)
    if (!target) return
    setOpen(target.id)
    const el = document.getElementById(`technique-${target.id}`)
    el?.scrollIntoView({ behavior: "smooth", block: "center" })
  }, [initialOpenSlug, techniques])

  const filtered = filter
    ? techniques.filter((t) => t.therapeutic_approach.includes(filter))
    : techniques

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilter(null)}
          className={cn(
            "text-xs px-3 py-1.5 rounded-full border transition-colors",
            filter === null
              ? "bg-primary text-white border-primary"
              : "border-border text-text-muted hover:border-primary-light"
          )}
        >
          Todas ({techniques.length})
        </button>
        {ALL_APPROACHES.map((approach) => {
          const count = techniques.filter((t) => t.therapeutic_approach.includes(approach)).length
          return (
            <button
              key={approach}
              onClick={() => setFilter(filter === approach ? null : approach)}
              className={cn(
                "text-xs px-3 py-1.5 rounded-full border transition-colors",
                filter === approach
                  ? "bg-primary text-white border-primary"
                  : "border-border text-text-muted hover:border-primary-light"
              )}
            >
              {approach} ({count})
            </button>
          )
        })}
      </div>

      {/* List */}
      <div className="space-y-2">
        {filtered.map((technique) => (
          <div
            key={technique.id}
            id={`technique-${technique.id}`}
            className={cn(
              "bg-surface rounded-xl border overflow-hidden transition-colors",
              technique.slug === initialOpenSlug ? "border-primary" : "border-border"
            )}
          >
            <button
              className="w-full text-left px-5 py-4 flex items-center gap-3"
              onClick={() => setOpen(open === technique.id ? null : technique.id)}
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-medium text-text text-sm">{technique.name}</span>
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
                <p className="text-xs text-text-muted line-clamp-1">{technique.description}</p>
              </div>
              <span className="text-text-muted/70 text-xs shrink-0">
                {open === technique.id ? "▲" : "▼"}
              </span>
            </button>

            {open === technique.id && (
              <div className="border-t border-border/50 px-5 py-4">
                {technique.materials.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    <span className="text-xs text-text-muted/70">Materiales:</span>
                    {technique.materials.map((m) => (
                      <span key={m} className="text-xs px-2 py-0.5 rounded bg-surface-low text-text-muted">{m}</span>
                    ))}
                  </div>
                )}
                <div className="prose">
                  <ReactMarkdown>{technique.instructions}</ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
