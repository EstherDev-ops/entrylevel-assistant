"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { InterviewQuestion } from "@/types";

interface QuestionEvaluation {
  questionNumber: number;
  question: string;
  score: number;
  whatWasGood: string;
  whatToImprove: string;
  sampleStrongAnswer: string;
}

interface EvaluationResult {
  evaluations: QuestionEvaluation[];
  overallScore: number;
  overallFeedback: string;
  topStrength: string;
  topImprovement: string;
}

interface PracticeModalProps {
  questions: InterviewQuestion[];
  onClose: () => void;
}

export default function PracticeModal({
  questions,
  onClose,
}: PracticeModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(
    new Array(questions.length).fill(""),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState<EvaluationResult | null>(null);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    const payload = questions.map((q, i) => ({
      question: q.question,
      why: q.why,
      answer: answers[i] || "No answer provided",
    }));

    try {
      const response = await fetch("/api/evaluate-answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses: payload }),
      });

      const data = await response.json();
      setResults(data.evaluation);
    } catch (error) {
      console.error("Evaluation failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

 return (
   <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
     <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
       {/* Header */}
       <div className="flex items-center justify-between p-6 border-b border-gray-200">
         <h2 className="text-xl font-bold text-gray-900">
           {results ? "Your Results" : "Interview Practice"}
         </h2>
         <button onClick={onClose}>
           <X className="w-6 h-6 text-gray-500 hover:text-gray-700" />
         </button>
       </div>

       <div className="p-6">
         {results ? (
           /* Results Screen */
           <div className="space-y-6">
             {/* Overall Score */}
             <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 text-center">
               <div className="text-5xl font-bold text-indigo-600 mb-2">
                 {results.overallScore}%
               </div>
               <p className="text-gray-700 font-medium">
                 {results.overallFeedback}
               </p>
             </div>

             {/* Top Strength & Improvement */}
             <div className="grid grid-cols-2 gap-4">
               <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                 <p className="text-xs font-bold text-green-700 uppercase mb-1">
                   Top Strength
                 </p>
                 <p className="text-sm text-green-900">{results.topStrength}</p>
               </div>
               <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                 <p className="text-xs font-bold text-orange-700 uppercase mb-1">
                   Work On This
                 </p>
                 <p className="text-sm text-orange-900">
                   {results.topImprovement}
                 </p>
               </div>
             </div>

             {/* Per Question Feedback */}
             {results.evaluations.map(
               (ev: {
                 questionNumber: number;
                 question: string;
                 score: number;
                 whatWasGood: string;
                 whatToImprove: string;
                 sampleStrongAnswer: string;
               }) => (
                 <div
                   key={ev.questionNumber}
                   className="border border-gray-200 rounded-xl p-5"
                 >
                   <div className="flex items-center justify-between mb-3">
                     <span className="text-sm font-bold text-gray-500">
                       Question {ev.questionNumber}
                     </span>
                     <span
                       className={`px-3 py-1 rounded-full text-sm font-bold ${
                         ev.score >= 80
                           ? "bg-green-100 text-green-700"
                           : ev.score >= 60
                             ? "bg-yellow-100 text-yellow-700"
                             : "bg-red-100 text-red-700"
                       }`}
                     >
                       {ev.score}%
                     </span>
                   </div>

                   <p className="text-gray-900 font-medium text-sm mb-4">
                     {ev.question}
                   </p>

                   <div className="space-y-3">
                     <div className="bg-green-50 rounded-lg p-3">
                       <p className="text-xs font-bold text-green-700 uppercase mb-1">
                         What was good
                       </p>
                       <p className="text-sm text-green-900">
                         {ev.whatWasGood}
                       </p>
                     </div>
                     <div className="bg-orange-50 rounded-lg p-3">
                       <p className="text-xs font-bold text-orange-700 uppercase mb-1">
                         What to improve
                       </p>
                       <p className="text-sm text-orange-900">
                         {ev.whatToImprove}
                       </p>
                     </div>
                     <div className="bg-indigo-50 rounded-lg p-3">
                       <p className="text-xs font-bold text-indigo-700 uppercase mb-1">
                         Sample strong answer
                       </p>
                       <p className="text-sm text-indigo-900">
                         {ev.sampleStrongAnswer}
                       </p>
                     </div>
                   </div>
                 </div>
               ),
             )}

             {/* Try Again */}
             <button
               onClick={() => {
                 setResults(null);
                 setCurrentIndex(0);
                 setAnswers(new Array(questions.length).fill(""));
               }}
               className="w-full py-3 border-2 border-indigo-600 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50"
             >
               Practice Again
             </button>
           </div>
         ) : (
           /* Questions Screen */
           <div>
             {/* Progress */}
             <div className="flex items-center justify-between mb-6">
               <span className="text-sm font-medium text-gray-500">
                 Question {currentIndex + 1} of {questions.length}
               </span>
               <div className="flex gap-1">
                 {questions.map((_: InterviewQuestion, i: number) => (
                   <div
                     key={i}
                     className={`h-2 w-8 rounded-full ${
                       i <= currentIndex ? "bg-indigo-600" : "bg-gray-200"
                     }`}
                   />
                 ))}
               </div>
             </div>

             {/* Question */}
             <div className="bg-gray-50 rounded-xl p-4 mb-6">
               <p className="text-gray-900 font-medium leading-relaxed">
                 {questions[currentIndex].question}
               </p>
               <p className="text-gray-500 text-sm mt-2">
                 {questions[currentIndex].why}
               </p>
             </div>

             {/* Answer textarea */}
             <textarea
               value={answers[currentIndex]}
               onChange={(e) => {
                 const updated = [...answers];
                 updated[currentIndex] = e.target.value;
                 setAnswers(updated);
               }}
               placeholder="Type your answer here..."
               rows={6}
               className="w-full border border-gray-200 rounded-xl p-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
             />

             {/* Navigation */}
             <div className="flex justify-between mt-4">
               <button
                 onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
                 disabled={currentIndex === 0}
                 className="px-4 py-2 text-gray-600 border border-gray-200 rounded-lg disabled:opacity-30 hover:bg-gray-50"
               >
                 Back
               </button>

               {currentIndex < questions.length - 1 ? (
                 <button
                   onClick={() => setCurrentIndex(currentIndex + 1)}
                   className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
                 >
                   Next
                 </button>
               ) : (
                 <button
                   onClick={handleSubmit}
                   disabled={isSubmitting}
                   className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium disabled:opacity-50"
                 >
                   {isSubmitting ? "Evaluating..." : "Submit All Answers"}
                 </button>
               )}
             </div>
           </div>
         )}
       </div>
     </div>
   </div>
 );
}
