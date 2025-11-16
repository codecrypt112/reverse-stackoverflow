// Chat-based interface for Reverse Stack Overflow
import readline from 'readline';
import { colorize } from './ui/animations.js';
import { getCategoryEmoji } from './ui/prompts.js';

export class ChatInterface {
    constructor(animator) {
        this.animator = animator;
        this.rl = null;
        this.conversationHistory = [];
    }

    async aiMessage(message, delay = 30) {
        process.stdout.write(colorize('\n🤖 AI: ', 'cyan'));
        
        // Type out the message character by character
        for (const char of message) {
            process.stdout.write(char);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
        
        console.log('\n');
        this.conversationHistory.push({ role: 'ai', message });
    }

    async aiThinking() {
        const thinkingMessages = [
            'Hmm, let me check something...',
            'Interesting...',
            'Looking at your code...',
            'One sec...',
            'Analyzing...'
        ];
        
        const msg = thinkingMessages[Math.floor(Math.random() * thinkingMessages.length)];
        process.stdout.write(colorize(`\n🤖 AI: ${msg}`, 'cyan'));
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        process.stdout.write('\r\x1b[K'); // Clear line
    }

    async userInput(prompt = 'You: ') {
        return new Promise((resolve) => {
            if (!this.rl || this.rl.closed) {
                this.rl = readline.createInterface({
                    input: process.stdin,
                    output: process.stdout
                });
            }

            this.rl.question(colorize(`\n💬 ${prompt}`, 'yellow'), (answer) => {
                this.conversationHistory.push({ role: 'user', message: answer });
                resolve(answer.trim());
            });
        });
    }

    async showTypingIndicator(duration = 1500) {
        const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
        let frame = 0;
        
        return new Promise((resolve) => {
            process.stdout.write(colorize('\n🤖 AI: ', 'cyan'));
            
            const interval = setInterval(() => {
                process.stdout.write(`\r🤖 AI: ${frames[frame % frames.length]} typing...`);
                frame++;
            }, 80);

            setTimeout(() => {
                clearInterval(interval);
                process.stdout.write('\r\x1b[K');
                resolve();
            }, duration);
        });
    }

    async askQuestion(question, index, total) {
        const emoji = getCategoryEmoji(question.category);
        
        await this.showTypingIndicator(800);
        
        // AI asks the question in a conversational way
        const intros = [
            `Hey, quick question about ${question.file}...`,
            `So I was looking at ${question.file} and...`,
            `Can we talk about ${question.file} for a sec?`,
            `I'm curious about something in ${question.file}...`,
            `Got a question about ${question.file}...`
        ];
        
        const intro = intros[Math.floor(Math.random() * intros.length)];
        await this.aiMessage(intro, 25);
        
        await new Promise(resolve => setTimeout(resolve, 300));
        
        await this.aiMessage(`${emoji} ${question.question}`, 25);
        
        if (question.context) {
            await new Promise(resolve => setTimeout(resolve, 200));
            await this.aiMessage(`📝 I'm talking about: ${question.context}`, 20);
        }
        
        // Show progress
        console.log(colorize(`\n[Question ${index}/${total}]`, 'gray'));
        
        const answer = await this.userInput('Your answer (or type "skip" / "stop"): ');
        
        return answer;
    }

    async showWelcome() {
        await this.aiMessage('👋 Hey there! I\'m your AI code reviewer.', 40);
        await new Promise(resolve => setTimeout(resolve, 500));
        await this.aiMessage('I\'ve been looking through your code and... well, we need to talk. 😅', 35);
        await new Promise(resolve => setTimeout(resolve, 500));
        await this.aiMessage('Don\'t worry! This is just a friendly chat about your code decisions.', 30);
        await new Promise(resolve => setTimeout(resolve, 500));
        await this.aiMessage('Ready? Let\'s go! 🚀', 30);
    }

    async showGoodbye(stats) {
        await new Promise(resolve => setTimeout(resolve, 500));
        await this.aiMessage('Alright, that\'s all I wanted to ask! 🎉', 30);
        await new Promise(resolve => setTimeout(resolve, 500));
        
        if (stats.answeredCount === stats.totalCount) {
            await this.aiMessage('Wow! You answered everything! You\'re a legend! 🌟', 30);
        } else if (stats.answeredCount > stats.totalCount / 2) {
            await this.aiMessage('Nice job! You answered most of my questions. 👍', 30);
        } else {
            await this.aiMessage('You skipped quite a few, but that\'s okay! Maybe next time? 😊', 30);
        }
        
        await new Promise(resolve => setTimeout(resolve, 500));
        await this.aiMessage(`📊 Stats: ${stats.answeredCount}/${stats.totalCount} answered, ${stats.skippedCount} skipped`, 25);
        await new Promise(resolve => setTimeout(resolve, 500));
        await this.aiMessage('Thanks for chatting! Keep coding! 💻✨', 30);
    }

    async reactToAnswer(answer) {
        const goodReactions = [
            'Nice! That makes sense. 👍',
            'Cool, got it! 😊',
            'Alright, fair enough! ✨',
            'Okay, I can see that! 👌',
            'Makes sense to me! 🎯'
        ];
        
        const skipReactions = [
            'Okay, skipping this one... 🏃',
            'No worries, moving on! 👋',
            'Alright, next question! ⏭️',
            'Fair enough! ⏩',
            'Noted! Let\'s continue... 📝'
        ];
        
        if (answer.toLowerCase() === 'skip') {
            const reaction = skipReactions[Math.floor(Math.random() * skipReactions.length)];
            await this.aiMessage(reaction, 25);
        } else if (answer.trim()) {
            const reaction = goodReactions[Math.floor(Math.random() * goodReactions.length)];
            await this.aiMessage(reaction, 25);
        }
    }

    async showEncouragement() {
        const encouragements = [
            'You\'re doing great! Keep it up! 💪',
            'Halfway there! You got this! 🎯',
            'Nice progress! Let\'s keep going! 🚀',
            'You\'re on fire! 🔥',
            'Great answers so far! ⭐'
        ];
        
        const msg = encouragements[Math.floor(Math.random() * encouragements.length)];
        await this.aiMessage(msg, 25);
        await new Promise(resolve => setTimeout(resolve, 800));
    }

    close() {
        if (this.rl) {
            this.rl.close();
            this.rl = null;
        }
    }
}
