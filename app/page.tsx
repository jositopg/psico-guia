import Link from "next/link"
import { categories } from "@/data/categories"
import { disorders } from "@/data/disorders"
import { SearchBar } from "@/components/search-bar"

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text mb-1">Guía Clínica</h1>
        <p className="text-text-muted text-sm">
          Criterios diagnósticos DSM-5 y guías de trabajo terapéutico con enfoque integrador.
        </p>
      </div>

      <div className="mb-8">
        <SearchBar />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {categories.map((cat) => {
          const catDisorders = disorders.filter((d) => d.category_id === cat.id)
          return (
            <Link
              key={cat.id}
              href={`/categoria/${cat.slug}`}
              className="group flex items-start gap-4 p-5 bg-surface rounded-xl border border-border hover:border-border hover:shadow-sm transition-all"
            >
              <div
                className="size-11 rounded-xl flex items-center justify-center text-2xl shrink-0"
                style={{ backgroundColor: cat.bg_color }}
              >
                {cat.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="font-semibold text-text group-hover:text-text">
                    {cat.name}
                  </h2>
                  {cat.is_diagnostic && (
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-surface-low text-text-muted">
                      DSM-5
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-muted line-clamp-2 mb-2">{cat.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {catDisorders.slice(0, 4).map((d) => (
                    <span
                      key={d.id}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: cat.bg_color, color: cat.color }}
                    >
                      {d.short_name}
                    </span>
                  ))}
                  {catDisorders.length > 4 && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-surface-low text-text-muted/70">
                      +{catDisorders.length - 4} más
                    </span>
                  )}
                </div>
              </div>
              <div className="text-border group-hover:text-text-muted/70 text-lg shrink-0 mt-0.5">→</div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
