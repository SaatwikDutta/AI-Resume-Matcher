import React, { useState } from 'react';
import { Upload, File, X, User, Sparkles, CheckCircle2, FileText, Users } from 'lucide-react';

// Navbar Component (unchanged)
const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 shadow-2xl border-b border-purple-500/20 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-lg opacity-75 animate-pulse"></div>
              <div className="relative w-14 h-14 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
                <span className="text-white font-black text-2xl">ITC</span>
              </div>
            </div>
            <div>
              <span className="text-3xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Interview Prep
              </span>
              <p className="text-xs text-purple-300 font-medium">AI-Powered Excellence</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center cursor-pointer transform group-hover:scale-110 transition-all duration-300 shadow-lg">
                <User className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

// FileUploadCard (unchanged except minor formatting)
const FileUploadCard = ({ title, subtitle, files, onFileUpload, onFileRemove, accept, multiple = false, icon: Icon }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    onFileUpload(droppedFiles);
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    onFileUpload(selectedFiles);
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-500 animate-pulse"></div>

      <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl shadow-2xl p-8 border border-purple-500/20 backdrop-blur-xl">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">{title}</h2>
            <p className="text-sm text-purple-300">{subtitle}</p>
          </div>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-500 overflow-hidden ${
            isDragging
              ? 'border-purple-400 bg-purple-900/30 scale-105 shadow-2xl'
              : 'border-slate-600 bg-slate-800/50 hover:bg-slate-700/50 hover:border-purple-500/50'
          }`}
        >
          <div className={`absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 transition-opacity duration-500 ${isDragging ? 'opacity-100' : 'opacity-0'}`}></div>

          <input
            type="file"
            id={`file-${title}`}
            className="hidden"
            accept={accept}
            multiple={multiple}
            onChange={handleFileChange}
          />
          <label htmlFor={`file-${title}`} className="cursor-pointer relative z-10">
            <div className="flex flex-col items-center">
              <div className={`relative w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl transition-all duration-500 ${isDragging ? 'scale-125 rotate-12' : 'group-hover:scale-110'}`}>
                <Upload className="w-10 h-10 text-white" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur-xl opacity-50"></div>
              </div>
              <p className="text-xl font-bold text-white mb-2">
                Drag & drop or click to upload
              </p>
              <p className="text-sm text-purple-300 flex items-center space-x-2">
                <Sparkles className="w-4 h-4" />
                <span>Supports PDF, DOCX, and TXT files</span>
              </p>
            </div>
          </label>
        </div>

        {files.length > 0 && (
          <div className="mt-8 space-y-4 max-h-64 overflow-y-auto custom-scrollbar">
            {files.map((file, index) => (
              <div key={index} className="relative group/file">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl blur opacity-0 group-hover/file:opacity-75 transition duration-300"></div>
                <div className="relative flex items-center justify-between bg-gradient-to-r from-slate-800 to-slate-700 p-4 rounded-xl border border-purple-500/20 hover:border-purple-400/50 transition-all shadow-lg">
                  <div className="flex items-center space-x-4 flex-1 min-w-0">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg">
                        <File className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">{file.name}</p>
                      <span className="text-xs text-purple-300">{(file.size / 1024).toFixed(2)} KB</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onFileRemove(index)}
                    className="ml-4 w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center hover:bg-red-500 hover:scale-110 transition-all flex-shrink-0 border border-red-500/30"
                  >
                    <X className="w-5 h-5 text-red-400 hover:text-white transition-colors" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Utility: normalize results to rows of { name, email, score }
const normalizeResults = (results) => {
  const table = (results && results.table) || [];
  const rows = table.map((item, i) => {
    // item may be {"Name","Email","Score"} or {"name","email","score"} or your custom keys
    const name = item.Name || item.name || item.Name?.trim?.() || item.name?.trim?.() || item.original_filename || "Unknown";
    const email = item.Email || item.email || item.Email?.trim?.() || null;
    const rawScore = item.Score ?? item.score ?? item.score?.value ?? item.Score ?? null;
    const score = rawScore === null || rawScore === undefined ? null : Number(rawScore);
    return {
      rank: i + 1,
      name,
      email,
      score,
      raw: item,
    };
  });
  return rows;
};

// download CSV helper
const downloadCSV = (rows) => {
  if (!rows || rows.length === 0) return;
  const header = ["Rank", "Name", "Email", "Score"];
  const lines = [header.join(",")];
  rows.forEach(r => {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    lines.push([r.rank, r.name, r.email ?? "", r.score != null ? r.score : ""].map(esc).join(","));
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "analysis_results.csv";
  a.click();
  URL.revokeObjectURL(url);
};

// ==========================
// === MAIN DASHBOARD =======
// ==========================
const Dashboard = () => {
  const [jobDescriptions, setJobDescriptions] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  // -------------- Backend Handler -----------------
  const handleAnalysis = async () => {
    setError(null);
    setResults(null);

    if (jobDescriptions.length === 0 && resumes.length === 0) {
      setError("Please upload at least a JD or one resume.");
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      if (jobDescriptions[0]) fd.append("jd", jobDescriptions[0]);
      resumes.forEach((r) => fd.append("resumes", r));

      const resp = await fetch("http://localhost:8000/match", {
        method: "POST",
        body: fd,
      });

      if (!resp.ok) {
        const msg = await resp.text();
        throw new Error(msg || "Server Error");
      }

      const data = await resp.json();
      setResults(data);
    } catch (err) {
      console.error(err);
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  // Upload handlers
  const handleJobDescriptionUpload = (newFiles) =>
    newFiles.length > 0 && setJobDescriptions([newFiles[0]]);

  const handleResumeUpload = (newFiles) =>
    setResumes([...resumes, ...newFiles]);

  const handleJobDescriptionRemove = (index) =>
    setJobDescriptions(jobDescriptions.filter((_, i) => i !== index));

  const handleResumeRemove = (index) =>
    setResumes(resumes.filter((_, i) => i !== index));

  // Prepare rows for table
  const rows = normalizeResults(results || { table: [] });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <Navbar />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="mb-12 text-center">
          <h1 className="text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Welcome to Interview Prep
          </h1>
          <p className="text-xl text-purple-300 font-medium max-w-3xl mx-auto">
            Upload your job descriptions and resumes to unlock AI-powered insights
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <FileUploadCard
            title="Job Description"
            subtitle="Upload the job description you're applying for"
            files={jobDescriptions}
            onFileUpload={handleJobDescriptionUpload}
            onFileRemove={handleJobDescriptionRemove}
            accept=".pdf,.docx,.txt,.doc"
            multiple={false}
            icon={FileText}
          />

          <FileUploadCard
            title="Resumes"
            subtitle="Upload one or multiple resumes"
            files={resumes}
            onFileUpload={handleResumeUpload}
            onFileRemove={handleResumeRemove}
            accept=".pdf,.docx,.txt,.doc"
            multiple={true}
            icon={Users}
          />
        </div>

        {(jobDescriptions.length > 0 || resumes.length > 0) && (
          <div className="relative group mb-8">
            <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl shadow-2xl p-8 border border-purple-500/20">
              <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
                <div className="flex items-center space-x-4">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                  <div>
                    <h3 className="text-2xl font-black text-white">Ready to proceed?</h3>
                    <p className="text-sm text-purple-300">
                      {jobDescriptions.length} JD • {resumes.length} resumes
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <button
                    type="button"
                    onClick={handleAnalysis}
                    className="relative group/btn px-6 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black text-lg rounded-2xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
                  >
                    <span className="relative flex items-center space-x-3">
                      <Sparkles className="w-6 h-6" />
                      <span>{loading ? "Running Analysis..." : "Start AI Analysis"}</span>
                    </span>
                  </button>

                  {/* CSV export button */}
                  <button
                    type="button"
                    onClick={() => downloadCSV(rows)}
                    disabled={!rows || rows.length === 0}
                    className="px-4 py-2 bg-slate-800 border border-purple-600 text-sm rounded-md text-purple-200 disabled:opacity-50"
                  >
                    Download CSV
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-4 p-4 bg-red-900/40 border border-red-500/30 rounded-lg text-red-300 font-medium">
            {error}
          </div>
        )}

        {/* -------- Results Table -------- */}
        {rows && rows.length > 0 && (
          <div className="mt-6 p-6 bg-slate-900 rounded-xl border border-purple-500/20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-white">Analysis Results</h2>
              <div className="text-sm text-purple-300">
                Showing {rows.length} {rows.length === 1 ? "candidate" : "candidates"}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full table-auto border-separate border-spacing-0">
                <thead>
                  <tr className="text-left text-sm text-purple-300">
                    <th className="px-4 py-3">#</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.rank} className="border-t border-slate-800/40">
                      <td className="px-4 py-4 text-sm text-purple-200 font-medium">{r.rank}</td>
                      <td className="px-4 py-4 text-sm text-white truncate max-w-xs">{r.name}</td>
                      <td className="px-4 py-4 text-sm text-purple-200 truncate max-w-xs">{r.email || '—'}</td>
                      <td className="px-4 py-4 text-sm text-purple-200">
                        {r.score == null ? '—' : `${(Number(r.score) * 100).toFixed(2)}%`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;