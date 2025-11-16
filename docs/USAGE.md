# Reverse Stack Overflow - Usage Guide

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run demo (no API calls, shows pattern detection)
npm run demo

# Analyze your codebase once
npm start

# Watch mode - monitors file changes in real-time
npm run watch
```

## 📖 How It Works

### 1. Initial Scan
When you start the tool, it:
- Scans your entire codebase (JS, TS, Python, Java, Go, Rust, C++, Ruby, PHP)
- Loads all files into memory with metadata
- Creates summaries of each file (functions, classes, complexity)
- Shows total files, lines of code, and memory usage

### 2. Analysis Modes

#### One-Time Analysis
```bash
npm start
# or
node index.js
```
- Analyzes all files in current directory
- Generates questions about your code
- Interactive Q&A session

#### Watch Mode (Recommended)
```bash
npm run watch
# or
node index.js --watch
```
- Monitors file changes in real-time
- When you modify files, asks: "Should I start asking questions?"
- Type `yes` to start interrogation
- Type `no` to keep watching

### 3. Question Generation

The tool generates questions using two methods:

#### AI-Powered Questions (First 3 files)
- Uses PollinationsAI (free GPT-4 access)
- Analyzes code context and generates intelligent questions
- Asks about design decisions, bugs, security, performance
- Rate-limited to avoid API throttling

#### Pattern-Based Questions (All files)
- Detects common anti-patterns without API calls
- Checks for: `var` usage, console.logs, missing error handling
- Identifies long functions, missing tests, poor naming
- Always works, no API required

### 4. Interactive Interrogation

During the Q&A session:
- Answer questions to document your decisions
- Type `skip` to skip a question
- Type `stop` to end the session early
- Your answers are recorded in memory

## 🎯 Example Session

```
🔄 Reverse Stack Overflow - Initializing...

🤖 Initializing AI Client...
✅ Using PollinationsAI (free, no API key required)

📂 Target directory: /home/user/my-project
🧠 Loading codebase into memory...

✅ Loaded 47 files into memory
📊 Total lines of code: 12,453
💾 Memory size: 456.78 KB

👀 Starting file watcher...
✅ File watcher active

📝 File modified: src/api/users.js

🤔 Should I start asking questions about these changes? (yes/no): yes

======================================================================
🔍 INTERROGATION MODE ACTIVATED
======================================================================

📊 Analyzing changes...

🔍 Analyzing src/api/users.js...
  ✅ Generated 5 AI questions

💬 Generated 23 questions

======================================================================

[Question 1/23]
📁 File: src/api/users.js
🏷️  Category: Security

❓ Why is the user password being logged in plain text on line 45?

📝 Context: console.log('Password:', password);

Your answer (or "skip" to skip, "stop" to end): This is debug code, will remove before production

✅ Answer recorded

[Question 2/23]
📁 File: src/api/users.js
🏷️  Category: Error Handling

❓ You have async functions but no try-catch blocks. How are you handling errors?

Your answer (or "skip" to skip, "stop" to end): Using Express error middleware

✅ Answer recorded

...

======================================================================
✅ INTERROGATION COMPLETE
======================================================================
```

## 💡 Tips

1. **Run in watch mode while developing** - Catches issues as you code
2. **Answer honestly** - Helps you think critically about your decisions
3. **Use before code reviews** - Catch issues early
4. **Great for onboarding** - Documents your reasoning for new team members
5. **Keep a log** - Your answers serve as inline documentation

## 🔧 Configuration

### Change AI Provider
Edit `ai-wrapper.js`:
```javascript
// Use different provider
this.client = new DeepInfra(); // or Together, HuggingFace, etc.
```

### Adjust Rate Limiting
Edit `ai-wrapper.js`:
```javascript
this.requestDelay = 3000; // 3 seconds between requests
```

### Ignore Additional Files
Edit `index.js` in `shouldIgnoreFile()`:
```javascript
const ignorePatterns = [
    /node_modules/, /\.git/, /dist/,
    /your-custom-pattern/  // Add your patterns
];
```

## 🎮 Commands During Interrogation

- **Answer normally** - Type your response and press Enter
- **`skip`** - Skip the current question
- **`stop`** - End the interrogation session
- **Ctrl+C** - Exit the program

## 📊 Question Categories

- **Architecture** - Design decisions and structure
- **Code Quality** - Naming, readability, maintainability
- **Performance** - Optimization opportunities
- **Security** - Vulnerabilities and risks
- **Testing** - Test coverage and strategy
- **Documentation** - Comments and docs
- **Error Handling** - Exception handling
- **Design Patterns** - Pattern usage
- **Naming Conventions** - Variable/function names
- **Dependencies** - Library choices
- **Scalability** - Growth considerations
- **Maintainability** - Long-term maintenance

## 🐛 Troubleshooting

### "Rate limit hit"
- The AI provider has rate limits
- Tool automatically waits and retries
- Falls back to pattern-based questions

### "No files found"
- Check you're in the right directory
- Verify file extensions are supported
- Check ignore patterns

### "AI analysis failed"
- Falls back to pattern detection automatically
- Pattern detection always works
- No action needed

## 🤝 Contributing

Found a new anti-pattern to detect? Add it to `questions.js` in `generatePatternQuestions()`.

## 📄 License

MIT
