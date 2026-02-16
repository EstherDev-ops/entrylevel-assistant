"use client";

import {
  CheckCircle,
  XCircle,
  AlertCircle,
  Target,
  Download,
  BarChart3,
  Brain,
  Sparkles,
  ArrowRight,
  MessageSquare,
  Award,
  Lightbulb,
  Zap,
} from "lucide-react";
import { ComprehensiveAnalysis } from "@/types";
import { useRouter } from "next/navigation";

interface ResultsDisplayProps {
  analysis: ComprehensiveAnalysis;
}

export default function ResultsDisplay({ analysis }: ResultsDisplayProps) {
  const router = useRouter();

  const getScoreColor = (score: number) => {
    if (score >= 80)
      return {
        bg: "bg-green-100",
        text: "text-green-700",
        bar: "bg-green-500",
      };
    if (score >= 60)
      return {
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        bar: "bg-yellow-500",
      };
    return {
      bg: "bg-red-100",
      text: "text-red-700",
      bar: "bg-red-500",
    };
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Your Resume Analysis
          </h1>
          <p className="text-gray-600">
            Recruiter-quality feedback powered by AI
          </p>
        </div>

        {/* Overall ATS Score Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Circular Score */}
            <div className="relative w-48 h-48 shrink-0">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="#e5e7eb"
                  strokeWidth="16"
                  fill="none"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="url(#gradient)"
                  strokeWidth="16"
                  fill="none"
                  strokeDasharray={`${(analysis.overallScore / 100) * 502.4} 502.4`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient
                    id="gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {analysis.overallScore}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    ATS Score
                  </div>
                </div>
              </div>
            </div>

            {/* ATS Breakdown */}
            <div className="flex-1 w-full">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                ATS Match Breakdown
              </h2>
              <div className="space-y-3">
                {Object.entries(analysis.atsBreakdown).map(([key, value]) => {
                  const color = getScoreColor(value);
                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700 capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </span>
                        <span className={`text-sm font-bold ${color.text}`}>
                          {value}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${color.bar} transition-all duration-500`}
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Honest Feedback */}
          <div className="mt-6 bg-linear-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Brain className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-purple-900 mb-1">
                  Honest Take
                </h3>
                <p className="text-sm text-purple-800 leading-relaxed">
                  {analysis.honestFeedback}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Missing Keywords */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-6 h-6 text-red-600" />
            <h2 className="text-2xl font-bold text-gray-900">
              Missing Keywords Detection
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* High Priority */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                High Priority
              </h3>
              <ul className="space-y-2">
                {analysis.missingKeywords.highPriority.map((keyword) => (
                  <li
                    key={keyword}
                    className="flex items-center gap-2 text-sm text-red-800"
                  >
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span className="font-medium">{keyword}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Medium Priority */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
              <h3 className="font-bold text-yellow-900 mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Medium Priority
              </h3>
              <ul className="space-y-2">
                {analysis.missingKeywords.mediumPriority.map((keyword) => (
                  <li
                    key={keyword}
                    className="flex items-center gap-2 text-sm text-yellow-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span className="font-medium">{keyword}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Keywords Present */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Keywords You Have
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.presentKeywords.map((keyword) => (
                <span
                  key={keyword}
                  className="px-3 py-1.5 bg-green-100 text-green-800 rounded-lg text-sm font-medium border border-green-300"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Weak Verbs Detection */}
        {analysis.weakVerbs && analysis.weakVerbs.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-indigo-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                Weak Verbs Detected
              </h2>
            </div>

            <p className="text-gray-600 mb-6">
              Replace these weak verbs to make your resume more impactful:
            </p>

            <div className="space-y-4">
              {analysis.weakVerbs.map((verb, idx) => (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row items-start md:items-center gap-4 bg-gray-50 rounded-lg p-4"
                >
                  <div className="flex items-center gap-3">
                    <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <span className="font-mono text-red-700 line-through">
                      {verb.weak}
                    </span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 hidden md:block" />
                  <div className="flex flex-wrap gap-2">
                    {verb.strong.map((strong) => (
                      <span
                        key={strong}
                        className="px-3 py-1 bg-green-100 text-green-800 rounded-lg text-sm font-semibold border border-green-300"
                      >
                        {strong}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section-by-Section Feedback */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <MessageSquare className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl font-bold text-gray-900">
              Section-by-Section Analysis
            </h2>
          </div>

          <div className="space-y-6">
            {/* Summary Section */}
            {analysis.sections.summary && (
              <div className="border-2 border-indigo-200 rounded-xl p-6 bg-indigo-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    Summary/Profile
                  </h3>
                  <span
                    className={`px-4 py-1.5 ${getScoreColor(analysis.sections.summary.score).bg} ${getScoreColor(analysis.sections.summary.score).text} rounded-full text-sm font-bold`}
                  >
                    {analysis.sections.summary.score}%
                  </span>
                </div>

                <p className="text-gray-700 mb-4 italic">
                  &ldquo;{analysis.sections.summary.feedback}&rdquo;
                </p>

                {/* Before/After */}
                {analysis.sections.summary.original &&
                  analysis.sections.summary.improved && (
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <XCircle className="w-4 h-4 text-red-600" />
                          <span className="font-bold text-red-900 text-sm">
                            Original
                          </span>
                        </div>
                        <p className="text-sm text-red-800">
                          {analysis.sections.summary.original}
                        </p>
                      </div>

                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="font-bold text-green-900 text-sm">
                            Improved
                          </span>
                        </div>
                        <p className="text-sm text-green-800">
                          {analysis.sections.summary.improved}
                        </p>
                      </div>
                    </div>
                  )}

                {/* Suggestions */}
                {analysis.sections.summary.suggestions &&
                  analysis.sections.summary.suggestions.length > 0 && (
                    <div className="bg-white border border-indigo-200 rounded-lg p-4">
                      <div className="flex items-start gap-2 mb-2">
                        <Lightbulb className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                        <span className="font-semibold text-indigo-900">
                          Action Items:
                        </span>
                      </div>
                      <ul className="space-y-1 ml-7">
                        {analysis.sections.summary.suggestions.map(
                          (suggestion, idx) => (
                            <li key={idx} className="text-sm text-indigo-800">
                              • {suggestion}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}
              </div>
            )}

            {/* Experience Section */}
            {analysis.sections.experience && (
              <div className="border-2 border-purple-200 rounded-xl p-6 bg-purple-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    Work Experience
                  </h3>
                  <span
                    className={`px-4 py-1.5 ${getScoreColor(analysis.sections.experience.score).bg} ${getScoreColor(analysis.sections.experience.score).text} rounded-full text-sm font-bold`}
                  >
                    {analysis.sections.experience.score}%
                  </span>
                </div>

                <p className="text-gray-700 mb-4 italic">
                  &ldquo;{analysis.sections.experience.feedback}&rdquo;
                </p>

                {/* Bullet Improvements */}
                {analysis.sections.experience.bulletImprovements &&
                  analysis.sections.experience.bulletImprovements.length >
                    0 && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-purple-900">
                        Bullet Point Improvements:
                      </h4>
                      {analysis.sections.experience.bulletImprovements.map(
                        (bullet, idx) => (
                          <div
                            key={idx}
                            className="bg-white border border-purple-200 rounded-lg p-4"
                          >
                            <div className="space-y-3">
                              {/* Original */}
                              <div>
                                <span className="text-xs font-bold text-red-600 uppercase mb-1 block">
                                  Original
                                </span>
                                <p className="text-sm text-gray-700">
                                  {bullet.original}
                                </p>
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {bullet.issues.map((issue, i) => (
                                    <span
                                      key={i}
                                      className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded"
                                    >
                                      {issue}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <ArrowRight className="w-5 h-5 text-purple-600 mx-auto" />

                              {/* Improved */}
                              <div>
                                <span className="text-xs font-bold text-green-600 uppercase mb-1 block">
                                  Improved
                                </span>
                                <p className="text-sm text-gray-700 font-medium">
                                  {bullet.improved}
                                </p>
                              </div>
                            </div>
                          </div>
                        ),
                      )}
                    </div>
                  )}

                {/* Suggestions */}
                {analysis.sections.experience.suggestions &&
                  analysis.sections.experience.suggestions.length > 0 && (
                    <div className="bg-white border border-purple-200 rounded-lg p-4 mt-4">
                      <div className="flex items-start gap-2 mb-2">
                        <Lightbulb className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                        <span className="font-semibold text-purple-900">
                          Action Items:
                        </span>
                      </div>
                      <ul className="space-y-1 ml-7">
                        {analysis.sections.experience.suggestions.map(
                          (suggestion, idx) => (
                            <li key={idx} className="text-sm text-purple-800">
                              • {suggestion}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}
              </div>
            )}

            {/* Projects Section */}
            {analysis.sections.projects && (
              <div className="border-2 border-blue-200 rounded-xl p-6 bg-blue-50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Projects</h3>
                  <span
                    className={`px-4 py-1.5 ${getScoreColor(analysis.sections.projects.score).bg} ${getScoreColor(analysis.sections.projects.score).text} rounded-full text-sm font-bold`}
                  >
                    {analysis.sections.projects.score}%
                  </span>
                </div>

                <p className="text-gray-700 mb-4 italic">
                  &ldquo;{analysis.sections.projects.feedback}&rdquo;
                </p>

                {/* Project Conversions */}
                {analysis.sections.projects.conversions &&
                  analysis.sections.projects.conversions.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-blue-900">
                        Student → Professional Style:
                      </h4>
                      {analysis.sections.projects.conversions.map(
                        (project, idx) => (
                          <div
                            key={idx}
                            className="bg-white border border-blue-200 rounded-lg p-4"
                          >
                            <div className="grid md:grid-cols-2 gap-4 mb-3">
                              <div>
                                <span className="text-xs font-bold text-red-600 uppercase mb-1 block">
                                  Student-style
                                </span>
                                <p className="text-sm text-gray-700">
                                  {project.original}
                                </p>
                              </div>
                              <div>
                                <span className="text-xs font-bold text-green-600 uppercase mb-1 block">
                                  Professional-style
                                </span>
                                <p className="text-sm text-gray-700 font-medium">
                                  {project.improved}
                                </p>
                              </div>
                            </div>
                            {project.technologies &&
                              project.technologies.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                  {project.technologies.map((tech) => (
                                    <span
                                      key={tech}
                                      className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded font-medium"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              )}
                          </div>
                        ),
                      )}
                    </div>
                  )}

                {/* Suggestions */}
                {analysis.sections.projects.suggestions &&
                  analysis.sections.projects.suggestions.length > 0 && (
                    <div className="bg-white border border-blue-200 rounded-lg p-4 mt-4">
                      <div className="flex items-start gap-2 mb-2">
                        <Lightbulb className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <span className="font-semibold text-blue-900">
                          Action Items:
                        </span>
                      </div>
                      <ul className="space-y-1 ml-7">
                        {analysis.sections.projects.suggestions.map(
                          (suggestion, idx) => (
                            <li key={idx} className="text-sm text-blue-800">
                              • {suggestion}
                            </li>
                          ),
                        )}
                      </ul>
                    </div>
                  )}
              </div>
            )}
          </div>
        </div>

        {/* Skill Gaps */}
        {analysis.skillGaps && analysis.skillGaps.length > 0 && (
          <div className="bg-linear-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl shadow-xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-orange-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                Skill Gap Analysis
              </h2>
            </div>

            <p className="text-gray-700 mb-4">
              To be competitive for this role, consider learning these
              technologies:
            </p>

            <div className="flex flex-wrap gap-3">
              {analysis.skillGaps.map((skill) => (
                <div
                  key={skill}
                  className="bg-white border-2 border-orange-300 rounded-lg px-4 py-2 flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-orange-600" />
                  <span className="font-semibold text-orange-900">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 🆕 PROJECT IDEAS SECTION - ADDED HERE */}
        {analysis.projectIdeas && analysis.projectIdeas.length > 0 && (
          <div className="bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-6 md:p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="w-8 h-8" />
              <h2 className="text-2xl md:text-3xl font-bold">
                {analysis.sections.projects.score === 0
                  ? "Project Ideas to Stand Out"
                  : "Upgrade Your Projects"}
              </h2>
            </div>

            <p className="text-blue-100 leading-relaxed mb-6">
              {analysis.sections.projects.score === 0
                ? "Your resume lacks projects that match this job description. Here are 3 impactful projects tailored to the role's requirements."
                : `Your current projects don't align well with this job (scored ${analysis.sections.projects.score}%). Here are 3 stronger alternatives that better demonstrate the skills this employer is looking for.`}
            </p>

            {/* Project Cards */}
            <div className="space-y-6">
              {analysis.projectIdeas.map((project, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl shadow-lg border-2 border-indigo-200 p-6 md:p-8 hover:shadow-xl transition-all duration-300 hover:border-indigo-300 text-gray-900"
                >
                  {/* Card Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-linear-to-br from-indigo-600 to-purple-600 text-white rounded-full text-xl font-bold shrink-0">
                      {idx + 1}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-bold mb-2 text-gray-900">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="w-5 h-5 text-indigo-600" />
                      <span className="font-semibold text-gray-900">
                        Tech Stack:
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 bg-indigo-100 text-indigo-800 rounded-lg text-sm font-medium border border-indigo-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Time & Difficulty */}
                  <div className="flex flex-wrap items-center gap-4 mb-6 pb-6 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-gray-500" />
                      <span className="text-sm text-gray-700">
                        <span className="font-semibold">Time:</span>{" "}
                        {project.timeToComplete}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-gray-500" />
                      <span className="text-sm text-gray-700">
                        <span className="font-semibold">Difficulty:</span>{" "}
                        {project.difficulty}
                      </span>
                    </div>
                  </div>

                  {/* What It Demonstrates */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-indigo-600" />
                      <span className="font-semibold text-gray-900">
                        What It Demonstrates:
                      </span>
                    </div>

                    <ul className="grid md:grid-cols-2 gap-2">
                      {project.demonstrates.map((skill, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <span className="text-indigo-600 font-bold shrink-0">
                            •
                          </span>
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Pro Tip */}
            <div className="mt-8 bg-linear-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl p-6 text-purple-900">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-6 h-6 shrink-0 mt-0.5 text-purple-600" />
                <div>
                  <h4 className="font-bold mb-2">💡 Pro Tip:</h4>
                  <p className="text-purple-800 leading-relaxed">
                    Start with <span className="font-semibold">Project #1</span>{" "}
                    (easiest difficulty) to build portfolio momentum quickly,
                    then tackle the others. Each project is designed to use
                    technologies mentioned in the job description.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Interview Questions */}
        {analysis.interviewQuestions &&
          analysis.interviewQuestions.length > 0 && (
            <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-6 md:p-8 text-white">
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="w-6 h-6" />
                <h2 className="text-2xl font-bold">
                  Interview Questions (Based on Resume + JD)
                </h2>
              </div>

              <p className="mb-6 opacity-90">
                Expect these questions based on your resume and the job
                description:
              </p>

              <div className="space-y-4">
                {analysis.interviewQuestions.map((q, idx) => (
                  <div
                    key={idx}
                    className="bg-white/10 backdrop-blur rounded-xl p-5 hover:bg-white/20 transition-all border border-white/20"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <span className="flex items-center justify-center w-8 h-8 bg-white/20 rounded-full text-sm font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <p className="text-white font-medium leading-relaxed">
                        {q.question}
                      </p>
                    </div>
                    <div className="ml-11 space-y-1">
                      <p className="text-white/80 text-sm">
                        <span className="font-semibold">
                          Why they&apos;re asking:
                        </span>{" "}
                        {q.why}
                      </p>
                      <p className="text-white/70 text-xs italic">
                        Based on: {q.basedOn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => alert("Practice feature coming soon!")}
                className="mt-6 w-full bg-white text-indigo-600 font-semibold py-3 px-6 rounded-xl hover:bg-gray-100 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5" />
                Practice All Questions
              </button>
            </div>
          )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => alert("Download feature coming soon!")}
            className="flex-1 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download Improved Resume Tips
          </button>
          <button
            onClick={() => router.push("/")}
            className="flex-1 bg-white text-gray-700 font-semibold py-4 px-6 rounded-xl hover:bg-gray-50 transition-all shadow-lg border-2 border-gray-200 flex items-center justify-center gap-2"
          >
            <BarChart3 className="w-5 h-5" />
            Analyze Another Resume
          </button>
        </div>
      </div>
    </div>
  );
}
