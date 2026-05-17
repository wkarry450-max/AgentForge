"use client";

export default function AgentRunTimeline() {
  // TODO: Implement agent run timeline with actual data
  const runs = [];

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Agent Runs</h2>
      
      {runs.length === 0 ? (
        <p className="text-slate-400 text-center py-8">
          No agent runs yet. Start a conversation to see agent execution history.
        </p>
      ) : (
        <div className="space-y-4">
          {runs.map((run: any) => (
            <div key={run.id} className="bg-slate-700 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-white font-medium">{run.task}</h3>
                <span className={`text-xs px-2 py-1 rounded ${
                  run.status === "completed" ? "bg-green-600" :
                  run.status === "failed" ? "bg-red-600" :
                  "bg-yellow-600"
                }`}>
                  {run.status}
                </span>
              </div>
              <p className="text-slate-400 text-sm">{run.created_at}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
