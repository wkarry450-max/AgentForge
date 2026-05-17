"use client";

export default function CitationsPanel() {
  // TODO: Implement citations panel with actual data
  const citations = [];

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Citations</h2>
      
      {citations.length === 0 ? (
        <p className="text-slate-400 text-center py-8">
          No citations available. Ask a question to see relevant document sources.
        </p>
      ) : (
        <div className="space-y-3">
          {citations.map((citation: any, index: number) => (
            <div key={index} className="bg-slate-700 rounded-lg p-4">
              <p className="text-slate-300 text-sm">{citation.text}</p>
              <p className="text-slate-500 text-xs mt-2">
                Source: {citation.document}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
