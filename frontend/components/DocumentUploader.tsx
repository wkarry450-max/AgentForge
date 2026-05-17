"use client";

import { useState } from "react";

export default function DocumentUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploading(true);
    // TODO: Implement actual upload logic
    console.log("Uploading file:", file.name);
    setTimeout(() => {
      setUploading(false);
      setFile(null);
    }, 1000);
  };

  return (
    <div className="bg-slate-800 rounded-lg p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Upload Document</h2>
      
      <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center">
        <input
          type="file"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
          accept=".pdf,.docx,.txt"
        />
        <label
          htmlFor="file-upload"
          className="cursor-pointer text-slate-400 hover:text-slate-300"
        >
          <p className="text-lg mb-2">Click to upload or drag and drop</p>
          <p className="text-sm">PDF, DOCX, or TXT</p>
        </label>
        
        {file && (
          <div className="mt-4">
            <p className="text-slate-300">{file.name}</p>
          </div>
        )}
      </div>
      
      {file && (
        <div className="mt-4 flex justify-end">
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>
      )}
    </div>
  );
}
