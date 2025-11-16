// ASCII Art and Animations for Reverse Stack Overflow

export const ASCII_ART = {
    logo: `
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   ██████╗ ███████╗██╗   ██╗███████╗██████╗ ███████╗███████╗  ║
║   ██╔══██╗██╔════╝██║   ██║██╔════╝██╔══██╗██╔════╝██╔════╝  ║
║   ██████╔╝█████╗  ██║   ██║█████╗  ██████╔╝███████╗█████╗    ║
║   ██╔══██╗██╔══╝  ╚██╗ ██╔╝██╔══╝  ██╔══██╗╚════██║██╔══╝    ║
║   ██║  ██║███████╗ ╚████╔╝ ███████╗██║  ██║███████║███████╗  ║
║   ╚═╝  ╚═╝╚══════╝  ╚═══╝  ╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝  ║
║                                                               ║
║        ███████╗████████╗ █████╗  ██████╗██╗  ██╗             ║
║        ██╔════╝╚══██╔══╝██╔══██╗██╔════╝██║ ██╔╝             ║
║        ███████╗   ██║   ███████║██║     █████╔╝              ║
║        ╚════██║   ██║   ██╔══██║██║     ██╔═██╗              ║
║        ███████║   ██║   ██║  ██║╚██████╗██║  ██╗             ║
║        ╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝             ║
║                                                               ║
║     ╔═══════════════════════════════════════════════════╗    ║
║     ║  OVERFLOW - Where the AI Questions YOUR Code!    ║    ║
║     ╚═══════════════════════════════════════════════════╝    ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
`,

    thinking: [
        `
    🤔
   /|\\     Hmm...
   / \\     Let me think about this...
`,
        `
    🤔
   /|\\     Analyzing your code...
   / \\     This is interesting...
`,
        `
    🤔
   /|\\     Wait a minute...
   / \\     Something doesn't add up...
`,
        `
    🤔
   /|\\     Are you sure about this?
   / \\     Let me ask you something...
`
    ],

    interrogation: `
    ╔════════════════════════════════════════════╗
    ║                                            ║
    ║     🕵️  INTERROGATION MODE ACTIVATED  🕵️     ║
    ║                                            ║
    ║   Time to justify your code decisions!    ║
    ║                                            ║
    ╚════════════════════════════════════════════╝
`,

    watching: `
    👀 👀 👀
    |  |  |
    Watching your every move...
    (Don't worry, I'm here to help!)
`,

    success: `
    ✨ ✨ ✨
     \\  |  /
      \\ | /
    ═══════════
    ANALYSIS
    COMPLETE!
    ═══════════
      / | \\
     /  |  \\
    ✨ ✨ ✨
`,

    loading: [
        '[    ] Loading',
        '[=   ] Loading',
        '[==  ] Loading',
        '[=== ] Loading',
        '[====] Loading',
        '[ ===] Loading',
        '[  ==] Loading',
        '[   =] Loading'
    ],

    detective: `
    🔍
   /|\\    *adjusts monocle*
   / \\    I have some questions for you...
`,

    judge: `
       ⚖️
      /|\\
      / \\
    "The code is guilty until proven innocent!"
`,

    robot: [
        `
    🤖 BEEP BOOP
   /|\\  Analyzing...
   / \\  
`,
        `
    🤖 BEEP BOOP
   /|\\  Processing...
   / \\  
`,
        `
    🤖 BEEP BOOP
   /|\\  Computing...
   / \\  
`
    ]
};

export class AnimationPlayer {
    constructor() {
        this.currentFrame = 0;
        this.isPlaying = false;
        this.interval = null;
    }

    async showLoadingAnimation(duration = 2000) {
        return new Promise((resolve) => {
            let frame = 0;
            const frames = ASCII_ART.loading;
            
            this.interval = setInterval(() => {
                process.stdout.write(`\r${frames[frame % frames.length]}`);
                frame++;
            }, 100);

            setTimeout(() => {
                clearInterval(this.interval);
                process.stdout.write('\r\x1b[K'); // Clear line
                resolve();
            }, duration);
        });
    }

    async showThinkingAnimation(duration = 1500) {
        return new Promise((resolve) => {
            let frame = 0;
            const frames = ASCII_ART.thinking;
            
            console.log(frames[frame % frames.length]);
            
            this.interval = setInterval(() => {
                frame++;
                if (frame < frames.length) {
                    console.clear();
                    console.log(frames[frame]);
                }
            }, 500);

            setTimeout(() => {
                clearInterval(this.interval);
                resolve();
            }, duration);
        });
    }

