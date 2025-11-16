export class QuestionGenerator {
    constructor(client, memory) {
        this.client = client;
        this.memory = memory;
        this.questionCategories = [
            'Architecture', 'Code Quality', 'Performance', 'Security',
            'Testing', 'Documentation', 'Error Handling', 'Design Patterns',
            'Naming Conventions', 'Dependencies', 'Scalability', 'Maintainability'
        ];
    }

    async generateQuestions(changedFiles) {
        const allQuestions = [];

        // Limit to first 3 files to avoid rate limits
        const filesToAnalyze = changedFiles.slice(0, 3);
        
        if (changedFiles.length > 3) {
            console.log(`⚠️  Analyzing first 3 of ${changedFiles.length} files to avoid rate limits\n`);
        }

        for (const filePath of filesToAnalyze) {
            const file = this.memory.getFile(filePath);
            if (!file) continue;

            console.log(`🔍 Analyzing ${filePath}...`);

            const questions = await this.analyzeFile(filePath, file);
            allQuestions.push(...questions);
            
            // Add delay between files
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        // Add pattern-based questions for remaining files
        for (const filePath of changedFiles.slice(3)) {
            const file = this.memory.getFile(filePath);
            if (!file) continue;
            
            const patternQuestions = this.generatePatternQuestions(filePath, file);
            allQuestions.push(...patternQuestions);
        }

        // Add codebase-wide questions
        const globalQuestions = await this.generateGlobalQuestions(changedFiles);
        allQuestions.push(...globalQuestions);

        return allQuestions;
    }

    async analyzeFile(filePath, file) {
        const questions = [];

        // Generate AI-powered questions
        const aiQuestions = await this.generateAIQuestions(filePath, file);
        questions.push(...aiQuestions);

        // Add pattern-based questions
        const patternQuestions = this.generatePatternQuestions(filePath, file);
        questions.push(...patternQuestions);

        return questions;
    }

    async generateAIQuestions(filePath, file) {
        // Skip AI questions for very large files to save API calls
        if (file.lines > 500) {
            console.log(`  ⏭️  Skipping AI analysis (file too large), using pattern detection only`);
            return [];
        }
        
        const systemPrompt = 'You are a senior code reviewer. Analyze code and return ONLY a JSON array of questions. No other text.';
        
        const prompt = `Analyze this ${file.language} code and ask 3-5 critical questions about code quality, bugs, or design issues.

File: ${filePath} (${file.lines} lines)

Code snippet:
\`\`\`
${file.content.slice(0, 1500)}${file.content.length > 1500 ? '\n... (truncated)' : ''}
\`\`\`

Return ONLY a JSON array (no markdown, no explanation):
[
  {"category": "Security", "question": "Why is user input not sanitized?"},
  {"category": "Performance", "question": "This loop is O(n²). Optimization needed?"}
]`;

        try {
            const response = await this.client.generateResponse(prompt, systemPrompt);
            
            if (!response) {
                console.log(`  ⚠️  No AI response, using pattern detection only`);
                return [];
            }

            // Try to parse JSON from response
            const jsonMatch = response.match(/\[[\s\S]*?\]/);
            if (jsonMatch) {
                try {
                    const parsed = JSON.parse(jsonMatch[0]);
                    console.log(`  ✅ Generated ${parsed.length} AI questions`);
                    return parsed.map(q => ({
                        file: filePath,
                        category: q.category || 'General',
                        question: q.question,
                        context: null
                    }));
                } catch (parseError) {
                    console.log(`  ⚠️  Failed to parse AI response, using pattern detection only`);
                }
            } else {
                console.log(`  ⚠️  No JSON found in response, using pattern detection only`);
            }
        } catch (error) {
            // Silently fall back to pattern questions
            console.log(`  ⚠️  AI analysis failed, using pattern detection only`);
        }

        return [];
    }

    generatePatternQuestions(filePath, file) {
        const questions = [];
        const lines = file.content.split('\n');

        // Check for common anti-patterns
        if (file.language === 'JavaScript' || file.language === 'TypeScript') {
            // var usage
            const varLines = lines.filter(l => l.match(/\bvar\b/));
            if (varLines.length > 0) {
                questions.push({
                    file: filePath,
                    category: 'Code Quality',
                    question: `Found ${varLines.length} uses of 'var'. Why not use 'const' or 'let' for better scoping?`,
                    context: varLines[0].trim()
                });
            }

            // console.log in production
            const consoleLogs = lines.filter(l => l.match(/console\.(log|debug|info)/));
            if (consoleLogs.length > 3) {
                questions.push({
                    file: filePath,
                    category: 'Code Quality',
                    question: `Found ${consoleLogs.length} console statements. Are these for debugging or production logging?`,
                    context: null
                });
            }

            // No error handling in async functions
            const asyncFunctions = file.content.match(/async\s+function/g);
            const tryCatch = file.content.match(/try\s*{/g);
            if (asyncFunctions && asyncFunctions.length > 0 && (!tryCatch || tryCatch.length === 0)) {
                questions.push({
                    file: filePath,
                    category: 'Error Handling',
                    question: 'You have async functions but no try-catch blocks. How are you handling errors?',
                    context: null
                });
            }
        }

        // Long functions
        if (file.lines > 300) {
            questions.push({
                file: filePath,
                category: 'Maintainability',
                question: `This file has ${file.lines} lines. Have you considered breaking it into smaller modules?`,
                context: null
            });
        }

        // No comments in complex code
        if (file.summary.complexity === 'high' && file.summary.comments < 5) {
            questions.push({
                file: filePath,
                category: 'Documentation',
                question: 'This is complex code with minimal comments. How will other developers understand your logic?',
                context: null
            });
        }

        // Many functions but no tests
        if (file.summary.functions > 5 && !filePath.includes('test') && !filePath.includes('spec')) {
            questions.push({
                file: filePath,
                category: 'Testing',
                question: `Found ${file.summary.functions} functions. Where are the tests for this file?`,
                context: null
            });
        }

        return questions;
    }

    async generateGlobalQuestions(changedFiles) {
        const questions = [];
        const context = this.memory.getCodebaseContext();

        // Project-wide concerns
        questions.push({
            file: 'PROJECT',
            category: 'Architecture',
            question: `You modified ${changedFiles.length} files. How do these changes fit into the overall architecture?`,
            context: `Changed files: ${changedFiles.join(', ')}`
        });

        questions.push({
            file: 'PROJECT',
            category: 'Testing',
            question: 'Have you written tests for these new changes? What\'s your testing strategy?',
            context: null
        });

        questions.push({
            file: 'PROJECT',
            category: 'Documentation',
            question: 'Did you update the documentation to reflect these changes?',
            context: null
        });

        questions.push({
            file: 'PROJECT',
            category: 'Performance',
            question: 'What\'s the performance impact of these changes? Did you benchmark?',
            context: null
        });

        questions.push({
            file: 'PROJECT',
            category: 'Security',
            question: 'Have you considered the security implications of these changes?',
            context: null
        });

        return questions;
    }
}
