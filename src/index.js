#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import readline from 'readline';
import chokidar from 'chokidar';
import { glob } from 'glob';
import { CodebaseMemory } from './core/memory.js';
import { AIQuestionGenerator } from './core/ai-questions.js';
import { AnimationPlayer, ASCII_ART, colorize } from './ui/animations.js';
import { ChatInterface } from './chat-interface.js';
import { AIClient } from './core/ai-wrapper.js';
import { getLanguageFromExtension, shouldIgnoreFile } from './utils/helpers.js';

class ReverseStackOverflow {
    constructor(targetDir = '.') {
        this.targetDir = path.resolve(targetDir);
        this.memory = new CodebaseMemory();
        this.aiClient = new AIClient();
        this.questionGen = new AIQuestionGenerator(this.aiClient, this.memory);
        this.animator = new AnimationPlayer();
        this.chat = new ChatInterface(this.animator);
        this.questionCount = 0;
        this.answeredCount = 0;
        this.skippedCount = 0;
    }

    async init() {
        console.clear();
        console.log(colorize(ASCII_ART.logo, 'cyan'));
        
        await this.animator.spinnerWithText('Starting up', 800);
        
        await this.aiClient.init();
        
        console.log(colorize('\n🧠 Reading your codebase...', 'cyan'));
        console.log();
        
        await this.scanCodebase();
        
        console.log(`\n${colorize('═'.repeat(70), 'green')}`);
        console.log(colorize(`✅ Found ${this.memory.getFileCount()} files (${this.memory.getTotalLines().toLocaleString()} lines of code)`, 'green'));
        console.log(colorize('═'.repeat(70), 'green'));
    }

    async scanCodebase() {
        const patterns = [
            '**/*.js', '**/*.ts', '**/*.jsx', '**/*.tsx',
            '**/*.py', '**/*.java', '**/*.go', '**/*.rs',
            '**/*.cpp', '**/*.c', '**/*.rb', '**/*.php'
        ];
        
        const files = await glob(patterns, {
            cwd: this.targetDir,
            ignore: ['node_modules/**', 'dist/**', 'build/**', '.git/**', 'coverage/**']
        });

        for (let i = 0; i < files.length; i++) {
            await this.loadFile(files[i]);
            this.animator.showProgress(i + 1, files.length, '📄 Loading files');
        }
    }

    async loadFile(relativePath) {
        const fullPath = path.join(this.targetDir, relativePath);
        
        try {
            const content = fs.readFileSync(fullPath, 'utf-8');
            const stats = fs.statSync(fullPath);
            
            this.memory.addFile({
                path: relativePath,
                content,
                size: stats.size,
                modified: stats.mtime,
                language: getLanguageFromExtension(path.extname(relativePath))
            });
        } catch (err) {
            console.error(`\n❌ Error loading ${relativePath}: ${err.message}`);
        }
    }

    startWatching() {
        console.log(ASCII_ART.watching);
        console.log(colorize('👀 File watcher is now active!', 'cyan'));
        console.log(colorize('💡 Make some changes and I\'ll interrogate you about them!\n', 'yellow'));
        
        this.watcher = chokidar.watch(this.targetDir, {
            ignored: /(node_modules|\.git|dist|build|coverage)/,
            persistent: true,
            ignoreInitial: true
        });

        this.watcher
            .on('change', (filePath) => this.handleFileChange(filePath))
            .on('add', (filePath) => this.handleFileAdd(filePath))
            .on('unlink', (filePath) => this.handleFileDelete(filePath));
    }

    async handleFileChange(filePath) {
        const relativePath = path.relative(this.targetDir, filePath);
        
        if (shouldIgnoreFile(relativePath)) return;
        
        console.log(`\n${colorize('📝 File modified:', 'yellow')} ${relativePath}`);
        this.changedFiles.add(relativePath);
        
        await this.loadFile(relativePath);
        
        if (!this.isAnalyzing) {
            await this.promptForAnalysis();
        }
    }

