import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { responses } = await request.json();

    const prompt = `You are an expert interview coach. A candidate has answered the following interview questions. Evaluate each answer and provide structured feedback.

Here are the questions and answers:

${responses
  .map(
    (r: { question: string; why: string; answer: string }, i: number) => `
Question ${i + 1}: ${r.question}
Why they ask this: ${r.why}
Candidate's Answer: ${r.answer}
`,
  )
  .join("\n---\n")}

For each question, provide feedback in this exact JSON format. Return ONLY the JSON, no extra text:

{
  "evaluations": [
    {
      "questionNumber": 1,
      "question": "the question text",
      "score": 75,
      "whatWasGood": "specific things done well",
      "whatToImprove": "specific areas to improve",
      "sampleStrongAnswer": "a model answer they can learn from"
    }
  ],
  "overallScore": 75,
  "overallFeedback": "2-3 sentence summary of overall performance",
  "topStrength": "their single biggest strength across all answers",
  "topImprovement": "the single most important thing to work on"
}`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          max_tokens: 2000,
          messages: [{ role: "user", content: prompt }],
        }),
      },
    );

    if (!response.ok) {
      throw new Error("Groq API request failed");
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    const clean = content.replace(/```json|```/g, "").trim();
    const evaluation = JSON.parse(clean);

    return NextResponse.json({ evaluation });
  } catch (error) {
    console.error("Evaluation error:", error);
    return NextResponse.json(
      { error: "Failed to evaluate answers" },
      { status: 500 },
    );
  }
}
