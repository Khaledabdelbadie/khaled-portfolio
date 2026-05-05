export default function Expertise() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-24 space-y-16">

      <h1 className="text-3xl font-semibold">
        Expertise
      </h1>

      {/* Intro */}
      <p className="text-gray-600 max-w-3xl">
        My expertise is centered around designing and delivering scalable industrial automation and digital systems, combining control engineering with data-driven optimization and enterprise integration.
      </p>

      {/* Section 1 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Automation & Control Architecture
        </h2>
        <p className="text-gray-600">
          Design of scalable PLC and DCS systems aligned with plant performance, operational flexibility, and future expansion. Focus on modular architectures that support complex industrial processes.
        </p>
      </section>

      {/* Section 2 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Siemens PCS 7 & DCS Systems
        </h2>
        <p className="text-gray-600">
          Full lifecycle delivery of PCS 7 systems including architecture design, configuration, advanced process control, diagnostics, and commissioning.
        </p>
      </section>

      {/* Section 3 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          SCADA & Visualization Systems
        </h2>
        <p className="text-gray-600">
          Development of high-performance SCADA systems using WinCC platforms with real-time monitoring, alarm management, and reporting capabilities.
        </p>
      </section>

      {/* Section 4 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Digital Transformation & IIoT
        </h2>
        <p className="text-gray-600">
          Implementation of industrial data platforms including historians, dashboards, and performance monitoring systems to enable data-driven decision-making.
        </p>
      </section>

      {/* Section 5 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Industrial Networks & Infrastructure
        </h2>
        <p className="text-gray-600">
          Design of reliable industrial communication systems using PROFINET, PROFIBUS, and Modbus TCP, including redundancy, high availability, and cybersecurity considerations.
        </p>
      </section>

      {/* Section 6 */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Data & Analytics Integration
        </h2>
        <p className="text-gray-600">
          Integration of automation systems with databases and analytics tools using Python, SQL, and visualization platforms to support advanced insights and reporting.
        </p>
      </section>

    </main>
  )
}