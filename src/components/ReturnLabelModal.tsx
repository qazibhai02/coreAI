import React from 'react';
import { X, Printer, Download, CheckCircle2, QrCode, ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react';

interface ReturnLabelModalProps {
  orderId: string;
  rmaNumber: string;
  items: string[];
  qrCodeData: string;
  onClose: () => void;
}

export const ReturnLabelModal: React.FC<ReturnLabelModalProps> = ({
  orderId,
  rmaNumber,
  items,
  qrCodeData,
  onClose
}) => {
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
          <div className="w-12 h-12 rounded-2xl bg-[#00FF94]/20 border border-[#00FF94]/40 flex items-center justify-center text-[#00FF94] shrink-0">
            <RefreshCw className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-xl font-black uppercase text-white tracking-wide">RMA Shipping Label</h3>
            <p className="text-xs text-slate-400">CORE_AI Automated Dispatch</p>
          </div>
        </div>

        {/* Printable Label Simulation Card */}
        <div className="bg-white text-black rounded-2xl p-5 border-2 border-dashed border-slate-400 shadow-inner space-y-4 text-xs">
          
          <div className="flex justify-between items-start border-b border-slate-300 pb-3">
            <div>
              <p className="font-black text-sm tracking-wider uppercase">NOVA TECH RETURNS DEPOT</p>
              <p className="text-[10px] font-bold text-slate-600">RMA Processing Center Hub #4</p>
              <p className="text-[10px] text-slate-600">100 Logistics Way, San Jose, CA 95134</p>
            </div>
            <div className="text-right">
              <span className="bg-black text-[#00FF94] font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                PREPAID
              </span>
              <p className="text-[11px] font-black text-black mt-1">FEDEX GROUND</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div>
              <span className="text-slate-500 block text-[9px] font-bold uppercase">RMA NUMBER</span>
              <span className="font-black text-black text-sm">{rmaNumber}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[9px] font-bold uppercase">ORDER REF</span>
              <span className="font-bold text-slate-800">{orderId}</span>
            </div>
          </div>

          <div className="bg-slate-100 p-3 rounded border border-slate-200">
            <span className="text-slate-500 block text-[9px] font-bold uppercase mb-1">RETURN ITEMS</span>
            <ul className="list-disc pl-3 text-[10px] space-y-0.5 font-sans font-semibold text-slate-900">
              {items.map((it, idx) => (
                <li key={idx}>{it}</li>
              ))}
            </ul>
          </div>

          {/* QR Code Simulation */}
          <div className="flex items-center justify-between bg-slate-50 p-3.5 rounded-xl border border-slate-300">
            <div className="space-y-1">
              <p className="font-black text-[11px] text-black uppercase">Drop-off Scan QR</p>
              <p className="text-[10px] text-slate-600 font-sans">No printer needed! Present QR code at carrier hub.</p>
            </div>
            <div className="bg-white p-2 rounded-lg border border-slate-400 shrink-0 shadow-sm flex items-center justify-center">
              <QrCode className="w-12 h-12 text-black" />
            </div>
          </div>

          <div className="text-[9px] text-center text-slate-500 font-sans font-bold">
            Valid 14 days • Instant scan refund credited upon carrier drop-off
          </div>
        </div>

        {/* Instructions */}
        <div className="space-y-2 text-xs text-slate-300 bg-black p-4 rounded-2xl border border-white/10">
          <div className="flex items-center gap-2 font-bold text-[#00FF94] uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4" />
            <span>Automated Refund Dispatch:</span>
          </div>
          <ol className="list-decimal pl-5 space-y-1 text-slate-400 text-[11px]">
            <li>Pack item securely in original packaging.</li>
            <li>Present QR code above to FedEx representative or tape label.</li>
            <li>Total refund auto-credited to original payment method.</li>
          </ol>
        </div>

        {/* Modal Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => window.print()}
            className="flex-1 py-3 px-4 rounded-xl bg-[#00FF94] text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print Label</span>
          </button>
          <button
            onClick={onClose}
            className="py-3 px-5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-wider border border-white/15 transition-all"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
