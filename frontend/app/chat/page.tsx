"use client";

import { useState, useEffect } from 'react';
import Card from "@/components/Card";
import Button from "@/components/Button";
import Badge from "@/components/Badge";
import { sendMessage, ChatResponse } from "@/lib/api";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [citations, setCitations] = useState<any[]>([]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    setError(null);
    setCitations([]);

    // Add user message to UI
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response: ChatResponse = await sendMessage({
        message: userMessage,
        conversation_id: conversationId || undefined,
      });

      setConversationId(response.conversation_id);
      
      // Add assistant message to UI
      setMessages(prev => [...prev, { role: 'assistant', content: response.answer }]);
      
      // Update citations
      setCitations(response.citations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Chat</h1>
          <p className="text-gray-600">
            RAG-powered conversations with your documents
          </p>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Conversations */}
          <div className="lg:col-span-3">
            <Card className="p-4">
              <h2 className="font-semibold text-gray-900 mb-4">Conversations</h2>
              <div className="space-y-2">
                {conversationId && (
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm font-medium text-gray-900">Current Conversation</p>
                  </div>
                )}
                {!conversationId && (
                  <div className="text-center text-gray-400 text-sm py-4">
                    No conversations yet
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Center - Chat Area */}
          <div className="lg:col-span-6">
            <Card className="h-[600px] flex flex-col">
              {/* Messages Area */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.length === 0 && (
                  <div className="text-center text-gray-400 text-sm py-8">
                    Upload documents first to get grounded answers, then start a conversation.
                  </div>
                )}
                {messages.map((message, index) => (
                  <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-lg p-3 ${
                      message.role === 'user' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-900'
                    }`}>
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      {message.role === 'assistant' && index === messages.length - 1 && citations.length > 0 && (
                        <div className="mt-3">
                          <Badge variant="success">{citations.length} citations</Badge>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg p-3">
                      <p className="text-sm text-gray-500">Thinking...</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-200 p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={loading}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                  />
                  <Button 
                    onClick={handleSendMessage}
                    disabled={loading || !inputValue.trim()}
                  >
                    Send
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Panel - Citations */}
          <div className="lg:col-span-3">
            <Card className="p-4">
              <h2 className="font-semibold text-gray-900 mb-4">
                Citations {citations.length > 0 && `(${citations.length})`}
              </h2>
              <div className="space-y-3">
                {citations.length === 0 ? (
                  <div className="text-center text-gray-400 text-sm py-4">
                    No citations yet
                  </div>
                ) : (
                  citations.map((citation, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-xs font-medium text-gray-700 mb-1">
                        Document: {citation.document_title}
                      </p>
                      <p className="text-xs text-gray-600 line-clamp-3">
                        {citation.content_preview}
                      </p>
                      <Badge variant="default" className="mt-2">
                        Chunk {citation.chunk_index}
                      </Badge>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
