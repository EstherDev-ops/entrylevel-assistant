"use client";

import { TrendingUp, Shield, Zap } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="text-center mb-12 md:mb-16">
      {/* Main Headline */}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
        Get Your Resume{" "}
        <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          ATS-Ready
        </span>
      </h2>

      {/* Description */}
      <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-8 md:mb-12 px-4">
        Upload your resume and job description. Get instant, actionable feedback
        to beat the robots and land interviews.
      </p>

      {/* Stats Cards - Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-12">
        <StatCard
          icon={<TrendingUp className="w-6 h-6 md:w-8 md:h-8" />}
          value="10K+"
          label="Resumes Analyzed"
          color="indigo"
        />
        <StatCard
          icon={<Zap className="w-6 h-6 md:w-8 md:h-8" />}
          value="85%"
          label="Avg. Improvement"
          color="purple"
        />
        <StatCard
          icon={<Shield className="w-6 h-6 md:w-8 md:h-8" />}
          value="Free"
          label="Always"
          color="pink"
        />
      </div>

      {/* Process Steps - Responsive */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <ProcessStep number="1" title="Upload" />
        <ProcessStep number="2" title="Analyze" />
        <ProcessStep number="3" title="Improve" />
      </div>
    </div>
  );
}

// Stat Card Component
interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: "indigo" | "purple" | "pink";
}

function StatCard({ icon, value, label, color }: StatCardProps) {
  const colorClasses = {
    indigo: "from-indigo-500 to-indigo-600",
    purple: "from-purple-500 to-purple-600",
    pink: "from-pink-500 to-pink-600",
  };

  return (
    <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div
        className={`inline-flex p-3 md:p-4 rounded-lg bg-linear-to-br ${colorClasses[color]} mb-3 md:mb-4 text-white`}
      >
        {icon}
      </div>
      <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
        {value}
      </div>
      <div className="text-sm md:text-base text-gray-600">{label}</div>
    </div>
  );
}

// Process Step Component
function ProcessStep({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 md:gap-4 bg-white rounded-lg p-4 shadow-sm border border-gray-100">
      <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center text-lg md:text-xl font-bold">
        {number}
      </div>
      <span className="text-base md:text-lg font-semibold text-gray-900">
        {title}
      </span>
    </div>
  );
}
