export default function Footer() {
  return (
    <footer className="bg-white border-t py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Khaled Abdelbadie. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm text-gray-600">
          <a
            href="https://www.linkedin.com/in/khaledabdelbadie"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:khaledabdelbadea@gmail.com"
            className="hover:text-black transition"
          >
            Email
          </a>
        </div>

      </div>
    </footer>
  )
}