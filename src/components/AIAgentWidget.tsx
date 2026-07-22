import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, X, Send, Mic, MicOff, Volume2, VolumeX, Maximize2, Minimize2, 
  Sparkles, ThumbsUp, ThumbsDown, CheckCircle2, ArrowRight, ShoppingCart, 
  Truck, RefreshCw, Ticket, QrCode, ShieldCheck, Tag, ExternalLink, HelpCircle 
} from 'lucide-react';
import { ChatMessage, PageId, Product, Order, SupportTicket, AgentSettings } from '../types';

interface AIAgentWidgetProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  onAddToCart: (p: Product) => void;
  onOpenReturnModal: (orderId: string, rmaNumber: string, items: string[], qrCodeData: string) => void;
  agentSettings: AgentSettings;
  promptSuggestions: string[];
}

export const AIAgentWidget: React.FC<AIAgentWidgetProps> = ({
  messages,
  onSendMessage,
  isLoading,
  isOpen,
  setIsOpen,
  currentPage,
  setCurrentPage,
  onAddToCart,
  onOpenReturnModal,
  agentSettings,
  promptSuggestions
}) => {
  const [inputText, setInputText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [audioPlayer, setAudioPlayer] = useState<HTMLAudioElement | null>(null);
  const [csatRated, setCsatRated] = useState<Record<string, 'up' | 'down'>>({});
  const [typingStage, setTypingStage] = useState('Analyzing request...');

  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Dynamic typing stage animation when AI is processing
  useEffect(() => {
    if (!isLoading) {
      setTypingStage('Analyzing request...');
      return;
    }

    const stages = [
      'Analyzing query intent...',
      'Accessing store catalog & logistics...',
      'Formulating response...',
      'Aura AI is typing...'
    ];
    let step = 0;
    setTypingStage(stages[0]);

    const timer = setInterval(() => {
      step = (step + 1) % stages.length;
      setTypingStage(stages[step]);
    }, 1100);

    return () => clearInterval(timer);
  }, [isLoading]);

  // Auto scroll to bottom
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  // Speech Recognition Setup
  const toggleSpeechInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser. Please type your query.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Text-To-Speech Playback
  const handleTTS = async (messageId: string, text: string) => {
    if (speakingMessageId === messageId) {
      audioPlayer?.pause();
      setSpeakingMessageId(null);
      return;
    }

    try {
      setSpeakingMessageId(messageId);
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await res.json();

      if (data.audioUrl) {
        const audio = new Audio(data.audioUrl);
        setAudioPlayer(audio);
        audio.play();
        audio.onended = () => setSpeakingMessageId(null);
      } else {
        setSpeakingMessageId(null);
      }
    } catch (err) {
      console.error('TTS error:', err);
      setSpeakingMessageId(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleRating = (id: string, rating: 'up' | 'down') => {
    setCsatRated(prev => ({ ...prev, [id]: rating }));
  };

  return (
    <>
      {/* Floating Widget Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-full bg-[#00FF94] text-black font-black uppercase tracking-widest text-xs shadow-2xl border border-white/20 transition-all transform hover:scale-105 active:scale-95 group"
        >
          <div className="relative">
            <Bot className="w-6 h-6 text-black group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-black border-2 border-[#00FF94]"></span>
            </span>
          </div>
          <span className="hidden sm:inline">24/7 CORE_AI ASSISTANT</span>
        </button>
      )}

      {/* Expandable Chat Drawer Window */}
      {isOpen && (
        <div
          className={`fixed z-50 transition-all duration-300 flex flex-col bg-[#0c0c0c] border border-white/15 shadow-2xl overflow-hidden ${
            isExpanded
              ? 'inset-4 md:inset-10 rounded-3xl'
              : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[92vw] sm:w-[450px] h-[660px] max-h-[85vh] rounded-3xl'
          }`}
        >
          {/* Header */}
          <div className="bg-black p-4 border-b border-white/15 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={agentSettings.avatarUrl}
                  alt={agentSettings.agentName}
                  className="w-10 h-10 rounded-2xl object-cover border-2 border-[#00FF94] shadow-md"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#00FF94] border-2 border-black rounded-full" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-white text-sm uppercase tracking-wide">{agentSettings.agentName}</h3>
                  <span className="text-[10px] font-mono font-bold text-[#00FF94] bg-[#00FF94]/10 border border-[#00FF94]/30 px-2 py-0.5 rounded-full flex items-center gap-1 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00FF94] animate-pulse" />
                    ONLINE
                  </span>
                </div>
                <p className="text-[10px] font-mono text-slate-400">Assists with Orders, Returns, Navigation & Support</p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-slate-400">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-2 rounded-xl hover:bg-white/10 hover:text-white transition-colors"
                title={isExpanded ? 'Minimize' : 'Expand window'}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl hover:bg-white/10 hover:text-white transition-colors"
                title="Close Agent"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Prompt Suggestions Pills */}
          <div className="bg-black/80 p-2.5 border-b border-white/10 overflow-x-auto flex items-center gap-2 text-xs scrollbar-none shrink-0 font-mono">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#00FF94] shrink-0 px-1">
              SUGGESTIONS:
            </span>
            {promptSuggestions.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => onSendMessage(prompt)}
                disabled={isLoading}
                className="whitespace-nowrap px-3 py-1 rounded-full bg-white/5 hover:bg-[#00FF94]/20 text-slate-300 hover:text-[#00FF94] border border-white/10 hover:border-[#00FF94]/50 transition-all text-[10px] uppercase font-bold active:scale-95"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Message List Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'agent' && (
                  <div className="w-7 h-7 rounded-xl bg-[#00FF94]/20 border border-[#00FF94]/40 flex items-center justify-center text-[#00FF94] shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  
                  {/* Bubble Container */}
                  <div
                    className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-white text-black font-semibold rounded-br-none'
                        : 'bg-[#141414] text-slate-100 border border-white/15 rounded-bl-none'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {/* Action Cards Rendered Inline inside Agent Response */}
                    {msg.actionData && (
                      <div className="mt-3 pt-3 border-t border-white/15 space-y-2">
                        
                        {/* PRODUCT SEARCH CARDS */}
                        {msg.actionData.type === 'PRODUCT_SEARCH' && (
                          <div className="space-y-2">
                            <span className="text-[10px] font-mono font-bold text-[#00FF94] uppercase tracking-wider block">
                              FOUND CATALOG ITEMS ({msg.actionData.products.length}):
                            </span>
                            <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1">
                              {msg.actionData.products.map((prod) => (
                                <div key={prod.id} className="flex items-center gap-2.5 bg-black p-2 rounded-xl border border-white/10">
                                  <img src={prod.image} alt={prod.name} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                                  <div className="flex-1 overflow-hidden font-mono">
                                    <h5 className="font-bold text-white text-[11px] uppercase truncate">{prod.name}</h5>
                                    <p className="text-[10px] text-[#00FF94] font-bold">${prod.price.toFixed(2)}</p>
                                  </div>
                                  <button
                                    onClick={() => onAddToCart(prod)}
                                    className="px-3 py-1 rounded-lg bg-[#00FF94] text-black text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shrink-0"
                                  >
                                    <ShoppingCart className="w-3 h-3" />
                                    <span>ADD</span>
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* WEBSITE NAVIGATION ACTION */}
                        {msg.actionData.type === 'NAVIGATE' && (
                          <div className="bg-black p-3 rounded-xl border border-white/15 flex items-center justify-between gap-2 font-mono">
                            <div className="flex items-center gap-2">
                              <Sparkles className="w-4 h-4 text-[#00FF94]" />
                              <span className="text-[11px] font-bold text-slate-200">
                                PAGE REDIRECT: <strong className="uppercase text-[#00FF94]">{msg.actionData.targetPage}</strong>
                              </span>
                            </div>
                            <button
                              onClick={() => setCurrentPage(msg.actionData?.type === 'NAVIGATE' ? msg.actionData.targetPage : 'home')}
                              className="px-3 py-1 rounded-lg bg-white text-black font-black text-[10px] uppercase flex items-center gap-1"
                            >
                              <span>VIEW</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </div>
                        )}

                        {/* ORDER TRACKING CARD */}
                        {msg.actionData.type === 'ORDER_STATUS' && (
                          <div className="bg-black p-3.5 rounded-xl border border-white/15 space-y-2 font-mono">
                            <div className="flex justify-between items-center text-[11px]">
                              <span className="font-black text-white">{msg.actionData.order.id}</span>
                              <span className="bg-[#00FF94]/20 text-[#00FF94] px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                                {msg.actionData.order.status}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-300">CARRIER: {msg.actionData.order.carrier} • TRACKING: {msg.actionData.order.trackingNumber}</p>
                            <p className="text-[10px] text-[#00FF94] font-bold">EST. DELIVERY: {msg.actionData.order.estimatedDelivery}</p>
                            <button
                              onClick={() => setCurrentPage('orders')}
                              className="w-full py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-black text-[10px] uppercase flex items-center justify-center gap-1 border border-white/15"
                            >
                              <Truck className="w-3 h-3 text-[#00FF94]" />
                              <span>VIEW LIVE TIMELINE</span>
                            </button>
                          </div>
                        )}

                        {/* RETURN LABEL QR CODE CARD */}
                        {msg.actionData.type === 'RETURN_LABEL' && (
                          <div className="bg-black p-3.5 rounded-xl border border-[#00FF94]/40 space-y-2 font-mono">
                            <div className="flex items-center gap-2 text-[#00FF94] font-bold text-[11px]">
                              <QrCode className="w-4 h-4" />
                              <span>PREPAID RMA QR LABEL GENERATED</span>
                            </div>
                            <p className="text-[10px] text-slate-300">RMA #: <strong className="text-white">{msg.actionData.rmaNumber}</strong></p>
                            <button
                              onClick={() => {
                                if (msg.actionData?.type === 'RETURN_LABEL') {
                                  onOpenReturnModal(
                                    msg.actionData.orderId,
                                    msg.actionData.rmaNumber,
                                    msg.actionData.items,
                                    msg.actionData.qrCodeData
                                  );
                                }
                              }}
                              className="w-full py-2 rounded-lg bg-[#00FF94] text-black font-black text-[10px] uppercase flex items-center justify-center gap-1 shadow-md"
                            >
                              <QrCode className="w-3 h-3" />
                              <span>OPEN & PRINT QR LABEL</span>
                            </button>
                          </div>
                        )}

                        {/* DISCOUNT APPLIED CARD */}
                        {msg.actionData.type === 'DISCOUNT_APPLIED' && (
                          <div className="bg-black p-3 rounded-xl border border-[#00FF94] flex items-center gap-2 text-[#00FF94] font-mono font-bold text-[11px]">
                            <Tag className="w-4 h-4 text-[#00FF94]" />
                            <span>{msg.actionData.message}</span>
                          </div>
                        )}

                        {/* TICKET CREATED CARD */}
                        {msg.actionData.type === 'TICKET_CREATED' && (
                          <div className="bg-black p-3.5 rounded-xl border border-amber-400/40 space-y-1 text-[11px] font-mono">
                            <div className="flex justify-between items-center text-amber-300 font-bold">
                              <span>TICKET #{msg.actionData.ticket.id} CREATED</span>
                              <span className="bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded text-[10px] uppercase">
                                {msg.actionData.ticket.priority} PRIORITY
                              </span>
                            </div>
                            <p className="text-slate-300 text-[10px] uppercase">{msg.actionData.ticket.subject}</p>
                            <p className="text-slate-400 text-[10px]">RECIPIENT: {msg.actionData.ticket.userEmail}</p>
                          </div>
                        )}

                      </div>
                    )}
                  </div>

                  {/* Timestamp & Utilities */}
                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 px-1">
                    <span>{msg.timestamp}</span>
                    
                    {msg.sender === 'agent' && (
                      <>
                        <span>•</span>
                        <button
                          onClick={() => handleTTS(msg.id, msg.text)}
                          className={`hover:text-[#00FF94] transition-colors ${speakingMessageId === msg.id ? 'text-[#00FF94] animate-pulse' : ''}`}
                          title="Read out loud with Gemini TTS"
                        >
                          {speakingMessageId === msg.id ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                        </button>
                        <span>•</span>
                        <button
                          onClick={() => handleRating(msg.id, 'up')}
                          className={`hover:text-[#00FF94] ${csatRated[msg.id] === 'up' ? 'text-[#00FF94]' : ''}`}
                        >
                          <ThumbsUp className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleRating(msg.id, 'down')}
                          className={`hover:text-rose-400 ${csatRated[msg.id] === 'down' ? 'text-rose-400' : ''}`}
                        >
                          <ThumbsDown className="w-3 h-3" />
                        </button>
                      </>
                    )}
                  </div>

                </div>
              </div>
            ))}

            {/* Realistic Typing Indicator */}
            {isLoading && (
              <div className="flex gap-3 items-start py-2 font-mono animate-in fade-in duration-200">
                <div className="w-7 h-7 rounded-xl bg-[#00FF94]/20 border border-[#00FF94]/40 flex items-center justify-center text-[#00FF94] shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-[#141414] px-4 py-3 rounded-2xl rounded-bl-none border border-white/15 text-slate-100 flex flex-col gap-1.5 shadow-md max-w-[85%]">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center space-x-1.5 px-2 py-1 rounded-full bg-black border border-white/10">
                      <span className="w-1.5 h-1.5 bg-[#00FF94] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="w-1.5 h-1.5 bg-[#00FF94] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="w-1.5 h-1.5 bg-[#00FF94] rounded-full animate-bounce"></span>
                    </span>
                    <span className="text-[10px] font-bold text-[#00FF94] uppercase tracking-wider">
                      {typingStage}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                    <span>Aura Assistant actively processing</span>
                    <span className="inline-block w-1.5 h-3 bg-[#00FF94] animate-pulse"></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Chat Input Form */}
          <form onSubmit={handleSubmit} className="p-3 bg-black border-t border-white/15 shrink-0 font-mono">
            <div className="flex items-center gap-2 bg-[#141414] border border-white/15 rounded-2xl p-1.5 focus-within:border-[#00FF94] transition-all">
              
              <button
                type="button"
                onClick={toggleSpeechInput}
                className={`p-2 rounded-xl transition-colors ${
                  isListening 
                    ? 'bg-rose-500 text-white animate-pulse' 
                    : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
                title="Voice Input"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                ref={inputRef}
                type="text"
                placeholder={isListening ? 'LISTENING TO SPEECH...' : 'QUERY AI AGENT, ORDER ID, OR RETURNS...'}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none"
              />

              <button
                type="submit"
                disabled={!inputText.trim() || isLoading}
                className="p-2.5 rounded-xl bg-[#00FF94] text-black shadow-md disabled:opacity-40 transition-all active:scale-95 shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>

            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 px-2 mt-1.5">
              <span>GEMINI 3.6 FLASH ENGINE</span>
              <span>24/7 AUTOMATED SOLUTIONS</span>
            </div>
          </form>

        </div>
      )}
    </>
  );
};