    async handleFileAdd(filePath) {
        const relativePath = path.relative(this.targetDir, filePath);
        
        if (shouldIgnoreFile(relativePath)) return;
        
        console.log(`\n${colorize('➕ New file:', 'green')} ${relativePath}`);
        this.changedFiles.add(relativePath);
        
        await this.loadFile(relativePath);
    }

    handleFileDelete(filePath) {
        const relativePath = path.relative(this.targetDir, filePath);
        console.log(`\n${colorize('🗑️  File deleted:', 'red')} ${relativePath}`);
        this.memory.removeFile(relativePath);
    }

    async promptForAnalysis() {
        if (this.changedFiles.size === 0) return;
        
        console.log(`\n${colorize('═'.repeat(70), 'yellow')}`);
        console.log(colorize(getRandomItem(SARCASTIC_COMMENTS), 'magenta'));
        console.log(colorize('═'.repeat(70), 'yellow'));
        
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        return new Promise((resolve) => {
            rl.question(colorize('\n🤔 Should I start asking questions about these changes? (yes/no): ', 'cyan'), async (answer) => {
                rl.close();
                
                if (answer.toLowerCase() === 'yes' || answer.toLowerCase() === 'y') {
                    await this.startInterrogation();
                } else {
                    console.log(colorize('\n👍 Okay, I\'ll wait for more changes.\n', 'green'));
                }
                
                this.changedFiles.clear();
                resolve();
            });
        });
    }

    async startChat() {
        console.log('\n');
        console.log(colorize('═'.repeat(70), 'cyan'));
        
        await this.chat.showWelcome();
        
        console.log(colorize('═'.repeat(70), 'cyan'));
        
        await this.chat.aiMessage('Let me analyze your code real quick...', 30);
        await this.chat.aiThinking();
        
        const allFiles = this.memory.getAllFiles();
        
        // Generate AI questions
        const questions = await this.questionGen.generateQuestions(allFiles);
        
        if (questions.length === 0) {
            await this.chat.aiMessage('Hmm, your code looks pretty clean! No questions for now. 👍', 30);
            this.chat.close();
            return;
        }
        
        this.questionCount = questions.length;
        
        await this.chat.aiMessage(`Alright, I have ${questions.length} questions for you! Let's chat. 💬`, 30);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        await this.askQuestionsInChat(questions);
    }

    async askQuestionsInChat(questions) {
        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            
            const answer = await this.chat.askQuestion(q, i + 1, questions.length);
            
            if (answer.toLowerCase() === 'stop') {
                await this.chat.aiMessage('Okay, stopping here! 🛑', 25);
                break;
            }
            
            if (answer.toLowerCase() === 'skip') {
                this.skippedCount++;
            } else if (answer.trim()) {
                this.memory.addAnswer(q.file, q.question, answer);
                this.answeredCount++;
            }
            
            await this.chat.reactToAnswer(answer);
            
            // Show encouragement every 5 questions
            if ((i + 1) % 5 === 0 && i + 1 < questions.length) {
                await this.chat.showEncouragement();
            }
            
            // Small pause between questions
            await new Promise(resolve => setTimeout(resolve, 300));
        }

        await this.showChatSummary();
    }

    async showChatSummary() {
        const stats = {
            totalCount: this.questionCount,
            answeredCount: this.answeredCount,
            skippedCount: this.skippedCount
        };
        
        await this.chat.showGoodbye(stats);
        
        console.log('\n' + colorize('═'.repeat(70), 'cyan'));
        console.log(colorize('💾 Your answers have been saved!', 'green'));
        console.log(colorize('═'.repeat(70), 'cyan') + '\n');
        
        this.chat.close();
    }

    async run() {
        await this.init();
        await this.startChat();
    }
}

// Handle Ctrl+C gracefully
process.on('SIGINT', () => {
    console.log(colorize('\n\n👋 Thanks for using Reverse Stack Overflow!', 'cyan'));
    console.log(colorize('💡 Remember: Good code is code that explains itself!\n', 'yellow'));
    process.exit(0);
});

const targetDir = process.argv[2] || '.';
const app = new ReverseStackOverflow(targetDir);
app.run().catch(err => {
    console.error(colorize(`\n❌ Fatal error: ${err.message}`, 'red'));
    process.exit(1);
});
