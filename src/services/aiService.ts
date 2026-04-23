import { anthropic } from '../config/anthropic';

export const matchResume = async (resumeText: string, jobDescription: string) => {
    const prompt = `
You are an expert ATS (Applicant Tracking System) and senior technical recruiter.
Please analyze the following resume and compare it to the given job description.
Return the result strictly as a valid JSON object with the following keys:
- "score": A number out of 100 representing the match percentage.
- "missingSkills": A list of strings containing key skills from the job description missing in the resume.
- "suggestions": A list of actionable suggestions for the candidate to improve their fit.

Resume:
${resumeText}

Job Description:
${jobDescription}
`;
    
    const response = await anthropic.messages.create({
        model: 'claude-3-haiku-20240307',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
    });

    const content = 'text' in response.content[0] ? response.content[0].text : '{}';
    try {
        // extract json if wrapped in backticks
        const jsonMatch = content.match(/```json\n([\s\S]*)\n```/);
        if (jsonMatch) return JSON.parse(jsonMatch[1]);
        return JSON.parse(content);
    } catch {
        return { score: 0, missingSkills: [], suggestions: ["Error parsing response"] };
    }
};

export const improveResume = async (resumeText: string, jobDescription: string) => {
    const prompt = `
You are an expert resume writer. Please rewrite the following resume to better match the provided job description.
Maintain an ATS-friendly, clean, professional structure.
Do not invent experiences, but highlight the most relevant achievements and reword bullet points for maximum impact.

Job Description:
${jobDescription}

Resume:
${resumeText}
`;
    const response = await anthropic.messages.create({
        model: 'claude-3-haiku-20240307',
        max_tokens: 2000,
        messages: [{ role: 'user', content: prompt }]
    });
    return 'text' in response.content[0] ? response.content[0].text : 'Could not generate improvement.';
};

export const generateInterviewQuestions = async (resumeText: string, jobDescription: string) => {
    const prompt = `
You are an expert hiring manager. Based on the provided resume and job description, generate a structured list of interview questions tailored to the candidate.
Return the result strictly as a valid JSON object with the following keys:
- "technical": A list of technical questions (strings).
- "hr": A list of behavioral/HR questions (strings).
- "scenario": A list of scenario-based questions (strings).

Job Description:
${jobDescription}

Resume:
${resumeText}
`;
    const response = await anthropic.messages.create({
        model: 'claude-3-haiku-20240307',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
    });
    
    const content = 'text' in response.content[0] ? response.content[0].text : '{}';
    try {
        const jsonMatch = content.match(/```json\n([\s\S]*)\n```/);
        if (jsonMatch) return JSON.parse(jsonMatch[1]);
        return JSON.parse(content);
    } catch {
        return { technical: [], hr: [], scenario: [] };
    }
};
