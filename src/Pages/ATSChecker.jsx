import { useState } from "react";
import axios from "axios";
import Sidebar from "../Components/Sidebar";

import { Upload, FileText, CheckCircle, Lightbulb, Search } from "lucide-react";

const ATSChecker = () => {
  const [resume, setResume] = useState(null);

  const [jobDescription, setJobDescription] = useState("");

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);

  const analyzeResume = async () => {
    if (!resume) {
      alert("Please upload your resume");
      return;
    }

    const formData = new FormData();

    formData.append("resume", resume);

    formData.append("jobDescription", jobDescription);

    try {
      setLoading(true);

      // const response = await axios.post(
      //   "http://localhost:5000/api/ats/analyze",
      //   formData,
      // );

      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

      const response = await axios.post(`${API_URL}/api/ats/analyze`, formData);

      setResult(response.data);
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-[#070d1c]">
      <div className="fixed left-0 top-0 w-64 h-screen bg-[#0f172a] border-r border-gray-800 p-3 z-50">
        <Sidebar />
      </div>

      <div className="ml-64 min-h-screen min-w-0 p-4 sm:p-6">
        {/* Heading */}

        <div className="mb-6">
          <h1 className="text-3xl font-bold">ATS Resume Analyzer</h1>

          <p className="text-gray-400 mt-1">
            Check how well your resume matches a job description.
          </p>
        </div>

        {/* Upload + Score */}

        <div className="grid grid-cols-3 gap-5">
          {/* LEFT */}

          <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
            <h2 className="font-semibold text-lg">Upload Resume</h2>

            {/* Upload box */}

            <label className="mt-4 h-32 border border-dashed border-gray-700 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-500">
              <Upload className="text-blue-500 mb-2" />

              <p className="text-sm">Drop your PDF here</p>

              <p className="text-xs text-gray-500">
                or click to browse · max 5MB
              </p>

              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => setResume(e.target.files[0])}
              />
            </label>

            {/* Selected file */}

            {resume && (
              <div className="flex items-center gap-2 mt-3 text-sm text-green-400">
                <FileText size={16} />

                {resume.name}
              </div>
            )}

            {/* JD */}

            <label className="block text-sm mt-5 mb-2">
              Paste Job Description
            </label>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              className="w-full h-32 bg-[#0b1325] border border-gray-700 rounded-lg p-3 text-sm outline-none focus:border-blue-500 resize-none"
            />

            {/* Button */}

            <button
              onClick={analyzeResume}
              disabled={loading}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Search size={18} />

              {loading ? "Analyzing..." : "Analyze Resume"}
            </button>
          </div>

          {/* RIGHT SCORE */}

          <div className="col-span-2">
            {result ? (
              <ScoreBreakdown result={result} />
            ) : (
              <div className="bg-[#111a2d] border border-gray-800 rounded-xl h-full flex items-center justify-center text-gray-500">
                Upload your resume and click
                <span className="text-white mx-1">Analyze Resume</span>
                to see results.
              </div>
            )}
          </div>
        </div>

        {/* RESULTS */}

        {result && (
          <div className="grid grid-cols-3 gap-5 mt-5">
            {/* ATS SCORE */}

            <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
              <h2 className="font-semibold">ATS Score</h2>

              <div className="flex justify-center mt-5">
                <div className="h-36 w-36 rounded-full border-[10px] border-green-500 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-3xl font-bold">{result.overallScore}%</p>

                    <p className="text-xs text-gray-500">ATS Score</p>
                  </div>
                </div>
              </div>
            </div>

            {/* SECTION HEATMAP */}

            <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
              <h2 className="font-semibold mb-4">Section Heatmap</h2>

              <div className="space-y-3">
                <HeatmapItem name="Header" status="Present" />

                <HeatmapItem name="Professional Summary" status="Present" />

                <HeatmapItem name="Skills" status="Present" />

                <HeatmapItem name="Projects" status="Present" />

                <HeatmapItem name="Education" status="Present" />
              </div>
            </div>

            {/* MISSING KEYWORDS */}

            <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
              <h2 className="font-semibold mb-4">Missing Keywords</h2>

              <div className="flex flex-wrap gap-2">
                {result.missingKeywords.length > 0 ? (
                  result.missingKeywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="px-3 py-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 rounded-lg text-sm"
                    >
                      + {keyword}
                    </span>
                  ))
                ) : (
                  <p className="text-green-400 text-sm">
                    No major missing keywords 🎉
                  </p>
                )}
              </div>
            </div>

            {/* SUGGESTIONS */}

            <div className="col-span-3 bg-[#111a2d] border border-gray-800 rounded-xl p-5">
              <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Lightbulb size={20} className="text-yellow-400" />
                Suggestions
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {result.suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    className="border border-gray-800 rounded-lg p-4 flex gap-3"
                  >
                    <CheckCircle size={18} className="text-blue-400 mt-1" />

                    <p className="text-sm text-gray-300">{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function ScoreBreakdown({ result }) {
  return (
    <div className="bg-[#111a2d] border border-gray-800 rounded-xl p-5">
      <h2 className="text-lg font-semibold mb-5">Score Breakdown</h2>

      <ScoreItem
        name="Formatting"
        score={result.breakdown.formatting}
        weight="20%"
      />

      <ScoreItem
        name="Keyword Match"
        score={result.breakdown.keywordMatch}
        weight="25%"
      />

      <ScoreItem
        name="Skills Match"
        score={result.breakdown.skillsMatch}
        weight="20%"
      />

      <ScoreItem
        name="Grammar & Tone"
        score={result.breakdown.grammar}
        weight="15%"
      />

      <ScoreItem
        name="Sections Complete"
        score={result.breakdown.sections}
        weight="20%"
      />
    </div>
  );
}

function ScoreItem({ name, score, weight }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between mb-2">
        <div>
          <span className="text-sm">{name}</span>

          <span className="text-xs text-gray-500 ml-2">· {weight} weight</span>
        </div>

        <span className="text-green-400 text-sm font-semibold">{score}%</span>
      </div>

      <div className="h-2 bg-gray-800 rounded-full">
        <div
          className="h-2 bg-green-500 rounded-full"
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

function HeatmapItem({ name, status }) {
  return (
    <div className="flex items-center justify-between bg-green-500/10 rounded-lg p-3">
      <span className="text-sm">{name}</span>

      <span className="text-xs text-green-400">● {status}</span>
    </div>
  );
}

export default ATSChecker;
