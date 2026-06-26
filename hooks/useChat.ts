import { useEffect, useRef, useState } from 'react';
import { loadData, saveData } from '@/services/storage';
import { ChatMessage } from '@/types/Chat';

const CHAT_STORAGE_KEY = 'LazyTask_Chat';

const DEFAULT_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text: 'Hi! I am StudyBuddy. Ask me anything about school, homework, or how to study better.',
    timestamp: new Date().toISOString(),
  },
];

function getMockAssistantResponse(prompt: string) {
  const normalized = prompt.trim().toLowerCase();

  if (!normalized) {
    return 'Can you share a study question or topic? I am here to help.';
  }

  if (normalized.includes('algebra')) {
    return 'Algebra is a branch of mathematics that uses symbols and letters to represent numbers and relationships between them.';
  }

  if (normalized.includes('essay') || normalized.includes('writing')) {
    return 'Start with a clear thesis, use short paragraphs, and support each point with examples or facts.';
  }

  if (normalized.includes('study')) {
    return 'Try studying in short focused sessions, take notes, and review your work before sleep.';
  }

  return 'That sounds like a great question. Focus on the main idea, break it down into smaller steps, and keep practicing.';
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [ready, setReady] = useState(false);
  const responseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    async function load() {
      const stored = await loadData<ChatMessage[]>(CHAT_STORAGE_KEY);
      setMessages(stored ?? DEFAULT_MESSAGES);
      setReady(true);
    }
    load();
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }
    saveData<ChatMessage[]>(CHAT_STORAGE_KEY, messages);
  }, [ready, messages]);

  useEffect(() => {
    return () => {
      if (responseTimer.current) {
        clearTimeout(responseTimer.current);
      }
    };
  }, []);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    setMessages((current) => [...current, userMessage]);

    responseTimer.current = setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: `${Date.now()}-assistant`,
        role: 'assistant',
        text: getMockAssistantResponse(trimmed),
        timestamp: new Date().toISOString(),
      };
      setMessages((current) => [...current, assistantMessage]);
    }, 500);
  };

  const clearChat = () => {
    setMessages(DEFAULT_MESSAGES);
  };

  return {
    messages,
    sendMessage,
    clearChat,
  };
}
