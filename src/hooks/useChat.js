import { useCallback, useState } from 'react';
import { querySOPs } from '../api/sopApi';

let messageIdCounter = 0;
const nextId = () => ++messageIdCounter;

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [domainFilter, setDomainFilter] = useState(null);
  const [lastResponse, setLastResponse] = useState(null);

  const sendMessage = useCallback(async (query) => {
    if (!query.trim() || isLoading) return;

    const userMsg = {
      id: nextId(),
      type: 'user',
      content: query.trim(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setError(null);

    try {
      const { data } = await querySOPs(query.trim(), domainFilter);
      setLastResponse(data);

      const assistantMsg = {
        id: nextId(),
        type: 'assistant',
        content: data.answer,
        citations: data.citations || [],
        confidence_score: data.confidence_score,
        confidence_level: data.confidence_level,
        escalated: data.escalated,
        escalation_reason: data.escalation_reason,
        retrieved_chunks: data.retrieved_chunks || [],
        processing_time_ms: data.processing_time_ms,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const errMsg = err?.response?.data?.detail || err.message || 'An unexpected error occurred';
      setError(errMsg);

      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          type: 'error',
          content: `Error: ${errMsg}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, domainFilter]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
    setLastResponse(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    domainFilter,
    lastResponse,
    sendMessage,
    clearChat,
    setDomainFilter,
  };
}
