import { projects } from "@/data/projects"
import { notFound } from "next/navigation"

type Props = {
  params: Promise<{
    slug: string
  }>
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params

  const project = projects.find((p) => p.slug === slug)

  if (!project) return notFound()

  return (
    <main className="max-w-4xl mx-auto px-6 py-24 space-y-12">

      {/* Title */}
      <div>
        <h1 className="text-3xl font-semibold mb-4">
          {project.title}
        </h1>
        <p className="text-gray-600">
          {project.overview}
        </p>
      </div>

      {/* Challenge */}
      <section>
        <h2 className="text-xl font-medium mb-3">Challenge</h2>
        <p className="text-gray-600">{project.challenge}</p>
      </section>

      {/* Solution */}
      <section>
        <h2 className="text-xl font-medium mb-3">Solution</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-600">
          {project.solution.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Technologies */}
      <section>
        <h2 className="text-xl font-medium mb-3">Technologies</h2>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, i) => (
            <span
              key={i}
              className="text-sm bg-gray-100 px-3 py-1 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Results */}
      <section>
        <h2 className="text-xl font-medium mb-3">Results</h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-600">
          {project.results.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

    </main>
  )
}