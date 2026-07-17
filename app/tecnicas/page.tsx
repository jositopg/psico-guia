import { techniques } from "@/data/techniques"
import { APPROACH_COLORS } from "@/types"
import { TechniquesList } from "@/components/techniques-list"

interface Props {
  searchParams: Promise<{ tech?: string }>
}

export default async function TechniquesPage({ searchParams }: Props) {
  const { tech } = await searchParams
  return (
    <div className="max-w-4xl mx-auto px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text mb-1">Biblioteca de Técnicas</h1>
        <p className="text-text-muted text-sm">
          {techniques.length} técnicas terapéuticas con instrucciones detalladas.
        </p>
      </div>
      <TechniquesList techniques={techniques} initialOpenSlug={tech} />
    </div>
  )
}
