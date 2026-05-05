export default function Services() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-24 space-y-16">

      <h1 className="text-3xl font-semibold">
        Services
      </h1>

      {/* Intro */}
      <p className="text-gray-600 max-w-3xl">
        I provide specialized services in industrial automation and digital transformation, focused on designing scalable systems, improving plant performance, and enabling data-driven operations.
      </p>

      {/* Service 1 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Automation System Architecture
        </h2>
        <p className="text-gray-600">
          Design of complete PLC, DCS, and SCADA architectures for new and existing plants, ensuring scalability, reliability, and alignment with operational requirements.
        </p>
      </section>

      {/* Service 2 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          PCS 7 & SCADA Implementation
        </h2>
        <p className="text-gray-600">
          Engineering, configuration, and commissioning of Siemens PCS 7 and WinCC systems, including advanced control strategies and diagnostics.
        </p>
      </section>

      {/* Service 3 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Digital Transformation Strategy
        </h2>
        <p className="text-gray-600">
          Development of industrial data platforms including historians, dashboards, and KPI systems to support real-time monitoring and decision-making.
        </p>
      </section>

      {/* Service 4 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          System Optimization & Upgrades
        </h2>
        <p className="text-gray-600">
          Analysis and improvement of existing automation systems to enhance efficiency, reduce downtime, and improve overall system performance.
        </p>
      </section>

      {/* Service 5 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Commissioning & Troubleshooting
        </h2>
        <p className="text-gray-600">
          On-site and remote support for system startup, diagnostics, and troubleshooting, ensuring smooth commissioning and reliable operation.
        </p>
      </section>

      {/* Closing CTA */}
      <section className="pt-10">
  <div className="border-t pt-8 space-y-4">
    <p className="text-gray-600">
      Available for consulting, project-based work, and international opportunities across GCC and Europe.
    </p>

    <a href="#contact">
      <button className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800 transition">
        Discuss Your Project
      </button>
    </a>
  </div>
</section>

    </main>
  )
}