"use client"

import { Button } from "@/components/button"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 w-full">
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-6"
        >
          
          {/* Headline */}
<h1 className="text-4xl md:text-5xl font-semibold leading-tight text-gray-900">
  Industrial Automation Architect for High-Performance Industrial Systems
</h1>

{/* Subheadline */}
<p className="text-lg text-gray-600">
  I architect and deliver high-performance industrial automation, SCADA, and digital transformation systems for heavy industries—driving measurable improvements in reliability, efficiency, and operational visibility.
</p>

{/* Supporting line */}
<p className="text-sm text-gray-500">
  Supporting EPC contractors, plant operators, and industrial groups across cement, metals, and manufacturing environments.
</p>

          {/* CTA Buttons */}
          <div className="flex gap-4 pt-4">
            <a href="#contact">
  <Button size="lg">Discuss a Project</Button>
</a>
            <Link href="/projects">
  <Button variant="outline" size="lg">
    View Projects
  </Button>
</Link>
          </div>

        </motion.div>
      </div>
    </section>
  )
}