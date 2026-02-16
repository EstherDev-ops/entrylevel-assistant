"use client";

import { X, History, Clock, ChevronRight } from "lucide-react";
import { HistoryItem } from "@/types";

interface SidebarProps {
  analyses: HistoryItem[];
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ analyses, isOpen, onClose }: SidebarProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24)
      return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
    if (diffInHours < 48) return "Yesterday";

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
  };

  return (
    <>
      {/* Mobile Overlay - Dark background when sidebar is open */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-indigo-600" />
              <h2 className="text-lg font-semibold text-gray-900">
                Recent Analyses
              </h2>
            </div>

            {/* Close button - Only visible on mobile */}
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {analyses.length === 0 ? (
              // Empty State
              <div className="flex flex-col items-center justify-center h-full px-6 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <History className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">
                  No analyses yet
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Your resume analyses will appear here after you upload and
                  analyze your first resume
                </p>
              </div>
            ) : (
              // History Items
              <div className="p-4 space-y-3">
                {/* Count Badge */}
                <div className="flex items-center justify-center">
                  <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {analyses.length}{" "}
                    {analyses.length === 1 ? "Analysis" : "Analyses"}
                  </span>
                </div>

                {/* Analysis Items */}
                {analyses.slice(0, 10).map((analysis) => (
                  <button
                    key={analysis.id}
                    className="w-full bg-white hover:bg-gray-50 border border-gray-200 rounded-lg p-4 text-left transition-all group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate mb-1">
                          {analysis.resumeFileName}
                        </h3>
                        <p className="text-xs text-gray-600 truncate">
                          {analysis.company && analysis.jobTitle
                            ? `${analysis.company} - ${analysis.jobTitle}`
                            : analysis.jobTitle || "General Analysis"}
                        </p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 transition-colors shrink-0 ml-2" />
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <span
                        className={`text-lg font-bold px-2.5 py-1 rounded ${getScoreColor(analysis.atsScore)}`}
                      >
                        {analysis.atsScore}%
                      </span>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3.5 h-3.5" />
                        {getTimeAgo(analysis.createdAt)}
                      </div>
                    </div>
                  </button>
                ))}

                {/* View All Button */}
                {analyses.length > 10 && (
                  <button className="w-full py-2.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors">
                    View All History
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
