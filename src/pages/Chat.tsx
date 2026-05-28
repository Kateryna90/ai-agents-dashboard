import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, SendHorizonal } from 'lucide-react';
import { AgentAvatar } from '../components/AgentAvatar';
import { TypingDots } from '../components/TypingDots';
import { useAgents } from '../context/AgentsContext';
import { LIBRARY_AGENTS } from '../data/libraryAgents';
import { pickFakeResponse } from '../data/fakeResponses';
import type { Agent, Message } from '../types';

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ChatPage() {
  const { agentId } = useParams<{ agentId: string }>();
  const navigate = useNavigate();
  const { findById } = useAgents();

  const agent: Agent | undefined = useMemo(() => {
    if (!agentId) return undefined;
    return findById(agentId) ?? LIBRARY_AGENTS.find((a) => a.id === agentId);
  }, [agentId, findById]);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const typingTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!agent) return;
    setMessages([
      {
        id: makeId('m'),
        role: 'agent',
        text: `Hi — I'm ${agent.name}. How can I help you today?`,
        timestamp: Date.now(),
      },
    ]);
    return () => {
      if (typingTimer.current) window.clearTimeout(typingTimer.current);
    };
  }, [agent]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping]);

  if (!agent) {
    return (
      <div className="grid min-h-[60vh] place-items-center text-center">
        <div>
          <p className="text-sm text-gray-600">This agent doesn't exist.</p>
          <button
            type="button"
            onClick={() => navigate('/my-agents')}
            className="btn-secondary mt-4"
          >
            Back to My Agents
          </button>
        </div>
      </div>
    );
  }

  function send() {
    const text = input.trim();
    if (!text || !agent || isTyping) return;
    const userMsg: Message = {
      id: makeId('m'),
      role: 'user',
      text,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    const delay = 1000 + Math.random() * 1000;
    typingTimer.current = window.setTimeout(() => {
      const reply: Message = {
        id: makeId('m'),
        role: 'agent',
        text: pickFakeResponse(agent.category),
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, delay);
  }

  function onKey(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-gray-50">
      <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <AgentAvatar avatar={agent.avatar} name={agent.name} size="md" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base font-semibold text-gray-900">
            {agent.name}
          </h1>
          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Online
          </p>
        </div>
        <span className="pill hidden bg-gray-100 text-gray-700 sm:inline-flex">
          {agent.category}
        </span>
      </header>

      <div
        ref={scrollerRef}
        className="flex-1 overflow-y-auto px-4 py-6 sm:px-6"
      >
        <div className="mx-auto flex max-w-2xl flex-col gap-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${
                m.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                  m.role === 'user'
                    ? 'rounded-br-md bg-brand-600 text-white'
                    : 'rounded-bl-md bg-gray-100 text-gray-900'
                }`}
              >
                <p className="whitespace-pre-wrap">{m.text}</p>
                <p
                  className={`mt-1 text-[10px] ${
                    m.role === 'user' ? 'text-brand-100' : 'text-gray-500'
                  }`}
                >
                  {formatTime(m.timestamp)}
                </p>
              </div>
            </div>
          ))}
          {isTyping ? (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md bg-gray-100 px-4 py-3">
                <TypingDots />
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <footer className="border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-2xl items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            placeholder={`Message ${agent.name}…`}
            rows={1}
            className="input max-h-32 min-h-[44px] flex-1 resize-none"
          />
          <button
            type="button"
            onClick={send}
            disabled={!input.trim() || isTyping}
            className="btn-primary h-11 w-11 p-0"
            aria-label="Send message"
          >
            <SendHorizonal className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </div>
  );
}
