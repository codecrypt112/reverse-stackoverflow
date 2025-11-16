// Simple, junior-dev-friendly question generator

export class SimpleQuestionGenerator {
    constructor(memory) {
        this.memory = memory;
    }

    generateQuestions(files) {
        const allQuestions = [];

        for (const filePath of files) {
            const file = this.memory.getFile(filePath);
            if (!file) continue;

            const questions = this.analyzeFile(filePath, file);
            allQuestions.push(...questions);
        }

        // Limit to 10-15 questions max for a good chat experience
        return allQuestions.slice(0, 15);
    }

    analyzeFile(filePath, file) {
        const questions = [];
        const lines = file.content.split('\n');
        const code = file.content;

        // JavaScript/TypeScript questions
        if (file.language === 'JavaScript' || file.language === 'TypeScript') {
            // var usage
            const varCount = (code.match(/\bvar\b/g) || []).length;
            if (varCount > 0) {
                questions.push({
                    file: filePath,
                    category: 'Code Quality',
                    question: `I see you're using 'var' ${varCount} time${varCount > 1 ? 's' : ''}. Any reason you didn't use 'let' or 'const'?`,
                    context: null
                });
            }

            // console.log
            const consoleCount = (code.match(/console\.(log|debug|info)/g) || []).length;
            if (consoleCount > 3) {
                questions.push({
                    file: filePath,
                    category: 'Code Quality',
                    question: `There are ${consoleCount} console.log statements here. Are these for debugging or do you need them in production?`,
                    context: null
                });
            }

            // No error handling
            const hasAsync = /async\s+function/.test(code);
            const hasTryCatch = /try\s*{/.test(code);
            if (hasAsync && !hasTryCatch) {
                questions.push({
                    file: filePath,
                    category: 'Error Handling',
                    question: 'You have async functions but no try-catch blocks. What happens if something goes wrong?',
                    context: null
                });
            }

            // Long functions
            const functionMatches = code.match(/function\s+\w+\s*\([^)]*\)\s*{/g) || [];
            if (functionMatches.length > 0 && file.lines > 200) {
                questions.push({
                    file: filePath,
                    category: 'Maintainability',
                    question: `This file is ${file.lines} lines long. Do you think it could be split into smaller files?`,
                    context: null
                });
            }

            // Many parameters
            const manyParamsMatch = code.match(/function\s+\w+\s*\(([^)]{50,})\)/);
            if (manyParamsMatch) {
                questions.push({
                    file: filePath,
                    category: 'Code Quality',
                    question: 'One of your functions has a lot of parameters. Would an object parameter be easier to work with?',
                    context: null
                });
            }

            // Nested ifs
            const nestedIfCount = (code.match(/if\s*\([^)]+\)\s*{\s*if/g) || []).length;
            if (nestedIfCount > 2) {
                questions.push({
                    file: filePath,
                    category: 'Code Quality',
                    question: 'I noticed some nested if statements. Could these be simplified or combined?',
                    context: null
                });
            }

            // No comments
            const commentCount = (code.match(/\/\/|\/\*/g) || []).length;
            if (file.lines > 100 && commentCount < 5) {
                questions.push({
                    file: filePath,
                    category: 'Documentation',
                    question: 'This file has very few comments. How will other developers understand what\'s happening?',
                    context: null
                });
            }

            // TODO comments
            const todoCount = (code.match(/\/\/\s*TODO/gi) || []).length;
            if (todoCount > 0) {
                questions.push({
                    file: filePath,
                    category: 'General',
                    question: `I found ${todoCount} TODO comment${todoCount > 1 ? 's' : ''}. When are you planning to finish these?`,
                    context: null
                });
            }

            // Magic numbers
            const magicNumbers = code.match(/\b\d{3,}\b/g);
            if (magicNumbers && magicNumbers.length > 2) {
                questions.push({
                    file: filePath,
                    category: 'Code Quality',
                    question: 'There are some large numbers in your code. Should these be constants with descriptive names?',
                    context: null
                });
            }

            // Empty catch blocks
            if (/catch\s*\([^)]*\)\s*{\s*}/.test(code)) {
                questions.push({
                    file: filePath,
                    category: 'Error Handling',
                    question: 'I see an empty catch block. Are you sure you want to silently ignore errors?',
                    context: null
                });
            }
        }

        // Python questions
        if (file.language === 'Python') {
            // No docstrings
            const hasDocstrings = /"""|'''/.test(code);
            if (file.lines > 50 && !hasDocstrings) {
                questions.push({
                    file: filePath,
                    category: 'Documentation',
                    question: 'No docstrings found. How will people know what your functions do?',
                    context: null
                });
            }

            // Bare except
            if (/except\s*:/.test(code)) {
                questions.push({
                    file: filePath,
                    category: 'Error Handling',
                    question: 'You have a bare except clause. Shouldn\'t you specify which exceptions to catch?',
                    context: null
                });
            }
        }

        // General questions for all languages
        if (file.lines > 500) {
            questions.push({
                file: filePath,
                category: 'Maintainability',
                question: `This file is ${file.lines} lines! That's pretty big. Have you thought about breaking it up?`,
                context: null
            });
        }

        // No tests
        if (!filePath.includes('test') && !filePath.includes('spec') && file.summary.functions > 3) {
            questions.push({
                file: filePath,
                category: 'Testing',
                question: `I see ${file.summary.functions} functions here. Where are the tests for this file?`,
                context: null
            });
        }

        return questions;
    }

    generateProjectQuestions(fileCount) {
        const questions = [];

        questions.push({
            file: 'PROJECT',
            category: 'General',
            question: `You have ${fileCount} files in this project. How do you keep track of what each file does?`,
            context: null
        });

        questions.push({
            file: 'PROJECT',
            category: 'Testing',
            question: 'What\'s your testing strategy for this project? Do you write tests as you go?',
            context: null
        });

        return questions;
    }
}
