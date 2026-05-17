"use client";

import Card from "@/components/Card";
import Badge from "@/components/Badge";
import Button from "@/components/Button";

export default function RunsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Agent Runs</h1>
          <p className="text-gray-600">
            Track and analyze agent execution history
          </p>
        </div>

        <div className="space-y-6">
          {/* Agent Run Cards */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Analyze Document Architecture</h3>
                <p className="text-sm text-gray-500 mt-1">5 minutes ago</p>
              </div>
              <Badge variant="success">Completed</Badge>
            </div>

            {/* Timeline */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="w-0.5 h-full bg-gray-200 mt-1"></div>
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900">Planning</p>
                  <p className="text-xs text-gray-500">Analyzed task and created execution plan</p>
                  <p className="text-xs text-gray-400 mt-1">0.5s</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="w-0.5 h-full bg-gray-200 mt-1"></div>
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900">Tool Call: Retriever</p>
                  <p className="text-xs text-gray-500">Retrieved relevant document chunks</p>
                  <p className="text-xs text-gray-400 mt-1">1.2s</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="w-0.5 h-full bg-gray-200 mt-1"></div>
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900">Reasoning</p>
                  <p className="text-xs text-gray-500">Analyzed retrieved context</p>
                  <p className="text-xs text-gray-400 mt-1">0.8s</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Completion</p>
                  <p className="text-xs text-gray-500">Generated final answer</p>
                  <p className="text-xs text-gray-400 mt-1">0.3s</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <Button variant="outline" className="text-sm">
                View Details
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Research Task Execution</h3>
                <p className="text-sm text-gray-500 mt-1">2 hours ago</p>
              </div>
              <Badge variant="success">Completed</Badge>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="w-0.5 h-full bg-gray-200 mt-1"></div>
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900">Planning</p>
                  <p className="text-xs text-gray-500">Created multi-step research plan</p>
                  <p className="text-xs text-gray-400 mt-1">0.7s</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="w-0.5 h-full bg-gray-200 mt-1"></div>
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900">Tool Call: Retriever</p>
                  <p className="text-xs text-gray-500">Retrieved documents from multiple sources</p>
                  <p className="text-xs text-gray-400 mt-1">2.1s</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="w-0.5 h-full bg-gray-200 mt-1"></div>
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900">Tool Call: Analyzer</p>
                  <p className="text-xs text-gray-500">Analyzed document content</p>
                  <p className="text-xs text-gray-400 mt-1">1.5s</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Completion</p>
                  <p className="text-xs text-gray-500">Generated research report</p>
                  <p className="text-xs text-gray-400 mt-1">0.5s</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <Button variant="outline" className="text-sm">
                View Details
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Data Processing Task</h3>
                <p className="text-sm text-gray-500 mt-1">Yesterday</p>
              </div>
              <Badge variant="error">Failed</Badge>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <div className="w-0.5 h-full bg-gray-200 mt-1"></div>
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900">Planning</p>
                  <p className="text-xs text-gray-500">Created data processing plan</p>
                  <p className="text-xs text-gray-400 mt-1">0.4s</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Tool Call: Calculator</p>
                  <p className="text-xs text-gray-500">Error: Division by zero</p>
                  <p className="text-xs text-gray-400 mt-1">Failed</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <Button variant="outline" className="text-sm">
                View Details
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
