"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { categories } from "@/data/categories"
import { cn } from "@/lib/utils"
import { BookOpen, Lightbulb, Library } from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside
      className="w-60 shrink-0 flex flex-col h-screen border-r border-primary-light/40"
      style={{ background: "linear-gradient(180deg, var(--color-primary-container) 0%, var(--color-surface) 45%)" }}
    >
      {/* Header */}
      <div className="px-5 py-5 border-b border-primary-light/30">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="text-xl">🧠</span>
          <div>
            <p className="font-bold text-text leading-tight text-sm">PsicoGuía</p>
            <p className="text-xs text-text-muted/70 leading-tight">Guía clínica</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {/* Categorías */}
        <div>
          <p className="px-2 mb-1.5 text-[10px] font-semibold text-text-muted/70 uppercase tracking-widest">
            Categorías
          </p>
          <div className="space-y-0.5">
            {categories.map((cat) => {
              const isActive = pathname.startsWith(`/categoria/${cat.slug}`) || pathname.startsWith(`/guia/`) && false
              return (
                <Link
                  key={cat.id}
                  href={`/categoria/${cat.slug}`}
                  className={cn(
                    "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors",
                    pathname.startsWith(`/categoria/${cat.slug}`)
                      ? "bg-primary-container text-primary font-medium"
                      : "text-text-muted hover:bg-primary-container/50 hover:text-text"
                  )}
                >
                  <span className="text-base leading-none">{cat.icon}</span>
                  <span>{cat.name}</span>
                  {cat.is_diagnostic && (
                    <span className="ml-auto text-[10px] text-border">DSM</span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Recursos */}
        <div>
          <p className="px-2 mb-1.5 text-[10px] font-semibold text-text-muted/70 uppercase tracking-widest">
            Recursos
          </p>
          <div className="space-y-0.5">
            <Link
              href="/tecnicas"
              className={cn(
                "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors",
                pathname === "/tecnicas"
                  ? "bg-primary-container text-primary font-medium"
                  : "text-text-muted hover:bg-bg hover:text-text"
              )}
            >
              <Lightbulb className="size-4 shrink-0" />
              <span>Técnicas</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-primary-light/30">
        <p className="text-[11px] text-text-muted/70">Uso profesional · Privado</p>
      </div>
    </aside>
  )
}
