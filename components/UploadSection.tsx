"use client";

import { useState } from "react";
import { Upload, FileText, Loader2, Lightbulb, Zap } from "lucide-react";
import { HistoryItem } from "@/types";

interface UploadSectionProps {
  onAnalysisComplete: (analysis: HistoryItem) => void;
}

export default function UploadSection({
  onAnalysisComplete,
}: UploadSectionProps) {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [saveToHistory, setSaveToHistory] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileSelect = (file: File) => {
    if (
      file &&
      (file.type === "application/pdf" ||
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
    ) {
      if (file.size <= 5 * 1024 * 1024) {
        // 5MB limit
        setResumeFile(file);
      } else {
        alert("File size must be less than 5MB");
      }
    } else {
      alert("Please upload a PDF or DOCX file");
    }
  };

 const handleAnalyze = async () => {
   if (!resumeFile) return;

   setIsAnalyzing(true);

   try {
     // Step 1: Parse the resume file
     const formData = new FormData();
     formData.append("file", resumeFile);

     const parseResponse = await fetch("/api/parse-resume", {
       method: "POST",
       body: formData,
     });

     if (!parseResponse.ok) {
       throw new Error("Failed to parse resume");
     }

     const { text: resumeText } = await parseResponse.json();

     // Step 2: Analyze with Claude
     const analyzeResponse = await fetch("/api/analyze", {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify({
         resumeText,
         jobDescription: jobDescription || null,
       }),
     });

     if (!analyzeResponse.ok) {
       throw new Error("Failed to analyze resume");
     }

     const { analysis } = await analyzeResponse.json();

     // Create history item
     const newAnalysis: HistoryItem = {
       id: Date.now().toString(),
       resumeFileName: resumeFile.name.replace(/\.(pdf|docx)$/i, ""),
       jobTitle: "Software Engineer", // TODO: Extract from job description
       company: "Tech Company", // TODO: Extract from job description
       atsScore: analysis.overallScore,
       createdAt: new Date(),
     };

     if (saveToHistory) {
       onAnalysisComplete(newAnalysis); // Store analysis and navigate to results
       
     }

     // TODO: Show results in a modal or navigate to results page
     // Store analysis and navigate to results
     sessionStorage.setItem("currentAnalysis", JSON.stringify(analysis));
     window.location.href = "/results";
   } catch (error) {
     console.error("Error:", error);
     alert("Something went wrong. Please try again.");
   } finally {
     setIsAnalyzing(false);
   }
 };

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Upload Section */}
      <section className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
          1. Upload Your Resume
        </h3>

        {/* Desktop: Drag & Drop */}
        <div
          className={`
            hidden sm:block
            border-2 border-dashed rounded-xl p-8 md:p-12
            transition-all duration-200 cursor-pointer
            ${isDragging ? "border-indigo-500 bg-indigo-50" : "border-gray-300 bg-gray-50 hover:border-indigo-400"}
            ${resumeFile ? "border-green-500 bg-green-50" : ""}
          `}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files[0];
            if (file) handleFileSelect(file);
          }}
          onClick={() => document.getElementById("file-input")?.click()}
        >
          <div className="flex flex-col items-center text-center">
            {resumeFile ? (
              <>
                <FileText className="w-16 h-16 text-green-600 mb-4" />
                <h4 className="text-lg font-semibold text-green-900 mb-2">
                  {resumeFile.name}
                </h4>
                <p className="text-sm text-gray-600">
                  {(resumeFile.size / 1024).toFixed(1)} KB • Click to change
                </p>
              </>
            ) : (
              <>
                <Upload className="w-16 h-16 text-gray-400 mb-4" />
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Drag & drop your resume here
                </h4>
                <p className="text-sm text-gray-600 mb-1">or click to browse</p>
                <p className="text-xs text-gray-500">
                  Supports: PDF, DOCX (Max 5MB)
                </p>
              </>
            )}
          </div>
        </div>

        {/* Mobile: Button */}
        <div className="sm:hidden">
          <button
            onClick={() => document.getElementById("file-input")?.click()}
            className={`
              w-full py-4 px-6 rounded-xl font-medium transition-all
              flex items-center justify-center gap-3
              ${
                resumeFile
                  ? "bg-green-50 border-2 border-green-500 text-green-900"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }
            `}
          >
            {resumeFile ? (
              <>
                <FileText className="w-5 h-5" />
                <span className="truncate">{resumeFile.name}</span>
              </>
            ) : (
              <>
                <Upload className="w-5 h-5" />
                Choose File
              </>
            )}
          </button>
          {resumeFile && (
            <p className="text-xs text-gray-600 mt-2 text-center">
              {(resumeFile.size / 1024).toFixed(1)} KB • Tap to change
            </p>
          )}
        </div>

        <input
          id="file-input"
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileSelect(file);
          }}
        />
      </section>

      {/* Job Description Section */}
      <section className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
          2. Paste Job Description{" "}
          <span className="text-base font-normal text-gray-600">
            (Optional but Recommended)
          </span>
        </h3>

        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 md:p-4 mb-4 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <p className="text-sm text-indigo-900">
            Adding a job description helps us tailor feedback to the specific
            role
          </p>
        </div>

        <textarea
          className="w-full border border-gray-300 rounded-xl p-4 text-sm md:text-base
                     focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     min-h-37.5 md:min-h-50 resize-none"
          placeholder="Paste the job description here...

