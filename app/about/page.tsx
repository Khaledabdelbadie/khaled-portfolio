export default function About() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-24 space-y-12">

      <h1 className="text-3xl font-semibold">
        About
      </h1>

      {/* Intro */}
      <p className="text-gray-600">
        I am an Industrial Automation & Digital Systems Architect with over 10 years of experience delivering large-scale automation and digital transformation solutions across heavy industries including cement, metals, and manufacturing.
      </p>

      {/* Career Evolution */}
      <section>
        <h2 className="text-xl font-medium mb-3">Professional Journey</h2>
        <p className="text-gray-600">
          My career began with hands-on engineering in PLC and SCADA systems, where I developed strong expertise in system implementation, commissioning, and troubleshooting. Over time, I transitioned into leading full-scale automation projects, designing system architectures, defining control philosophies, and delivering solutions aligned with operational performance and business objectives.
        </p>
      </section>

      {/* Differentiation */}
      <section>
        <h2 className="text-xl font-medium mb-3">What Differentiates My Approach</h2>
        <p className="text-gray-600">
          I focus on building systems that go beyond functionality. My approach connects automation architecture with measurable outcomes such as improved efficiency, reduced downtime, and enhanced operational visibility. Every system is designed with scalability, reliability, and long-term performance in mind.
        </p>
      </section>

      {/* Industries */}
      <section>
        <h2 className="text-xl font-medium mb-3">Industry Experience</h2>
        <ul className="list-disc pl-5 text-gray-600 space-y-2">
          <li>Cement and Heavy Industry</li>
          <li>Metals and Recycling Plants</li>
          <li>Manufacturing and Power Cable Production</li>
        </ul>
      </section>

      {/* Closing */}
      <section>
        <p className="text-gray-600">
          I am currently focused on delivering high-impact automation and digital transformation projects and open to international opportunities across GCC and Europe.
        </p>
      </section>

    </main>
  )
}