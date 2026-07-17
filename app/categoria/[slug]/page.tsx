import { notFound } from "next/navigation"
import Link from "next/link"
import { categories } from "@/data/categories"
import { disorders } from "@/data/disorders"

interface Props {
  params: Promise<{ slug: string }>
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const category = categories.find((c) => c.slug === slug)
  if (!category) notFound()

  const catDisorders = disorders
    .filter((d) => d.category_id === category.id)
    .sort((a, b) => a.order - b.order)

  return (
    <div className="max-w-3xl mx-auto px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-muted/70 mb-8">
        <Link href="/" className="hover:text-text-muted">Inicio</Link>
        <span>/</span>
        <span className="text-text">{category.name}</span>
      </div>

      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div
          className="size-14 rounded-2xl flex items-center justify-center text-3xl shrink-0"
          style={{ backgroundColor: category.bg_color }}
        >
          {category.icon}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-text">{category.name}</h1>
            {category.is_diagnostic && (
              <span className="text-xs font-medium px-2 py-0.5 rounded bg-surface-low text-text-muted">
                DSM-5
              </span>
            )}
          </div>
          <p className="text-sm text-text-muted">{category.description}</p>
        </div>
      </div>

      {/* Disorders list */}
      <div className="space-y-3">
        {catDisorders.map((disorder) => (
          <Link
            key={disorder.id}
            href={`/guia/${disorder.slug}`}
            className="group block p-5 bg-surface rounded-xl border border-border hover:border-border hover:shadow-sm transition-all"
          >
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="font-semibold text-text group-hover:text-text text-sm">
                    {disorder.name}
                  </h2>
                  {disorder.dsm_code && (
                    <span
                      className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: category.bg_color, color: category.color }}
                    >
                      {disorder.dsm_code}
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-muted line-clamp-2">{disorder.description}</p>
              </div>
              <div className="text-border group-hover:text-text-muted/70 shrink-0 mt-0.5">→</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }))
}
