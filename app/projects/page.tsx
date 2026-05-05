import Link from "next/link"
import { projects } from "@/data/projects"

export default function ProjectsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-24 space-y-12">

      <div>
        <h1 className="text-3xl font-semibold mb-4">
          Projects
        </h1>
        <p className="text-gray-600 max-w-2xl">
          A selection of industrial automation and digital transformation projects delivered across heavy industries, focusing on system architecture, performance optimization, and operational impact.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`}>
            <div className="p-6 border rounded-xl hover:shadow-lg transition cursor-pointer space-y-4">

              <h2 className="text-xl font-medium text-gray-900">
                {project.title}
              </h2>

              <p className="text-gray-600 text-sm">
                {project.overview}
              </p>

              <span className="text-sm text-blue-600 font-medium">
                View Case Study →
              </span>

            </div>
          </Link>
        ))}
      </div>

    </main>
  )
}