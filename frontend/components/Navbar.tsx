import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-900">
              AgentForge
            </Link>
          </div>
          <div className="flex items-center space-x-8">
            <Link href="/chat" className="text-gray-700 hover:text-gray-900 font-medium">
              Chat
            </Link>
            <Link href="/documents" className="text-gray-700 hover:text-gray-900 font-medium">
              Documents
            </Link>
            <Link href="/runs" className="text-gray-700 hover:text-gray-900 font-medium">
              Agent Runs
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
