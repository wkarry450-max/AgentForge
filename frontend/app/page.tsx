import Link from 'next/link';
import Button from '@/components/Button';
import Card from '@/components/Card';

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              AgentForge
            </h1>
            <p className="text-2xl text-gray-600 mb-8">
              RAG-powered AI Agent Workspace
            </p>
            <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">
              Upload documents, ask questions, and let an AI Agent retrieve knowledge, call tools, and generate structured answers with execution logs.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/chat">
                <Button variant="primary">
                  Start Chat
                </Button>
              </Link>
              <Link href="/documents">
                <Button variant="secondary">
                  Upload Documents
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Document-grounded RAG
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Answers are grounded in your uploaded documents with verifiable citations to source content.
              </p>
            </Card>
            <Card className="p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Tool-calling Agent
              </h3>
              <p className="text-gray-600 leading-relaxed">
                The Agent can plan multi-step tasks and call tools to accomplish complex goals autonomously.
              </p>
            </Card>
            <Card className="p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Execution Logs
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Every Agent run records steps, tool calls, latency, and status for full transparency and debugging.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Architecture Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          <div className="flex justify-center items-center gap-4 flex-wrap">
            <Card className="px-6 py-4">
              Documents
            </Card>
            <span className="text-2xl text-gray-400">→</span>
            <Card className="px-6 py-4">
              Chunks
            </Card>
            <span className="text-2xl text-gray-400">→</span>
            <Card className="px-6 py-4">
              Embeddings
            </Card>
            <span className="text-2xl text-gray-400">→</span>
            <Card className="px-6 py-4">
              Retriever
            </Card>
            <span className="text-2xl text-gray-400">→</span>
            <Card className="px-6 py-4">
              Agent
            </Card>
            <span className="text-2xl text-gray-400">→</span>
            <Card className="px-6 py-4">
              Final Answer
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Get Started
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Link href="/chat" className="block">
              <Card className="p-8 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Chat
                </h3>
                <p className="text-gray-600">
                  Start a conversation with the AI agent.
                </p>
              </Card>
            </Link>
            <Link href="/documents" className="block">
              <Card className="p-8 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Documents
                </h3>
                <p className="text-gray-600">
                  Upload and manage your documents.
                </p>
              </Card>
            </Link>
            <Link href="/runs" className="block">
              <Card className="p-8 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Agent Runs
                </h3>
                <p className="text-gray-600">
                  View agent execution history and logs.
                </p>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
