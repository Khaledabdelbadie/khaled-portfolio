"use client"

import { motion } from "framer-motion"

const services = [
  {
    title: "Automation & Control Architecture",
    description:
      "Design of scalable PLC and DCS systems aligned with plant performance, operational flexibility, and future expansion.",
  },
  {
    title: "PCS 7 & SCADA Systems",
    description:
      "Implementation of Siemens PCS 7 and WinCC systems with advanced process control, monitoring, and diagnostics.",
  },
  {
    title: "Digital Transformation",
    description:
      "Development of industrial data platforms, historian systems, dashboards, and performance monitoring solutions.",
  },
  {
    title: "OT/IT Integration",
    description:
      "Integration of automation systems with enterprise platforms such as ERP, MES, and databases.",
  },
]

export default function WhatIDo() {
  return (
    <section className="py-24 bg-gray-50 border-t">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-16"
        >
          <h2 className="text-3xl font-semibold text-gray-900">
            What I Do
          </h2>
          <p className="text-gray-600 mt-4">
            I design and deliver industrial automation and digital systems that connect control strategies with real operational outcomes.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-6 bg-white border rounded-xl hover:shadow-md transition"
            >
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}