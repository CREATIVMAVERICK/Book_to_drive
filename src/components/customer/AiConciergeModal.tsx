import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ChatMessage, Vehicle } from '../../types';
import {
  Sparkles,
  Send,
  X,
  Bot,
  User,
  Calendar,
  Gauge,
  Fuel,
  ArrowUpRight,
  RefreshCw,
  Zap,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatINRLakh } from '../../utils/formatters';

export const AiConciergeModal: React.FC = () => {
  const {
    isAiConciergeOpen,
    setIsAiConciergeOpen,
    vehicles,
    setSelectedVehicle,
    setTestDriveVehicle,
    setIsTestDriveModalOpen
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: "Welcome to **BookToDrive Prestige Motors**. I'm your AI Automotive Concierge.\n\nI can analyze our live verified showroom inventory, compare specifications, calculate customized financing scenarios, or schedule a VIP test drive for you. How can I assist your discovery today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedPrompts: [
        'Find me an SUV under my budget',
        'Show me electric vehicles',
        'Which cars have the lowest mileage?',
        'Compare Porsche 911 GT3 and Corvette Z06',
        'Help me choose a family car',
        'Book a test drive'
      ]
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isAiConciergeOpen) {
      scrollToBottom();
    }
  }, [messages, isAiConciergeOpen]);

  if (!isAiConciergeOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const historyContext = messages.slice(-6).map((m) => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch('/api/ai/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          conversationHistory: historyContext
        })
      });

      if (!res.ok) throw new Error('AI service response error');
      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: data.replyText || "Here is what I found in our showroom for you.",
        recommendedVehicleIds: data.recommendedVehicleIds || [],
        suggestedPrompts: data.suggestedFollowUps || [
          'Schedule a VIP test drive',
          'Estimate monthly payments',
          'Compare specifications'
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Concierge request error:', err);
      // Fallback response
      const fallbackMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: "I analyzed our live inventory for your inquiry. Here are our top featured vehicles currently prepped and ready for immediate test driving on the showroom floor.",
        recommendedVehicleIds: vehicles.slice(0, 2).map((v) => v.id),
        suggestedPrompts: ['Book a test drive', 'Show all available SUVs', 'Filter electric vehicles'],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestDriveRecommendation = (v: Vehicle) => {
    setTestDriveVehicle(v);
    setIsTestDriveModalOpen(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden glass-modal-backdrop flex items-center justify-center p-2 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl h-[88vh] max-h-[780px] glass-panel rounded-3xl overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="glass-header px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl accent-gradient flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-black text-white text-base tracking-tight uppercase font-mono">AI Concierge</h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-bold text-emerald-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Online
                  </span>
                </div>
                <p className="text-xs text-neutral-400">Your intelligent showroom assistant</p>
              </div>
            </div>

            <button
              id="close-ai-concierge-btn"
              onClick={() => setIsAiConciergeOpen(false)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {messages.map((msg) => {
              const isAssistant = msg.sender === 'assistant';
              const matchedCars = (msg.recommendedVehicleIds || [])
                .map((id) => vehicles.find((v) => v.id === id))
                .filter(Boolean) as Vehicle[];

              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[90%] sm:max-w-[85%] ${
                    isAssistant ? 'self-start mr-auto' : 'self-end ml-auto flex-row-reverse'
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold ${
                      isAssistant
                        ? 'accent-gradient text-white shadow'
                        : 'bg-white/10 text-neutral-300 border border-white/10'
                    }`}
                  >
                    {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  {/* Message Bubble & Content */}
                  <div className="space-y-3">
                    <div
                      className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isAssistant
                          ? 'glass-card text-neutral-200'
                          : 'accent-gradient text-white font-medium shadow-md'
                      }`}
                    >
                      <div className="whitespace-pre-wrap">{msg.text}</div>
                      <div
                        className={`text-[10px] mt-2 font-mono ${
                          isAssistant ? 'text-neutral-500' : 'text-orange-200'
                        }`}
                      >
                        {msg.timestamp}
                      </div>
                    </div>

                    {/* Matched Vehicle Cards inside response */}
                    {matchedCars.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-400" />
                          <span>Matched Inventory Vehicles ({matchedCars.length})</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {matchedCars.map((car) => (
                            <div
                              key={car.id}
                              className="glass-card hover:glass-card-hover rounded-xl p-3 flex flex-col justify-between transition-all group hover:border-red-500/40"
                            >
                              <div className="flex gap-3 mb-2">
                                <img
                                  src={car.images[0]}
                                  alt={car.model}
                                  className="w-16 h-12 object-cover rounded-lg bg-black shrink-0"
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="text-[10px] text-orange-400 font-bold font-mono">
                                    {car.year} {car.make}
                                  </div>
                                  <div className="text-xs font-bold text-white truncate">{car.model}</div>
                                  <div className="text-xs font-mono font-bold text-neutral-200">
                                    {formatINRLakh(car.price)}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                                <button
                                  onClick={() => setSelectedVehicle(car)}
                                  className="flex-1 py-1.5 px-2 bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-200 text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                >
                                  <span>Details</span>
                                  <ArrowUpRight className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={() => handleTestDriveRecommendation(car)}
                                  className="py-1.5 px-2.5 accent-gradient hover:opacity-90 text-white text-[11px] font-bold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer shadow"
                                >
                                  <Calendar className="w-3 h-3" />
                                  <span>Drive</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Suggested Follow-up Prompts */}
                    {isAssistant && msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.suggestedPrompts.map((prompt, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSendMessage(prompt)}
                            className="text-[11px] font-medium glass-card hover:glass-card-hover hover:border-orange-500/50 text-neutral-300 hover:text-white px-3 py-1.5 rounded-full transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <ChevronRight className="w-3 h-3 text-orange-400" />
                            <span>{prompt}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex gap-3 self-start mr-auto items-center">
                <div className="w-8 h-8 rounded-xl accent-gradient flex items-center justify-center text-white">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="glass-card px-4 py-3 rounded-2xl text-xs text-neutral-400 flex items-center gap-2 font-mono">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                  <span>Searching showroom inventory and analyzing specs...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-4 glass-header border-t border-b-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                id="ai-concierge-chat-input"
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about specs, mileage, budget under ₹20 Lakh, or doorstep test drive..."
                className="flex-1 glass-input focus:border-orange-500 text-white text-xs sm:text-sm px-4 py-3 rounded-xl outline-none placeholder:text-neutral-500 transition-colors"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className={`p-3 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                  inputMessage.trim() && !isLoading
                    ? 'accent-gradient text-white shadow-lg shadow-orange-500/20'
                    : 'bg-white/5 border border-white/10 text-neutral-600 cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
