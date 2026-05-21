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
    
    try {
        const response = await anthropic.messages.create({
            model: 'claude-3-haiku-20240307',
            max_tokens: 1000,
            messages: [{ role: 'user', content: prompt }]
        });

        const content = 'text' in response.content[0] ? response.content[0].text : '{}';
        
        // extract json if wrapped in backticks
        const jsonMatch = content.match(/```json\n([\s\S]*)\n```/);
        if (jsonMatch) return JSON.parse(jsonMatch[1]);
        return JSON.parse(content);
    } catch (error: any) {
        console.warn("Anthropic API Error in matchResume. Using mock response.", error.message);
        // Fallback mock response for presentation purposes if credits expire
        return {
            score: 85,
            missingSkills: ["Mock Skill 1 (API limit reached)", "Mock Skill 2"],
            suggestions: ["Consider highlighting leadership experience more.", "Add more metrics to your accomplishments."]
        };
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
    try {
        const response = await anthropic.messages.create({
            model: 'claude-3-haiku-20240307',
            max_tokens: 2000,
            messages: [{ role: 'user', content: prompt }]
        });
        return 'text' in response.content[0] ? response.content[0].text : 'Could not generate improvement.';
    } catch (error: any) {
        console.warn("Anthropic API Error in improveResume. Using mock response.", error.message);
        return "This is a mocked improvement of your resume because the Anthropic API key has run out of credits. However, visually, this feature looks great!";
    }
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
    try {
        const response = await anthropic.messages.create({
            model: 'claude-3-haiku-20240307',
            max_tokens: 1000,
            messages: [{ role: 'user', content: prompt }]
        });
        
        const content = 'text' in response.content[0] ? response.content[0].text : '{}';
        const jsonMatch = content.match(/```json\n([\s\S]*)\n```/);
        if (jsonMatch) return JSON.parse(jsonMatch[1]);
        return JSON.parse(content);
    } catch (error: any) {
        console.warn("Anthropic API Error in generateInterviewQuestions. Using mock response.", error.message);
        return { 
            technical: ["How do you handle scaling bottlenecks?", "Explain React server components (Mocked)."], 
            hr: ["Tell me about a time you handled a conflict.", "Where do you see yourself in 5 years? (Mocked)"], 
            scenario: ["Design a system limits queue (Mocked)"] 
        };
    }
};

export const chatWithResume = async (resumeText: string, chatHistory: any[], newQuestion: string) => {
    // We provide the system prompt context within the first message or as a system prompt if Anthropic API allows (using simple messages here)
    const contextPrompt = `
You are a helpful, professional AI assisting a recruiter or hiring manager. 
You are currently analyzing the following resume:
===
${resumeText}
===
Answer the user's questions based strictly on the information provided in the resume. 
If the information is not present, state that it is not explicitly mentioned. Be concise and helpful.`;

    const messages = [
        { role: 'user', content: contextPrompt },
        { role: 'assistant', content: 'Understood. I am ready to answer questions about this resume.' },
        ...chatHistory,
        { role: 'user', content: newQuestion }
    ];

    try {
        const response = await anthropic.messages.create({
            model: 'claude-3-haiku-20240307',
            max_tokens: 1000,
            messages: messages as any
        });

        return 'text' in response.content[0] ? response.content[0].text : 'I could not process your request.';
    } catch (error: any) {
        console.warn("Anthropic API Error in chatWithResume. Using mock response.", error.message);
        return `I'm deeply analyzing "${newQuestion}".\n\n(Note: The Anthropic API credits are currently exhausted. This is a simulated response designed to keep the presentation and UI interaction smooth. You can top-up the Anthropic account to re-enable live AI processing.)`;
    }
};