    async typeWriter(text, speed = 30) {
        for (const char of text) {
            process.stdout.write(char);
            await new Promise(resolve => setTimeout(resolve, speed));
        }
        console.log();
    }

    showProgress(current, total, label = 'Progress') {
        const barLength = 40;
        const filled = Math.floor((current / total) * barLength);
        const empty = barLength - filled;
        const bar = '█'.repeat(filled) + '░'.repeat(empty);
        const percentage = Math.floor((current / total) * 100);
        
        process.stdout.write(`\r${label}: [${bar}] ${percentage}% (${current}/${total})`);
        
        if (current === total) {
            console.log(); // New line when complete
        }
    }

    async spinnerWithText(text, duration = 1000) {
        const spinners = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
        let frame = 0;
        
        return new Promise((resolve) => {
            this.interval = setInterval(() => {
                process.stdout.write(`\r${spinners[frame % spinners.length]} ${text}`);
                frame++;
            }, 80);

            setTimeout(() => {
                clearInterval(this.interval);
                process.stdout.write('\r\x1b[K');
                resolve();
            }, duration);
        });
    }

    showBanner(text, style = 'double') {
        const width = text.length + 4;
        const top = style === 'double' ? '╔' + '═'.repeat(width) + '╗' : '┌' + '─'.repeat(width) + '┐';
        const bottom = style === 'double' ? '╚' + '═'.repeat(width) + '╝' : '└' + '─'.repeat(width) + '┘';
        const side = style === 'double' ? '║' : '│';
        
        console.log(top);
        console.log(`${side}  ${text}  ${side}`);
        console.log(bottom);
    }

    celebrate() {
        const celebration = `
    🎉 🎊 🎉 🎊 🎉
    
    ✨ AMAZING WORK! ✨
    
    You've completed the interrogation!
    Your code is now documented!
    
    🎊 🎉 🎊 🎉 🎊
`;
        console.log(celebration);
    }

    showWarning(message) {
        console.log(`
    ⚠️  ═══════════════════════════════════════ ⚠️
        ${message}
    ⚠️  ═══════════════════════════════════════ ⚠️
`);
    }

    showError(message) {
        console.log(`
    ❌ ═══════════════════════════════════════ ❌
        ERROR: ${message}
    ❌ ═══════════════════════════════════════ ❌
`);
    }

    async countdownTimer(seconds, message = 'Starting in') {
        for (let i = seconds; i > 0; i--) {
            process.stdout.write(`\r${message} ${i}...`);
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
        process.stdout.write('\r\x1b[K');
    }

    showCodeSnippet(code, lineNumber = null) {
        const lines = code.split('\n');
        console.log('\n╭─ Code Snippet ─────────────────────────────────────╮');
        lines.forEach((line, idx) => {
            const num = (idx + 1).toString().padStart(3, ' ');
            const highlight = lineNumber === idx + 1 ? '→' : ' ';
            console.log(`│ ${highlight} ${num} │ ${line}`);
        });
        console.log('╰────────────────────────────────────────────────────╯\n');
    }

    async matrixRain(duration = 2000) {
        const chars = '01アイウエオカキクケコサシスセソタチツテト';
        const width = process.stdout.columns || 80;
        const height = 10;
        
        return new Promise((resolve) => {
            let frame = 0;
            const maxFrames = duration / 50;
            
            this.interval = setInterval(() => {
                console.clear();
                for (let i = 0; i < height; i++) {
                    let line = '';
                    for (let j = 0; j < width; j++) {
                        if (Math.random() > 0.95) {
                            line += chars[Math.floor(Math.random() * chars.length)];
                        } else {
                            line += ' ';
                        }
                    }
                    console.log(line);
                }
                
                frame++;
                if (frame >= maxFrames) {
                    clearInterval(this.interval);
                    console.clear();
                    resolve();
                }
            }, 50);
        });
    }
}

export function colorize(text, color) {
    const colors = {
        red: '\x1b[31m',
        green: '\x1b[32m',
        yellow: '\x1b[33m',
        blue: '\x1b[34m',
        magenta: '\x1b[35m',
        cyan: '\x1b[36m',
        white: '\x1b[37m',
        reset: '\x1b[0m'
    };
    
    return `${colors[color] || colors.white}${text}${colors.reset}`;
}

export function rainbow(text) {
    const colors = ['red', 'yellow', 'green', 'cyan', 'blue', 'magenta'];
    return text.split('').map((char, i) => colorize(char, colors[i % colors.length])).join('');
}
