export type ChatMessage = {
    role: 'system' | 'user' | 'assistant';
    content: string;
    name?: string;
}

export interface StreamChunk {
    choices: {
        delta: {
            content?: string | null;
        };
    }[];
}

export interface AIService {
    name: string;
    chat(messages: ChatMessage[]): Promise<AsyncIterable<string>>;
}