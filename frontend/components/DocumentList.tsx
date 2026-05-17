"use client";

export default function DocumentList() {
  // TODO: Implement document list with actual data
  const documents = [];

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Your Documents</h2>
      
      {documents.length === 0 ? (
        <p className="text-slate-400 text-center py-8">
          No documents uploaded yet. Upload your first document to get started.
        </p>
      ) : (
        <div className="space-y-3">
          {documents.map((doc: any) => (
            <div
              key={doc.id}
              className="bg-slate-700 rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <h3 className="text-white font-medium">{doc.title}</h3>
                <p className="text-slate-400 text-sm">{doc.filename}</p>
              </div>
              <button className="text-red-400 hover:text-red-300 text-sm">
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
