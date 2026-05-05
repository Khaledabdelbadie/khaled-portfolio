"use client"

import { Button } from "@/components/button"
import { motion } from "framer-motion"

export default function CTA() {
  return (
    <section className="py-24 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          
          <h2 className="text-3xl font-semibold">
            Let’s Discuss Your Project
          </h2>

          <p className="text-gray-300">
            Whether you are planning a new automation system, upgrading an existing plant,
            or exploring digital transformation opportunities, feel free to reach out.
          </p>

          <div className="flex justify-center gap-4 pt-4 flex-wrap">
            <a href="#contact">
  <Button size="lg" className="bg-white text-black hover:bg-gray-200">
    Contact Me
  </Button>
</a>

            <a
  href="https://www.linkedin.com/in/khaledabdelbadie"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    variant="outline"
    size="lg"
    className="border-white text-gray-500 hover:bg-white hover:text-black"
  >
    View LinkedIn
  </Button>
</a>
          </div>

        </motion.div>

      </div>
    </section>
  )
}