"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import HeroSection from "@/components/HeroSection";
import UploadSection from '@/components/UploadSection';
import { HistoryItem } from "@/types";

export default function Home() {
  const [analyses, setAnalyses] = useState<HistoryItem[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

   const handleAnalysisComplete = (newAnalysis: HistoryItem) => {
    setAnalyses((prev) => [newAnalysis, ...prev]);
   };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50">
      {/* Header at the top */}
      <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />

      <div className="flex">
        {/* Sidebar on the left */}
        <Sidebar
          analyses={analyses}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main content area */}
        <main className="flex-1 lg:ml-80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            {/* Hero Section */}
            <HeroSection />
            <UploadSection onAnalysisComplete={handleAnalysisComplete} />
          </div>
        </main>
      </div>
    </div>
  );
}
