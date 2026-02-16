"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ComprehensiveAnalysis } from "@/types";
import ResultsDisplay from "@/components/ResultsDisplay";
import { Loader2 } from "lucide-react";

export default function ResultsPage() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<ComprehensiveAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const analysisData = sessionStorage.getItem("currentAnalysis");
    const timer = setTimeout(() => {
      if (analysisData) {
        setAnalysis(JSON.parse(analysisData));
      }
      setLoading(false);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading your analysis...</p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            No Analysis Found
          </h1>
          <p className="text-gray-600 mb-6">Please analyze a resume first</p>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return <ResultsDisplay analysis={analysis} />;
}
