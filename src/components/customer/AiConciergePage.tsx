import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Bot, Send, Sparkles, Car, CreditCard, HelpCircle, ArrowRight, Check, User } from 'lucide-react';
import { ChatMessage } from '../../types';
import { LiveAnimatedRoad } from '../common/LiveAnimatedRoad';

export const AiConciergePage: React.FC = () => {
  const { vehicles, setSelectedVehicle, setTestDriveVehicle, setIsTestDriveModalOpen } = useApp();
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-msg',
      sender: 'assistant',
      text: "Hello! I'm your AI Concierge. I can help you find vehicles, compare options, answer questions about financing, and guide you through the buying process. What can I help you with today?",
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'What SUVs do you recommend for families?',
    'How does financing work?',
    "I'm looking for an electric vehicle under $50k",
    'Can I trade in my current car?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Call AI endpoint or generate intelligent automotive response
      const response = await fetch('/api/ai/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          conversationHistory: messages.map((m) => ({ role: m.sender, content: m.text }))
        })
      });

      if (response.ok) {
        const data = await response.json();
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-ai-${Date.now()}`,
            sender: 'assistant',
            text: data.reply || data.response || 'I would be happy to help you with that vehicle request!',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            recommendedVehicleIds: data.recommendedVehicleIds
          }
        ]);
      } else {
        // Fallback simulated intelligent response based on keywords
        fallbackResponse(text);
      }
    } catch (e) {
      fallbackResponse(text);
    } finally {
      setIsLoading(false);
    }
  };

  const fallbackResponse = (prompt: string) => {
    const lower = prompt.toLowerCase();
    let reply = '';
    let recs: string[] = [];

    if (lower.includes('suv') || lower.includes('family')) {
      reply = "For families, I highly recommend our 2023 BMW X5 ($58,900) with premium safety suites and ample cargo space, or the 2023 Audi Q7 ($61,200) featuring 3-row seating and quattro all-wheel drive!";
      recs = vehicles.filter(v => v.bodyType === 'SUV').map(v => v.id);
    } else if (lower.includes('electric') || lower.includes('ev') || lower.includes('50k')) {
      reply = "Our top electric choice under $50k is the 2024 Tesla Model 3 ($42,990). It delivers exceptional range, fast charging, and full autopilot safety suite.";
      recs = vehicles.filter(v => v.fuelType === 'Electric').map(v => v.id);
    } else if (lower.includes('financ')) {
      reply = "Financing at Family Motors is simple! We partner with premier lenders including Chase Auto and Wells Fargo with APR rates starting from 3.5%. You can apply online with zero impact on your credit score.";
    } else if (lower.includes('trade')) {
      reply = "Yes! We offer top-dollar instant trade-in valuations. You can apply the equity directly toward your down payment for lower monthly payments.";
    } else {
      reply = `Thank you for asking! We have ${vehicles.length} certified vehicles ready in our Los Angeles showroom. Whether you prefer hybrid fuel economy, electric innovation, or German luxury, I can guide you every step of the way.`;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `msg-ai-${Date.now()}`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        recommendedVehicleIds: recs
      }
    ]);
  };

  return (
    <div className="relative isolate w-full bg-[#080808] road-perspective-bg py-12 px-4 sm:px-6 lg:px-8 min-h-[85vh] flex flex-col justify-between overflow-hidden">
      {/* 3D Animated Road Background Flow */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="w-full max-w-6xl h-full min-h-[800px]">
          <LiveAnimatedRoad variant="hero" speed="cruising" className="w-full h-full" opacity={0.75} />
        </div>
        {/* Top ambient horizon glow */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#080808] via-[#080808]/40 to-transparent pointer-events-none" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full flex-1 flex flex-col">
        
        {/* Header (Matching PDF Page 1) */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
          <div className="w-9 h-9 rounded-xl bg-[#E53E3E] text-white flex items-center justify-center shadow-md shadow-red-900/30">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">AI Concierge</h1>
            <div className="flex items-center gap-2 text-[11px] text-neutral-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Online: Your intelligent car buying companion</span>
            </div>
          </div>
        </div>

        {/* Chat History Box */}
        <div className="flex-1 glass-panel rounded-2xl p-6 border border-white/10 overflow-y-auto max-h-[500px] space-y-4 mb-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'assistant' && (
                <div className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#E53E3E] text-white font-medium shadow-md'
                    : 'bg-[#141414] border border-white/10 text-neutral-200 shadow-sm'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>

                {/* Recommended vehicles preview */}
                {msg.recommendedVehicleIds && msg.recommendedVehicleIds.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {msg.recommendedVehicleIds.map((vId) => {
                      const veh = vehicles.find((v) => v.id === vId);
                      if (!veh) return null;
                      return (
                        <div
                          key={vId}
                          onClick={() => setSelectedVehicle(veh)}
                          className="bg-black/40 hover:bg-black/60 p-2 rounded-xl border border-white/10 flex items-center gap-2.5 cursor-pointer transition-all"
                        >
                          <img
                            src={veh.images[0]}
                            alt={veh.model}
                            className="w-10 h-10 object-cover rounded-lg shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-[11px] font-bold text-white truncate">
                              {veh.year} {veh.make} {veh.model}
                            </div>
                            <div className="text-[10px] text-red-400 font-bold">
                              ${(veh.price ?? 0).toLocaleString()}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div
                  className={`text-[9px] mt-1.5 ${
                    msg.sender === 'user' ? 'text-white/70 text-right' : 'text-neutral-500'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-7 h-7 rounded-lg bg-neutral-800 text-white flex items-center justify-center shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-[#141414] border border-white/10 rounded-2xl px-4 py-3 text-xs text-neutral-400 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-400 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-red-400 animate-bounce delay-150"></div>
                <div className="w-2 h-2 rounded-full bg-red-400 animate-bounce delay-300"></div>
                <span className="text-[11px] ml-1">Analyzing inventory & financing models...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions (Matching PDF Page 1) */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-neutral-400 mb-2">
            <Sparkles className="w-3 h-3 text-red-400" />
            <span>Suggested questions</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="bg-[#141414] hover:bg-[#1C1C1C] border border-white/10 rounded-xl px-3 py-1.5 text-[11px] text-neutral-300 hover:text-white transition-all cursor-pointer text-left"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Ask me anything about any vehicle..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            className="w-full bg-[#141414] border border-white/10 rounded-xl px-4 py-3.5 pr-12 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-500 shadow-inner"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!inputText.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-[#E53E3E] hover:bg-red-600 disabled:opacity-40 text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom 3 Quick Action Cards (Matching PDF Page 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div
            onClick={() => handleSendMessage('Tell me about your available luxury SUVs and sedans.')}
            className="glass-card rounded-xl p-3 border border-white/5 hover:border-red-500/30 cursor-pointer flex items-center gap-3 transition-all"
          >
            <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
              <Car className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Ask about vehicles</div>
              <div className="text-[10px] text-neutral-400">Specs, trim & inventory</div>
            </div>
          </div>

          <div
            onClick={() => handleSendMessage('What are your current financing rates and terms?')}
            className="glass-card rounded-xl p-3 border border-white/5 hover:border-red-500/30 cursor-pointer flex items-center gap-3 transition-all"
          >
            <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Financing help</div>
              <div className="text-[10px] text-neutral-400">Rates, terms & approval</div>
            </div>
          </div>

          <div
            onClick={() => handleSendMessage('Give me your top AI recommendations based on reliability and performance.')}
            className="glass-card rounded-xl p-3 border border-white/5 hover:border-red-500/30 cursor-pointer flex items-center gap-3 transition-all"
          >
            <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">AI recommendations</div>
              <div className="text-[10px] text-neutral-400">Smart vehicle matching</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
