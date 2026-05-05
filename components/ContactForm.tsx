"use client"

import { useState } from "react"
import { Button } from "@/components/button"

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(form),
        headers: {
          "Content-Type": "application/json",
        },
      })

      const data = await res.json()

      if (data.success) {
        setSuccess(true)
        setForm({ name: "", email: "", message: "" })
      }
    } catch (error) {
      console.error(error)
    }

    setLoading(false)
  }

  return (
    <section  id="contact" className="py-24 bg-white border-t">
      <div className="max-w-2xl mx-auto px-6">
        
        <h2 className="text-3xl font-semibold mb-6">
          Contact Me
        </h2>
        <p className="text-gray-600 mb-6">
  If you are planning a new project, upgrading an existing system, or exploring digital transformation opportunities, feel free to reach out.
</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border px-4 py-3 rounded-md"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border px-4 py-3 rounded-md"
          />

          <textarea
            name="message"
            placeholder="Describe your project, system, or challenge..."
            value={form.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full border px-4 py-3 rounded-md"
          />

          <Button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </Button>

          {success && (
            <p className="text-green-600 text-sm">
              Message sent successfully.
            </p>
          )}

        </form>

      </div>
    </section>
  )
}