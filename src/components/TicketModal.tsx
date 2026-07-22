import React, { useState } from 'react';
import { X, Send, Ticket, AlertCircle, CheckCircle2 } from 'lucide-react';
import { SupportTicket } from '../types';

interface TicketModalProps {
  onClose: () => void;
  onSubmitTicket: (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => void;
  userEmail?: string;
}

export const TicketModal: React.FC<TicketModalProps> = ({
  onClose,
  onSubmitTicket,
  userEmail = 'customer@example.com'
}) => {
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Shipping');
  const [email, setEmail] = useState(userEmail);
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Urgent'>('Medium');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    onSubmitTicket({
      subject,
      category,
      userEmail: email,
      priority,
      message
    });

    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0c0c0c] border border-white/20 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative space-y-6 font-mono">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
            <Ticket className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black uppercase text-white tracking-wide">Human Support Escalation</h3>
            <p className="text-xs text-slate-400">Direct Priority Queue to Engineering & Ops</p>
          </div>
        </div>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-16 h-16 bg-[#00FF94]/20 border border-[#00FF94] text-[#00FF94] rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-black uppercase text-white">Support Ticket Submitted!</h4>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              Human support agent assigned. Confirmation dispatch sent to <span className="text-[#00FF94] font-bold">{email}</span>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {/* Subject */}
            <div>
              <label className="block text-slate-300 font-bold uppercase mb-1">Issue Subject</label>
              <input
                type="text"
                required
                placeholder="E.G. CUSTOM TAX INVOICE OR DELIVERY TIME REQUEST"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF94] uppercase"
              />
            </div>

            {/* Category & Priority Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-bold uppercase mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 bg-black border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#00FF94] uppercase"
                >
                  <option value="Shipping">Shipping & Delivery</option>
                  <option value="Billing">Billing & Invoice</option>
                  <option value="Returns">Returns & Refund</option>
                  <option value="Technical">Technical & Warranty</option>
                  <option value="General">General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold uppercase mb-1">Priority Level</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-3 py-2.5 bg-black border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#00FF94] uppercase"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-slate-300 font-bold uppercase mb-1">Contact Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#00FF94]"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-slate-300 font-bold uppercase mb-1">Detailed Message</label>
              <textarea
                required
                rows={4}
                placeholder="Explain issue or custom assistance requirement..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-black border border-white/15 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00FF94]"
              />
            </div>

            {/* Submit Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-3 px-4 rounded-xl bg-[#00FF94] text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95"
              >
                <Send className="w-4 h-4 fill-black" />
                <span>Submit Ticket</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="py-3 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-wider border border-white/15 transition-all"
              >
                Cancel
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
