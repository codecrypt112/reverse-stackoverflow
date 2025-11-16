// AI Wrapper using the working PollinationsAI client
import { PollinationsAI } from './client.js';

export class AIClient {
    constructor() {
        // Disable debug logging by providing empty function
        this.client = new PollinationsAI({
            logCallback: () => {} // Empty function to disable logging
        });
        this.requestDelay = 2000;
        this.lastRequestTime = 0;
    }

    async init() {
        console.log('🤖 Initializing AI Client...');
        console.log('✅ Using PollinationsAI (free, no API key required)');
    }

    async waitForRateLimit() {
        const now = Date.now();
        const timeSinceLastRequest = now - this.lastRequestTime;
        
        if (timeSinceLastRequest < this.requestDelay) {
            const waitTime = this.requestDelay - timeSinceLastRequest;
            await new Promise(resolve => setTimeout(resolve, waitTime));
        }
        
        this.lastRequestTime = Date.now();
    }

    async generateResponse(prompt, systemPrompt = null) {
        await this.waitForRateLimit();

        const messages = [];
        
        if (systemPrompt) {
            messages.push({ role: 'system', content: systemPrompt });
        }
        
        messages.push({ role: 'user', content: prompt });

        try {
            const result = await this.client.chat.completions.create({
                messages,
                stream: false
            });

            if (result.choices && result.choices[0] && result.choices[0].message) {
                return result.choices[0].message.content;
            }
            
            return null;
        } catch (error) {
            if (error.message.includes('429')) {
                console.error('⏳ Rate limit hit, waiting longer...');
                await new Promise(resolve => setTimeout(resolve, 5000));
            }
            return null;
        }
    }

    async streamResponse(prompt, systemPrompt = null, onChunk) {
        await this.waitForRateLimit();

        const messages = [];
        
        if (systemPrompt) {
            messages.push({ role: 'system', content: systemPrompt });
        }
        
        messages.push({ role: 'user', content: prompt });

        try {
            const stream = await this.client.chat.completions.create({
                messages,
                stream: true
            });

            let fullResponse = '';
            
            for await (const chunk of stream) {
                const content = chunk.choices[0]?.delta?.content || '';
                if (content) {
                    fullResponse += content;
                    if (onChunk) onChunk(content);
                }
            }
            
            return fullResponse;
        } catch (error) {
            console.error('❌ Stream Error:', error.message);
            return '';
        }
    }
}
