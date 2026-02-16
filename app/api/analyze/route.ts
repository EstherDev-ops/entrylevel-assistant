import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { resumeText, jobDescription } = await request.json();

    if (!resumeText) {
      return NextResponse.json(
        { error: "Resume text is required" },
        { status: 400 },
      );
    }

   const prompt = `You are a senior recruiter with 15+ years of experience reviewing resumes. Analyze this resume with brutal honesty and provide comprehensive, actionable feedback.

${jobDescription ? `JOB DESCRIPTION:\n${jobDescription}\n\n` : ""}

RESUME TEXT:\n${resumeText}

Your task: Provide a comprehensive JSON analysis that helps the candidate improve their resume specifically for this role.

CRITICAL INSTRUCTIONS:
1. Find ACTUAL weak verbs from the resume (don't make up examples)
2. Extract ACTUAL bullet points to improve (use their real text)
3. Generate interview questions based on BOTH the resume content AND job requirements
4. Generate 3 project ideas ONLY if: (a) resume has no projects section, OR (b) projects score < 40%
5. Project ideas must use technologies from the job description
6. Be brutally honest but constructive
7. Provide specific, actionable suggestions with examples

Return ONLY valid JSON in this exact structure:

{
  "overallScore": <number 0-100>,
  "atsBreakdown": {
    "keywordMatch": <number 0-100>,
    "skillsAlignment": <number 0-100>,
    "experienceRelevance": <number 0-100>,
    "formatting": <number 0-100>
  },
  "honestFeedback": "<2-3 sentences of brutally honest feedback like a senior recruiter would give. Don't sugarcoat - tell them what's actually wrong and what's strong.>",
  "missingKeywords": {
    "highPriority": ["<must-have keyword from JD>", "<another critical missing keyword>"],
    "mediumPriority": ["<nice-to-have keyword>", "<another medium priority keyword>"]
  },
  "presentKeywords": ["<keyword found in resume>", "<another present keyword>"],
  "sections": {
    "summary": {
      "score": <number 0-100>,
      "feedback": "<recruiter-style feedback on their summary/objective>",
      "suggestions": ["<specific improvement 1>", "<specific improvement 2>"],
      "original": "<extract their actual summary text if it exists, or 'No summary section found'>",
      "improved": "<rewrite their summary professionally with impact and metrics>"
    },
    "experience": {
      "score": <number 0-100>,
      "feedback": "<honest feedback about their work experience section>",
      "suggestions": ["<actionable suggestion 1>", "<actionable suggestion 2>"],
      "bulletImprovements": [
        {
          "original": "<ACTUAL bullet point from their resume>",
          "improved": "<rewritten version with strong verb, specifics, and metrics>",
          "issues": ["<what's wrong with original>", "<another issue>"]
        },
        {
          "original": "<another ACTUAL bullet from resume>",
          "improved": "<improved version>",
          "issues": ["<issue 1>", "<issue 2>"]
        }
      ]
    },
    "projects": {
      "score": <number 0-100>,
      "feedback": "<feedback on their projects section>",
      "suggestions": ["<suggestion 1>", "<suggestion 2>"],
      "conversions": [
        {
          "original": "<ACTUAL project description from resume if exists>",
          "improved": "<professional conversion with technologies and impact>",
          "technologies": ["<tech 1>", "<tech 2>"]
        }
      ]
    },
    "skills": {
      "score": <number 0-100>,
      "feedback": "<feedback on skills section>",
      "suggestions": ["<how to improve skills section>"]
    },
    "education": {
      "score": <number 0-100>,
      "feedback": "<feedback on education section>",
      "suggestions": ["<suggestions for education section>"]
    }
  },
  "weakVerbs": [
    {
      "weak": "<ACTUAL weak phrase found in resume like 'Responsible for' or 'Helped with'>",
      "strong": ["<strong replacement 1>", "<strong replacement 2>", "<strong replacement 3>"]
    }
  ],
  "skillGaps": ["<missing skill from JD>", "<another gap>"],
  "interviewQuestions": [
    {
      "question": "<specific question they'll likely be asked based on resume + JD>",
      "why": "<why the interviewer is asking this - what are they testing for>",
      "basedOn": "<what from resume or JD triggered this question>"
    },
    {
      "question": "<another question>",
      "why": "<reason>",
      "basedOn": "<trigger>"
    },
    {
      "question": "<question 3>",
      "why": "<reason>",
      "basedOn": "<trigger>"
    },
    {
      "question": "<question 4>",
      "why": "<reason>",
      "basedOn": "<trigger>"
    },
    {
      "question": "<question 5>",
      "why": "<reason>",
      "basedOn": "<trigger>"
    }
  ],
  "projectIdeas": [
    {
      "title": "<impressive, specific project name that uses JD technologies>",
      "description": "<2-3 sentences explaining what it does, why it's impressive, and how it relates to the job. Be specific about features and functionality.>",
      "techStack": ["<tech from JD>", "<another tech from JD>", "<3rd relevant tech>"],
      "timeToComplete": "<realistic estimate: 1-2 weeks, 2-3 weeks, 3-4 weeks>",
      "difficulty": "<Beginner | Beginner-Intermediate | Intermediate | Intermediate-Advanced | Advanced>",
      "demonstrates": ["<key skill 1>", "<key skill 2>", "<key skill 3>", "<key skill 4>"]
    },
    {
      "title": "<2nd project idea - different type than first>",
      "description": "<description>",
      "techStack": ["<tech>"],
      "timeToComplete": "<time>",
      "difficulty": "<level>",
      "demonstrates": ["<skill>"]
    },
    {
      "title": "<3rd project idea - most advanced>",
      "description": "<description>",
      "techStack": ["<tech>"],
      "timeToComplete": "<time>",
      "difficulty": "<level>",
      "demonstrates": ["<skill>"]
    }
  ]
}

IMPORTANT REMINDERS:
- Extract REAL text from the resume, don't invent content
- Be honest but constructive
- Focus on what matters for THIS specific job
- Generate 5-7 interview questions that are relevant to BOTH the resume and job description
- Generate 3 project ideas ONLY if resume lacks projects OR projects score < 40%
- Project ideas MUST use technologies mentioned in the job description
- Order projects by difficulty: easiest first, hardest last
- Make projects achievable but impressive
- If resume has strong projects (score >= 40%), return empty array for projectIdeas
- If resume lacks a section (e.g., no projects), acknowledge it in feedback`;
    // Call Groq API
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
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          temperature: 0.3,
          response_format: { type: "json_object" },
        }),
      },
    );

    if (!response.ok) {
      throw new Error("Groq API request failed");
    }

    const data = await response.json();
    const analysis = JSON.parse(data.choices[0].message.content);

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("Error analyzing resume:", error);
    return NextResponse.json(
      { error: "Failed to analyze resume. Please try again." },
      { status: 500 },
    );
  }
}
