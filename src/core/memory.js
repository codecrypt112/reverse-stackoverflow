export class CodebaseMemory {
    constructor() {
        this.files = new Map();
        this.answers = new Map();
        this.metadata = {
            totalLines: 0,
            languages: new Map()
        };
    }

    addFile(fileData) {
        const { path, content, size, modified, language } = fileData;
        
        const lines = content.split('\n').length;
        
        this.files.set(path, {
            content,
            size,
            modified,
            language,
            lines,
            summary: this.generateQuickSummary(content, language)
        });

        this.metadata.totalLines += lines;
        this.metadata.languages.set(
            language,
            (this.metadata.languages.get(language) || 0) + 1
        );
    }

    removeFile(path) {
        const file = this.files.get(path);
        if (file) {
            this.metadata.totalLines -= file.lines;
            this.files.delete(path);
        }
    }

    getFile(path) {
        return this.files.get(path);
    }

    getAllFiles() {
        return Array.from(this.files.keys());
    }

    getFileCount() {
        return this.files.size;
    }

    getTotalLines() {
        return this.metadata.totalLines;
    }

    getMemorySize() {
        let bytes = 0;
        for (const file of this.files.values()) {
            bytes += file.size;
        }
        return this.formatBytes(bytes);
    }

    formatBytes(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    }

    generateQuickSummary(content, language) {
        const lines = content.split('\n');
        const summary = {
            functions: 0,
            classes: 0,
            imports: 0,
            comments: 0,
            complexity: 'low'
        };

        for (const line of lines) {
            const trimmed = line.trim();
            
            if (language === 'JavaScript' || language === 'TypeScript') {
                if (trimmed.match(/^(function|const.*=.*=>|async function)/)) summary.functions++;
                if (trimmed.match(/^class /)) summary.classes++;
                if (trimmed.match(/^import /)) summary.imports++;
                if (trimmed.startsWith('//') || trimmed.startsWith('/*')) summary.comments++;
            } else if (language === 'Python') {
                if (trimmed.match(/^def /)) summary.functions++;
                if (trimmed.match(/^class /)) summary.classes++;
                if (trimmed.match(/^import |^from /)) summary.imports++;
                if (trimmed.startsWith('#')) summary.comments++;
            }
        }

        if (lines.length > 500) summary.complexity = 'high';
        else if (lines.length > 200) summary.complexity = 'medium';

        return summary;
    }

    addAnswer(file, question, answer) {
        if (!this.answers.has(file)) {
            this.answers.set(file, []);
        }
        
        this.answers.get(file).push({
            question,
            answer,
            timestamp: new Date()
        });
    }

    getAnswers(file) {
        return this.answers.get(file) || [];
    }

    getCodebaseContext() {
        const languages = Array.from(this.metadata.languages.entries())
            .map(([lang, count]) => `${lang} (${count} files)`)
            .join(', ');

        return {
            fileCount: this.files.size,
            totalLines: this.metadata.totalLines,
            languages,
            files: Array.from(this.files.entries()).map(([path, data]) => ({
                path,
                language: data.language,
                lines: data.lines,
                summary: data.summary
            }))
        };
    }
}
