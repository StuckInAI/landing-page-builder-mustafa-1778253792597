import { useState, useCallback } from 'react';
import type { ChatMessage } from '@/types';

const AI_API_URL = 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3';

function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

async function queryHuggingFace(userMessage: string): Promise<string> {
  try {
    const prompt = `<s>[INST] You are RedAI, a helpful AI assistant. Answer concisely and helpfully. User: ${userMessage} [/INST]`;

    const response = await fetch(AI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens: 256,
          temperature: 0.7,
          top_p: 0.9,
          do_sample: true,
          return_full_text: false,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    if (Array.isArray(data) && data.length > 0 && data[0].generated_text) {
      return data[0].generated_text.trim();
    }

    if (data.error) {
      if (data.error.includes('loading') || data.error.includes('currently loading')) {
        return 'The AI model is warming up — please try again in a moment. (Free tier models sometimes need a few seconds to load.)';
      }
      throw new Error(data.error);
    }

    return "I'm sorry, I couldn't generate a response. Please try again.";
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    if (message.includes('Failed to fetch') || message.includes('NetworkError')) {
      return "I'm having trouble connecting to the AI service. Please check your internet connection and try again.";
    }
    return `Error: ${message}. Please try again.`;
  }
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: generateId(),
      role: 'assistant',
      content: "Hi! I'm RedAI, your intelligent assistant powered by Mistral. Ask me anything — I'm here to help!",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    const aiResponse = await queryHuggingFace(content.trim());

    const assistantMsg: ChatMessage = {
      id: generateId(),
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMsg]);
    setIsLoading(false);
  }, [isLoading]);

  const clearMessages = useCallback(() => {
    setMessages([
      {
        id: generateId(),
        role: 'assistant',
        content: "Hi! I'm RedAI, your intelligent assistant powered by Mistral. Ask me anything — I'm here to help!",
        timestamp: new Date(),
      },
    ]);
  }, []);

  return { messages, isLoading, sendMessage, clearMessages };
}
