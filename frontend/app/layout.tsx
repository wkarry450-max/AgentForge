import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'AgentForge - RAG-powered AI Agent Workspace',
  description: 'Upload documents, ask questions, and let an AI Agent retrieve knowledge, call tools, and generate structured answers with execution logs.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-center text-sm text-gray-600">
              Built with Next.js, FastAPI, SQLAlchemy, and SQLite for local development.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
