import { notFound } from "next/navigation"
import Link from "next/link"
import { disorders, getDisorderBySlug } from "@/data/disorders"
import { categories } from "@/data/categories"
import { getSessionGuidesByDisorder } from "@/data/session-guides"
import { getTechniquesForDisorder } from "@/data/techniques"
import { DisorderTabs } from "@/components/disorder-tabs"

interface Props {
  params: Promise<{ slug: string }>
}

export default async function DisorderPage({ params }: Props) {
  const { slug } = await params
  const disorder = getDisorderBySlug(slug)
  if (!disorder) notFound()

  const category = categories.find((c) => c.id === disorder.category_id)!
  const guides = getSessionGuidesByDisorder(disorder.id)
  const techniques = getTechniquesForDisorder(disorder.id)

  return (
    <div className="max-w-4xl mx-auto px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-muted/70 mb-6">
        <Link href="/" className="hover:text-text-muted">Inicio</Link>
        <span>/</span>
        <Link href={`/categoria/${category.slug}`} className="hover:text-text-muted">
          {category.name}
        </Link>
        <span>/</span>
        <span className="text-text">{disorder.short_name}</span>
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <h1 className="text-xl font-bold text-text">{disorder.name}</h1>
              {disorder.dsm_code && (
                <span
                  className="text-xs font-mono font-semibold px-2 py-0.5 rounded"
                  style={{ backgroundColor: category.bg_color, color: category.color }}
                >
                  {disorder.dsm_code}
                </span>
              )}
              {!disorder.dsm_criteria && (
                <span className="text-xs px-2 py-0.5 rounded bg-amber-100 text-amber-700">
                  No DSM
                </span>
              )}
            </div>
            <p className="text-sm text-text-muted leading-relaxed">{disorder.description}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <DisorderTabs disorder={disorder} guides={guides} techniques={techniques} category={category} />
    </div>
  )
}

export async function generateStaticParams() {
  return disorders.map((d) => ({ slug: d.slug }))
}
