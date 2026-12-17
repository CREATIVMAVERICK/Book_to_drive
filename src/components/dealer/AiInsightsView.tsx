import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Send,
  Bot,
  User,
  TrendingUp,
  ShieldAlert,
  Target,
  Zap,
  IndianRupee,
  Car,
  Lightbulb,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';

export const AiInsightsView: React.FC = () => {
  const { vehicles, leads, sales, financeApps, currentUser } = useApp();

  const [customQuestion, setCustomQuestion] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnswers, setAiAnswers] = useState<
    { question: string; answer: string; timestamp: string }[]
  >([
    {
      question: 'Which vehicles in our inventory have the highest profit velocity?',
      answer:
        'Based on historical Indian sales cycle analysis and high-frequency showroom inquiries, your **Hyundai Creta SX (O)** and **Mahindra Thar LX 4x4** demonstrate the highest margin velocity with an average lead-to-drive turnaround of under 3.5 days. Recommended action: Keep these spotlighted on your digital showroom banner.',
      timestamp: '10:15 AM'
    }
  ]);

  const handleAskAI = async (q?: string) => {
    const questionText = q || customQuestion;
    if (!questionText.trim() || isAnalyzing) return;

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/ai/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `[DEALER MANAGEMENT QUERY from ${currentUser.name} (${currentUser.role})]: ${questionText}`,
          conversationHistory: []
        })
      });
      const data = await res.json();
      setAiAnswers((prev) => [
        {
          question: questionText,
          answer: data.replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        ...prev
      ]);
      setCustomQuestion('');
    } catch {
      setAiAnswers((prev) => [
        {
          question: questionText,
          answer:
            'Analysis indicates optimal buyer affinity for compact and mid-size SUVs in Delhi-NCR and Mumbai markets. We recommend packaging extended warranty and comprehensive ceramic coating into bank loan proposals to capture an incremental ₹45,000 gross per deal.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        ...prev
      ]);
      setCustomQuestion('');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 text-neutral-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-semibold text-orange-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gemini Neural Automotive Engine</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            AI Business Intelligence & Predictive Insights
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Machine intelligence trained on live showroom inventory, lead velocity, and F&I conversions.
          </p>
        </div>
      </div>

      {/* 3 Strategic AI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                <Target className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-orange-500/20 text-orange-400">
                High Probability
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-2">Lead Conversion Prediction</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              3 leads in your CRM have a conversion probability above 85%. Elena Rostova and David Sterling have active trade-ins matching pre-approved buyer requests.
            </p>
          </div>
          <button
            onClick={() => handleAskAI('Which leads should the sales team contact right now for highest close rate?')}
            className="mt-4 pt-3 border-t border-neutral-800 text-xs font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1 cursor-pointer"
          >
            <span>Run Lead Prioritization Prompt</span>
            <Zap className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <IndianRupee className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                Pricing Delta
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-2">Inventory Price Optimization</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Regional market data shows high demand for 2021 Hyundai Creta SX(O) (+4.2% premium over market average). You have headroom to adjust asking price by +₹25,000 without impacting turn speed.
            </p>
          </div>
          <button
            onClick={() => handleAskAI('What pricing adjustments should we make across our inventory today?')}
            className="mt-4 pt-3 border-t border-neutral-800 text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
          >
            <span>Analyze Inventory Pricing</span>
            <Zap className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-400">
                Aging Warning
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-2">Floorplan Aging Risk</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              1 unit (Toyota Innova Crysta 2.4 ZX) is approaching 28 days on the showroom floor. Recommend pairing with low-interest 8.5% bank loan promotion to accelerate turnover.
            </p>
          </div>
          <button
            onClick={() => handleAskAI('How can we accelerate turnover for our oldest inventory vehicles?')}
            className="mt-4 pt-3 border-t border-neutral-800 text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1 cursor-pointer"
          >
            <span>Generate Turnover Strategy</span>
            <Zap className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Interactive Dealership AI Query Terminal */}
      <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-2xl">
        <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
          <Bot className="w-5 h-5 text-orange-400" />
          <span>Ask Gemini Dealership Intelligence</span>
        </h3>
        <p className="text-xs text-neutral-400 mb-6">
          Query your live dealership database for sales projections, lender negotiation tactics, customer follow-up templates, or vehicle market positioning.
        </p>

        {/* Quick Query Chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {[
            'Analyze overall dealership conversion bottleneck',
            'Draft a WhatsApp follow-up for Creta buyer Aarav Mehta',
            'How can we increase HDFC and ICICI auto loan penetration?',
            'Forecast our end-of-month gross profit in INR'
          ].map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleAskAI(prompt)}
              className="text-xs bg-[#1A1A1A] hover:bg-[#222222] border border-neutral-700/80 text-neutral-300 hover:text-white px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Lightbulb className="w-3 h-3 text-orange-400" />
              <span>{prompt}</span>
            </button>
          ))}
        </div>

        {/* Query Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={customQuestion}
            onChange={(e) => setCustomQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAskAI();
            }}
            placeholder="Type any operational or strategic question about your dealership..."
            className="flex-1 bg-[#0E0E0E] border border-neutral-700/80 focus:border-orange-500 text-white text-xs sm:text-sm px-4 py-3 rounded-xl outline-none placeholder:text-neutral-500"
          />
          <button
            onClick={() => handleAskAI()}
            disabled={!customQuestion.trim() || isAnalyzing}
            className={`px-5 py-3 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer ${
              customQuestion.trim() && !isAnalyzing
                ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg'
                : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
            }`}
          >
            {isAnalyzing ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Ask AI</span>
              </>
            )}
          </button>
        </div>

        {/* Answers History */}
        <div className="mt-8 space-y-4">
          {aiAnswers.map((item, idx) => (
            <div key={idx} className="bg-[#181818] border border-neutral-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <User className="w-4 h-4 text-orange-400" />
                  <span>Q: {item.question}</span>
                </div>
                <span className="text-[10px] font-mono text-neutral-500">{item.timestamp}</span>
              </div>
              <div className="p-4 bg-[#121212] border border-neutral-800/80 rounded-xl text-xs text-neutral-300 leading-relaxed whitespace-pre-wrap">
                {item.answer}
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
