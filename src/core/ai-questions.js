// AI-powered question generator for junior-dev-friendly questions

export class AIQuestionGenerator {
    constructor(aiClient, memory) {
        this.aiClient = aiClient;
        this.memory = memory;
    }

    async generateQuestions(files) {
        const allQuestions = [];
        
        // Limit to first 5 files to avoid too many API calls
        const filesToAnalyze = files.slice(0, 5);
        
        for (const filePath of filesToAnalyze) {
            const file = this.memory.getFile(filePath);
            if (!file) continue;
            
            // Skip very small files
            if (file.lines < 20) continue;
            
            const questions = await this.generateQuestionsForFile(filePath, file);
            allQuestions.push(...questions);
            
            // Add delay between API calls
            await new Promise(resolve => setTimeout(resolve, 1500));
        }
        
        // Add a couple general project questions
        const projectQuestions = await this.generateProjectQuestions(files.length);
        allQuestions.push(...projectQuestions);
        
        // Limit total questions to 10-12 for a good chat experience
        return allQuestions.slice(0, 12);
    }

    async generateQuestionsForFile(filePath, file) {
        const codeSnippet = file.content.slice(0, 1500); // First 1500 chars
        
        const systemPrompt = `You are a friendly code reviewer chatting with a junior developer. 
Ask 2-3 simple, practical questions about their code. 
Be conversational and friendly, not technical or intimidating.
Focus on: code quality, readability, error handling, testing, and best practices.
Keep questions short and easy to understand.`;

        const prompt = `I'm looking at this ${file.language} file (${file.lines} lines):

\`\`\`
${codeSnippet}
${file.content.length > 1500 ? '... (truncated)' : ''}
\`\`\`

Ask me 2-3 friendly questions about this code. Make them conversational and junior-dev-friendly.

Return ONLY a JSON array (no markdown, no explanation):
[
  {"question": "I see you're using var. Any reason you didn't use let or const?"},
  {"question": "There are a lot of console.log statements. Are these for debugging?"}
]`;

        try {
            const response = await this.aiClient.generateResponse(prompt, systemPrompt);
            
            if (!response) {
                return [];
            }

            // Try to parse JSON from response
            const jsonMatch = response.match(/\[[\s\S]*?\]/);
            if (jsonMatch) {
                try {
                    const parsed = JSON.parse(jsonMatch[0]);
                    return parsed.map(q => ({
                        file: filePath,
                        category: 'Code Quality',
                        question: q.question,
                        context: null
                    }));
                } catch (parseError) {
                    console.error('Failed to parse AI response');
                    return [];
                }
            }
        } catch (error) {
            console.error('AI question generation failed:', error.message);
        }

        return [];
    }

    async generateProjectQuestions(fileCount) {
        const systemPrompt = `You are a friendly code reviewer chatting with a junior developer.
Ask 2 simple questions about their overall project.
Be conversational and encouraging.`;

        const prompt = `This project has ${fileCount} files. 

Ask me 2 friendly questions about the project overall (like testing strategy, code organization, etc).

Return ONLY a JSON array:
[
  {"question": "How do you keep track of what each file does?"},
  {"question": "What's your testing strategy for this project?"}
]`;

        try {
            const response = await this.aiClient.generateResponse(prompt, systemPrompt);
            
            if (!response) {
                return [];
            }

            const jsonMatch = response.match(/\[[\s\S]*?\]/);
            if (jsonMatch) {
                try {
                    const parsed = JSON.parse(jsonMatch[0]);
                    return parsed.map(q => ({
                        file: 'PROJECT',
                        category: 'General',
                        question: q.question,
                        context: null
                    }));
                } catch (parseError) {
                    return [];
                }
            }
        } catch (error) {
            console.error('Project question generation failed');
        }

        return [];
    }
}
