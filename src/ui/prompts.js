// Fun and engaging prompts for the interrogation

export const QUESTION_INTROS = [
    "🤔 Alright, let's talk about this...",
    "🕵️ I've been looking at your code and...",
    "🧐 Interesting choice here...",
    "🤨 I have to ask...",
    "🎯 Let's get straight to the point...",
    "💭 I'm curious about something...",
    "🔍 I noticed something peculiar...",
    "⚡ Quick question...",
    "🎪 Time for the main event...",
    "🎭 Let me put on my code reviewer hat..."
];

export const REACTIONS = {
    skip: [
        "😏 Dodging the question, I see...",
        "🤷 Fair enough, moving on...",
        "👀 Noted. We'll come back to this...",
        "📝 Skipped. I'm watching you...",
        "🏃 Running away from this one, eh?"
    ],
    good: [
        "👏 Great answer!",
        "✨ That makes sense!",
        "🎯 Solid reasoning!",
        "💯 I like your thinking!",
        "🌟 Excellent explanation!"
    ],
    stop: [
        "🛑 Stopping the interrogation...",
        "⏸️ Pausing for now...",
        "💤 Taking a break...",
        "🏁 Session ended!",
        "👋 Until next time..."
    ]
};

export const CATEGORY_EMOJIS = {
    'Architecture': '🏗️',
    'Code Quality': '✨',
    'Performance': '⚡',
    'Security': '🔒',
    'Testing': '🧪',
    'Documentation': '📚',
    'Error Handling': '🚨',
    'Design Patterns': '🎨',
    'Naming Conventions': '🏷️',
    'Dependencies': '📦',
    'Scalability': '📈',
    'Maintainability': '🔧',
    'General': '💡'
};

export const SARCASTIC_COMMENTS = [
    "Oh, this is going to be fun...",
    "Let me grab my popcorn for this one...",
    "I've seen things... terrible things...",
    "Buckle up, we're going deep...",
    "This is why we can't have nice things...",
    "I'm not mad, just disappointed...",
    "Let's unpack this masterpiece...",
    "Time to face the music...",
    "Houston, we have a problem...",
    "Well, well, well... what do we have here?"
];

export const ENCOURAGEMENTS = [
    "You're doing great! Keep going!",
    "Your honesty is appreciated!",
    "Learning from mistakes is how we grow!",
    "Every question makes you a better developer!",
    "This is how legends are made!",
    "You're on the path to code mastery!",
    "Keep up the good work!",
    "Your future self will thank you!"
];

export function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

export function getCategoryEmoji(category) {
    return CATEGORY_EMOJIS[category] || CATEGORY_EMOJIS['General'];
}

export function formatQuestion(question, index, total) {
    const intro = getRandomItem(QUESTION_INTROS);
    const emoji = getCategoryEmoji(question.category);
    
    return `
╔═══════════════════════════════════════════════════════════════╗
║  Question ${index}/${total} ${' '.repeat(Math.max(0, 50 - index.toString().length - total.toString().length))}║
╚═══════════════════════════════════════════════════════════════╝

${intro}

📁 File: ${question.file}
${emoji} Category: ${question.category}

❓ ${question.question}
${question.context ? `\n📝 Context: ${question.context}\n` : ''}
`;
}

export function showMotivationalQuote() {
    const quotes = [
        '"Code is like humor. When you have to explain it, it\'s bad." - Cory House',
        '"First, solve the problem. Then, write the code." - John Johnson',
        '"Any fool can write code that a computer can understand. Good programmers write code that humans can understand." - Martin Fowler',
        '"Truth can only be found in one place: the code." - Robert C. Martin',
        '"The best error message is the one that never shows up." - Thomas Fuchs',
        '"Simplicity is the soul of efficiency." - Austin Freeman',
        '"Make it work, make it right, make it fast." - Kent Beck'
    ];
    
    console.log(`\n💭 ${getRandomItem(quotes)}\n`);
}
