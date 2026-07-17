"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Search, X } from "lucide-react"
import { categories } from "@/data/categories"
import { disorders } from "@/data/disorders"
import { techniques } from "@/data/techniques"
import { cn } from "@/lib/utils"

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
}

type Result = {
  id: string
  type: "categoria" | "trastorno" | "tecnica"
  title: string
  subtitle: string
  href: string
}

const TYPE_LABELS: Record<Result["type"], string> = {
  categoria: "Categoría",
  trastorno: "Trastorno",
  tecnica: "Técnica",
}

export function SearchBar() {
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const results = useMemo<Result[]>(() => {
    const q = normalize(query.trim())
    if (q.length < 2) return []

    const categoryResults: Result[] = categories
      .filter((c) => normalize(c.name).includes(q) || normalize(c.description).includes(q))
      .map((c) => ({
        id: `cat-${c.id}`,
        type: "categoria",
        title: c.name,
        subtitle: c.description,
        href: `/categoria/${c.slug}`,
      }))

    const disorderResults: Result[] = disorders
      .filter(
        (d) =>
          normalize(d.name).includes(q) ||
          normalize(d.short_name).includes(q) ||
          normalize(d.description).includes(q) ||
          (d.dsm_code ? normalize(d.dsm_code).includes(q) : false)
      )
      .map((d) => ({
        id: `dis-${d.id}`,
        type: "trastorno",
        title: d.name,
        subtitle: d.description,
        href: `/guia/${d.slug}`,
      }))

    const techniqueResults: Result[] = techniques
      .filter((t) => normalize(t.name).includes(q) || normalize(t.description).includes(q))
      .map((t) => ({
        id: `tec-${t.id}`,
        type: "tecnica",
        title: t.name,
        subtitle: t.description,
        href: `/tecnicas?tech=${t.slug}`,
      }))

    return [...disorderResults, ...techniqueResults, ...categoryResults].slice(0, 8)
  }, [query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  function goTo(result: Result) {
    router.push(result.href)
    setIsOpen(false)
    setQuery("")
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setIsOpen(false)
      return
    }
    if (results.length === 0) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % results.length)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActiveIndex((i) => (i - 1 + results.length) % results.length)
    } else if (e.key === "Enter") {
      e.preventDefault()
      goTo(results[activeIndex])
    }
  }

  const showDropdown = isOpen && query.trim().length >= 2

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-text-muted/70 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Buscar trastornos, técnicas, categorías..."
          className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-border bg-surface text-sm text-text placeholder:text-text-muted/70 focus:outline-none focus:ring-2 focus:ring-primary-light transition-shadow"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("")
              setIsOpen(false)
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted/70 hover:text-text"
            aria-label="Limpiar búsqueda"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {showDropdown && (
        <div className="absolute z-20 mt-2 w-full bg-surface rounded-xl border border-border shadow-lg overflow-hidden">
          {results.length === 0 ? (
            <p className="px-4 py-4 text-sm text-text-muted text-center">
              Sin resultados para &quot;{query}&quot;
            </p>
          ) : (
            <ul className="max-h-96 overflow-y-auto py-1.5">
              {results.map((result, i) => (
                <li key={result.id}>
                  <button
                    onClick={() => goTo(result)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={cn(
                      "w-full text-left px-4 py-2.5 flex items-start gap-3 transition-colors",
                      i === activeIndex ? "bg-primary-container" : "hover:bg-surface-low"
                    )}
                  >
                    <span
                      className={cn(
                        "shrink-0 mt-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded uppercase tracking-wide",
                        result.type === "trastorno" && "bg-primary-container text-primary",
                        result.type === "tecnica" && "bg-sage-container text-sage",
                        result.type === "categoria" && "bg-steel-container text-steel"
                      )}
                    >
                      {TYPE_LABELS[result.type]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-text truncate">{result.title}</span>
                      <span className="block text-xs text-text-muted line-clamp-1">{result.subtitle}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
