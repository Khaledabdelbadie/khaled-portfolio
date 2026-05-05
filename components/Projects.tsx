"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/card"
import Link from "next/link"
import { projects } from "@/data/projects"

export default function Projects() {
  return (
    <section className="py-24 bg-white border-t">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <h2 className="text-3xl font-semibold text-gray-900">
            Selected Projects
          </h2>
          <p className="text-gray-600 mt-4">
            Industrial automation and digital transformation projects delivered across complex heavy industry environments.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.slice(0, 3).map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={`/projects/${project.slug}`}>
                <Card className="h-full cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <CardContent className="p-6 space-y-4">

                    <h3 className="text-lg font-medium text-gray-900">
                      {project.title}
                    </h3>

                    <p className="text-sm text-gray-600">
                      {project.overview}
                    </p>

                    <span className="text-sm text-blue-600 font-medium">
                      View Case Study →
                    </span>

                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}