We are looking for a Senior Software Engineer with 5+ years of experience in React, Node.js, and cloud technologies..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          maxLength={5000}
        />
        <div className="text-right mt-2">
          <span className="text-xs text-gray-500">
            {jobDescription.length} / 5000 characters
          </span>
        </div>
      </section>

      {/* Save to History Checkbox */}
      <div className="bg-linear-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-4 md:p-6">
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={saveToHistory}
            onChange={(e) => setSaveToHistory(e.target.checked)}
            className="mt-1 w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
          />
          <div>
            <span className="text-sm md:text-base font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
              Save this analysis to my history
            </span>
            <p className="text-xs md:text-sm text-gray-600 mt-1">
              Access your analysis anytime. Compare multiple resume versions and
              track improvements.
            </p>
          </div>
        </label>
      </div>

      {/* Analyze Button */}
      <button
        onClick={handleAnalyze}
        disabled={!resumeFile || isAnalyzing}
        className="w-full bg-linear-to-r from-indigo-600 to-purple-600 text-white 
                   py-4 md:py-5 px-6 rounded-xl font-semibold text-base md:text-lg
                   hover:from-indigo-700 hover:to-purple-700 
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transform hover:scale-[1.02] active:scale-[0.98]
                   transition-all duration-200 shadow-lg hover:shadow-xl
                   flex items-center justify-center gap-3"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="w-5 h-5 md:w-6 md:h-6 animate-spin" />
            Analyzing Your Resume...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5 md:w-6 md:h-6" />
            Analyze My Resume
          </>
        )}
      </button>

      <p className="text-center text-xs md:text-sm text-gray-500">
        Analysis takes 10-15 seconds • Your data is secure and private
      </p>

      {/* How It Works Section */}
      <div
        id="how-it-works"
        className="bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl p-6 md:p-8 mt-12"
      >
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 text-center mb-8">
          How It Works
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <HowItWorksStep
            number="1"
            title="Upload & Paste"
            description="Add your resume and the job description you're targeting"
          />
          <HowItWorksStep
            number="2"
            title="AI Analysis"
            description="Our AI scans for ATS compatibility and keyword matches"
          />
          <HowItWorksStep
            number="3"
            title="Get Feedback"
            description="Receive section-by-section coaching with improvement suggestions"
          />
        </div>
      </div>
    </div>
  );
}

function HowItWorksStep({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 md:w-16 md:h-16 bg-linear-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center text-xl md:text-2xl font-bold mx-auto mb-4">
        {number}
      </div>
      <h4 className="text-base md:text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h4>
      <p className="text-sm md:text-base text-gray-600">{description}</p>
    </div>
  );
}
