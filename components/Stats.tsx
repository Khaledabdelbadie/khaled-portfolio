"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "25%", label: "Reduction in System Downtime" },
  { value: "15%", label: "Increase in Production Efficiency" },
  { value: "12%", label: "Energy Savings Achieved" },
]

export default function Stats() {
  return (
    <section className="py-20 bg-white border-t">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-10 text-center"
        >
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <h2 className="text-4xl font-semibold text-gray-900">
                {stat.value}
              </h2>
              <p className="text-gray-600 text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}