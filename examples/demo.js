#!/usr/bin/env node

// Quick demo showing the tool in action
import { CodebaseMemory } from '../src/core/memory.js';
import { QuestionGenerator } from '../src/core/questions.js';
import { AIClient } from '../src/core/ai-wrapper.js';
import { AnimationPlayer, ASCII_ART, colorize } from '../src/ui/animations.js';
import { getCategoryEmoji } from '../src/ui/prompts.js';

console.clear();
console.log(colorize(ASCII_ART.logo, 'cyan'));

const animator = new AnimationPlayer();

console.log(colorize('🔄 Reverse Stack Overflow - Quick Demo', 'yellow'));
console.log(colorize('This demo shows pattern-based code analysis (no API calls)\n', 'cyan'));
console.log(colorize('═'.repeat(70), 'green') + '\n');

await animator.spinnerWithText('Loading demo code', 1000);

const memory = new CodebaseMemory();
const client = new AIClient();
const questionGen = new QuestionGenerator(client, memory);

// Add some example code with issues
const badCode = `var globalCounter = 0;

function processUserData(data) {
    console.log('Processing:', data);
    console.log('Debug 1');
    console.log('Debug 2');
    console.log('Debug 3');
    
    var result = [];
    for (var i = 0; i < data.length; i++) {
        if (data[i]) {
            if (data[i].value) {
                if (data[i].value > 0) {
                    result.push(data[i].value * 2);
                }
            }
        }
    }
    
    return result;
}

async function fetchData(url) {
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

function calculateTotal(a, b, c, d, e, f, g, h, i, j) {
    return a + b + c + d + e + f + g + h + i + j;
}`;

memory.addFile({
    path: 'example.js',
    content: badCode,
    size: badCode.length,
    modified: new Date(),
    language: 'JavaScript'
});

console.log(colorize('📊 Codebase loaded:', 'green'));
console.log(`   ${colorize('•', 'cyan')} Files: ${memory.getFileCount()}`);
console.log(`   ${colorize('•', 'cyan')} Lines: ${memory.getTotalLines()}`);
console.log(`   ${colorize('•', 'cyan')} Size: ${memory.getMemorySize()}\n`);

console.log(colorize('🔍 Analyzing code patterns...', 'yellow'));
console.log(ASCII_ART.detective);

await animator.showLoadingAnimation(1500);

// Generate pattern-based questions only (no API calls)
const questions = questionGen.generatePatternQuestions('example.js', memory.getFile('example.js'));

console.log(`\n${colorize('💬 Found', 'green')} ${colorize(questions.length.toString(), 'yellow')} ${colorize('issues!', 'green')}\n`);
console.log(colorize('═'.repeat(70), 'cyan') + '\n');

questions.forEach((q, i) => {
    const emoji = getCategoryEmoji(q.category);
    console.log(colorize(`[Issue ${i + 1}/${questions.length}]`, 'yellow'));
    console.log(`📁 File: ${colorize(q.file, 'cyan')}`);
    console.log(`${emoji} Category: ${colorize(q.category, 'magenta')}`);
    console.log(`\n❓ ${q.question}\n`);
    if (q.context) {
        console.log(`📝 Context: ${colorize(q.context, 'yellow')}\n`);
    }
    console.log(colorize('─'.repeat(70), 'gray') + '\n');
});

console.log(colorize(ASCII_ART.success, 'green'));

console.log(colorize('💡 To analyze your own codebase:', 'cyan'));
console.log(colorize('   npm start              - One-time analysis', 'white'));
console.log(colorize('   npm run watch          - Watch mode (monitors file changes)', 'white'));
console.log(colorize('   node src/index.js --watch  - Same as above\n', 'white'));
