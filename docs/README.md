# 🔄 Reverse Stack Overflow

Instead of searching for answers, this tool searches YOUR code and asks YOU questions about confusing patterns it finds, forcing you to justify your decisions.

## 🚀 Features

- **RAG-Based Memory System**: Loads your entire codebase into memory and remembers everything
- **Real-time File Watching**: Monitors file changes and triggers analysis automatically  
- **AI-Powered Questions**: Uses PollinationsAI (free GPT-4, no API key) to generate intelligent questions
- **Pattern Detection**: Identifies anti-patterns, code smells, and potential issues (works offline)
- **Interactive Interrogation**: Asks you to justify your design decisions
- **Comprehensive Analysis**: Generates 100+ questions per session based on your project
- **Multi-Language Support**: JS, TS, Python, Java, Go, Rust, C++, Ruby, PHP
- **Zero Configuration**: Works out of the box, no setup required

## 📦 Installation

```bash
npm install
```

## 🎯 Usage

### Quick Demo

See it in action with example code:

```bash
npm run demo
```

### Watch Mode (Recommended)

Start the tool in watch mode to monitor your codebase:

```bash
npm run watch
# or
node index.js --watch
```

The tool will:
1. Load your entire codebase into memory
2. Watch for file changes
3. When you modify files, it asks: "Should I start asking questions?"
4. If you say yes, it interrogates you about your changes

### One-Time Analysis

Analyze your codebase once without watching:

```bash
npm start
# or
node index.js
```

### Analyze Specific Directory

```bash
node index.js /path/to/your/project --watch
```

## 💬 Question Categories

The AI asks questions about:

- **Architecture**: How do these changes fit into the overall design?
- **Code Quality**: Why are you using `var` instead of `const`?
- **Performance**: This has O(n²) complexity. Have you considered optimization?
- **Security**: User input isn't sanitized. What could go wrong?
- **Testing**: Where are the tests for these 10 new functions?
- **Documentation**: No comments in 500 lines of complex code?
- **Error Handling**: Async functions with no try-catch blocks?
- **Design Patterns**: Why this approach instead of X pattern?
- **Naming Conventions**: Variable named `data2`. Really?
- **Dependencies**: Why add this 50MB library for one function?
- **Scalability**: How will this perform with 1M users?
- **Maintainability**: 800-line function. Planning to break it down?

## 🧠 How It Works

1. **Codebase Scanning**: Loads all code files (JS, TS, Python, Java, Go, Rust, etc.)
2. **Memory System**: Stores file contents, metadata, and summaries
3. **File Watching**: Monitors changes using chokidar
4. **AI Analysis**: Uses g4f.dev API to generate contextual questions
5. **Pattern Detection**: Identifies common anti-patterns and issues
6. **Interactive Q&A**: Asks questions and records your answers

## 🎮 Interactive Commands

During interrogation:
- Type your answer to respond
- Type `skip` to skip a question
- Type `stop` to end the interrogation early

## 📊 Example Output

```
🔄 Reverse Stack Overflow - Initializing...

🤖 Initializing G4F Client...
✅ Using provider: pollinations, model: gpt-4o

📂 Target directory: /home/user/my-project
🧠 Loading codebase into memory...

📄 Loaded: src/index.js
📄 Loaded: src/utils.js
...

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

💬 Generated 23 questions

======================================================================

[Question 1/23]
📁 File: src/api/users.js
🏷️  Category: Security

❓ Why is the user password being logged in plain text on line 45?

📝 Context: console.log('Password:', password);

Your answer (or "skip" to skip, "stop" to end): _
```

## 🔧 Configuration

### Change AI Provider
Edit `ai-wrapper.js` to use different providers:

```javascript
// Use PollinationsAI (default, free, no API key)
this.client = new PollinationsAI();

// Or use other providers from client.js:
// this.client = new DeepInfra();
// this.client = new HuggingFace({ apiKey: 'your-key' });
// this.client = new Together({ apiKey: 'your-key' });
```

### Adjust Rate Limiting
```javascript
this.requestDelay = 3000; // 3 seconds between requests
```

## 📝 Ignored Files

Automatically ignores:
- `node_modules/`
- `.git/`
- `dist/`, `build/`
- `coverage/`
- `*.log`, `*.lock`

## 🤖 AI Provider

Uses **PollinationsAI** via the g4f.dev client library:
- ✅ Free GPT-4 access (no API key required)
- ✅ No rate limits for reasonable use
- ✅ Works out of the box
- ✅ Automatic fallback to pattern detection

Other providers available: DeepInfra, HuggingFace, Together, Puter

## 📄 License

MIT

## 🎯 Pro Tips

1. Run in watch mode while developing
2. Answer questions honestly - it helps you think critically
3. Use it before code reviews to catch issues early
4. Great for onboarding - explains your decisions to new team members
5. Keep a log of answers for documentation

---

**Remember**: This tool is here to make you a better developer by forcing you to think about your decisions. Embrace the interrogation! 🔍
