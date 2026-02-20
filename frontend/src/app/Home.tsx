"use client";

import { useState, useRef, useCallback } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Upload,
  FileText,
  Sparkles,
  Target,
  XCircle,
  Loader2,
  X,
} from "lucide-react";

interface AnalysisResult {
  extracted_skills: string[];
  missing_skills: string[];
  ats_score: number;
  job_match_percentage: number;
  summary: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile?.type === "application/pdf") {
      setFile(droppedFile);
      setError(null);
    } else {
      setError("Please upload a PDF file");
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setError(null);
    }
  };

  const handleSubmit = async () => {
    if (!file || !jobDescription.trim()) {
      setError("Please upload a resume and enter a job description");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("job_description", jobDescription);

      const response = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data: AnalysisResult = await response.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600";
    if (score >= 60) return "text-amber-600";
    return "text-red-600";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Fair";
    return "Needs Work";
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* HERO */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-3 text-[#F2542D]">
            Analyze Your Resume with{" "}
            <span className="text-black">AI Precision</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-sm">
            Upload your resume and job description to get ATS scores,
            skill gaps, and actionable feedback.
          </p>
        </div>

        {/* INPUT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* UPLOAD */}
          <Card className="border border-gray-200 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Upload className="w-4 h-4" />
                Upload Resume
              </CardTitle>
              <CardDescription className="text-xs">
                PDF only • Max 10MB
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div
                className={`group border border-dashed border-gray-300 bg-gray-50 p-8 text-center cursor-pointer transition ${
                  dragging ? "border-[#F2542D] bg-orange-50" : ""
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {file ? (
                  <div className="flex items-center justify-between bg-white border border-gray-200 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-[#F2542D]" />
                      <div className="text-left">
                        <p className="text-sm font-medium">{file.name}</p>
                        <p className="text-xs text-gray-500">
                          {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </div>

                    <X
                      className="w-4 h-4 cursor-pointer text-gray-400 hover:text-black"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                      }}
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Upload className="w-8 h-8 mx-auto text-gray-400 group-hover:text-[#F2542D] transition" />
                    <p className="text-sm font-medium">
                      Drag & drop your resume
                    </p>
                    <p className="text-xs text-gray-500">
                      or click to browse
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* JOB DESCRIPTION */}
          <Card className="border border-gray-200 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="w-4 h-4" />
                Job Description
              </CardTitle>
            </CardHeader>

            <CardContent>
              <Textarea
                placeholder="Paste the complete job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="min-h-[220px] resize-none text-sm"
              />
              <p className="text-right text-xs text-gray-400 mt-2">
                {jobDescription.length} characters
              </p>
            </CardContent>
          </Card>
        </div>

        {/* BUTTON */}
        <div className="mt-8">
          <button
            onClick={handleSubmit}
            disabled={loading || !file || !jobDescription.trim()}
            className=" p-4 rounded-lg h-12 text-sm font-semibold bg-[#F2542D] hover:bg-[#d94824] text-white"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin inline" />
                Analyzing...
              </>
            ) : (
              <>Analyze Resume</>
            )}
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm flex gap-2">
            <XCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        {/* RESULTS */}
        {result && (
          <div className="mt-12 space-y-8">
            {/* SCORE CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* ATS */}
              <Card className="border border-gray-200 shadow-sm">
                <CardContent className="p-8 text-center">
                  <p className="text-sm text-gray-500 mb-5">ATS Score</p>

                  <div className="relative w-36 h-36 mx-auto">
                    <svg className="w-36 h-36 -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="#e5e7eb"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="#F2542D"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray="283"
                        strokeDashoffset={
                          283 - (283 * result.ats_score) / 100
                        }
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold">
                        {result.ats_score}%
                      </span>
                      <span
                        className={`text-xs ${getScoreColor(
                          result.ats_score
                        )}`}
                      >
                        {getScoreLabel(result.ats_score)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* JOB MATCH */}
              <Card className="border border-gray-200 shadow-sm">
                <CardContent className="p-8">
                  <p className="text-sm text-gray-500 mb-4">Job Match</p>
                  <Progress value={result.job_match_percentage} />
                  <p className="text-sm font-semibold mt-2">
                    {result.job_match_percentage}% match
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* SUMMARY */}
            <Card className="border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F2542D]" />
                  AI Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">{result.summary}</p>
              </CardContent>
            </Card>

            {/* SKILLS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base">
                    ✅ Matched Skills
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {result.extracted_skills.map((s, i) => (
                    <Badge
                      key={i}
                      className="bg-emerald-50 text-emerald-700 border border-emerald-200"
                    >
                      {s}
                    </Badge>
                  ))}
                </CardContent>
              </Card>

              <Card className="border border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base">
                    ❌ Missing Skills
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {result.missing_skills.map((s, i) => (
                    <Badge
                      key={i}
                      className="bg-red-50 text-red-700 border border-red-200"
                    >
                      {s}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}