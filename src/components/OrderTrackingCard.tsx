import React from 'react';
import { Package, Truck, CheckCircle2, Clock, MapPin, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackingCardProps {
  order: Order;
  onGenerateReturnLabel: (orderId: string) => void;
  onAskAIAgent: (query: string) => void;
}

export const OrderTrackingCard: React.FC<OrderTrackingCardProps> = ({
  order,
  onGenerateReturnLabel,
  onAskAIAgent
}) => {
  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-[#00FF94]/20 text-[#00FF94] border-[#00FF94]/40';
      case 'Shipped':
      case 'Out for Delivery':
        return 'bg-white/10 text-white border-white/20';
      case 'Processing':
        return 'bg-amber-400/20 text-amber-300 border-amber-400/30';
      case 'Returned':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      default:
        return 'bg-white/5 text-slate-300 border-white/10';
    }
  };

  return (
    <div className="bg-[#0c0c0c] border border-white/15 rounded-2xl p-6 shadow-xl space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-black text-white text-lg font-mono tracking-wide">{order.id}</span>
            <span className={`text-xs font-mono font-bold uppercase tracking-wider px-3 py-0.5 rounded-full border ${getStatusColor(order.status)}`}>
              {order.status}
            </span>
          </div>
          <p className="text-xs font-mono text-slate-400 mt-1">
            PLACED {order.date} • TOTAL: <span className="text-[#00FF94] font-bold">${order.total.toFixed(2)}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono">
          {order.status === 'Delivered' && (
            <button
              onClick={() => onGenerateReturnLabel(order.id)}
              className="px-3.5 py-2 rounded-xl bg-[#00FF94] text-black text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>RMA QR Label</span>
            </button>
          )}

          <button
            onClick={() => onAskAIAgent(`Where is my order ${order.id}?`)}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-black uppercase tracking-wider border border-white/15 flex items-center gap-1.5 transition-all"
          >
            <Truck className="w-3.5 h-3.5 text-[#00FF94]" />
            <span>AI Status Query</span>
          </button>
        </div>
      </div>

      {/* Items Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-black p-4 rounded-xl border border-white/10">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <img
              src={item.product.image}
              alt={item.product.name}
              className="w-12 h-12 rounded-lg object-cover border border-white/10"
              referrerPolicy="no-referrer"
            />
            <div className="overflow-hidden font-mono">
              <h4 className="text-xs font-bold text-white uppercase truncate">{item.product.name}</h4>
              <p className="text-[11px] text-slate-400">
                QTY: {item.quantity} × ${item.price.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Shipping / Carrier Info */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono bg-white/5 p-4 rounded-xl border border-white/10">
        <div>
          <span className="text-slate-400 block font-bold text-[10px] uppercase tracking-wider">CARRIER & TRACKING</span>
          <span className="text-white font-bold">{order.carrier || 'Pending Carrier'}</span>
          <p className="text-[11px] text-[#00FF94] font-bold tracking-wider">{order.trackingNumber}</p>
        </div>

        <div>
          <span className="text-slate-400 block font-bold text-[10px] uppercase tracking-wider">ESTIMATED DELIVERY</span>
          <span className="text-[#00FF94] font-bold flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {order.estimatedDelivery}
          </span>
        </div>

        <div>
          <span className="text-slate-400 block font-bold text-[10px] uppercase tracking-wider">DESTINATION</span>
          <span className="text-slate-300 font-medium flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 text-rose-400 shrink-0" />
            <span className="truncate">{order.shippingAddress}</span>
          </span>
        </div>
      </div>

      {/* Timeline Steps */}
      <div className="pt-2">
        <h5 className="text-xs font-black uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5 font-mono">
          <Package className="w-3.5 h-3.5 text-[#00FF94]" />
          <span>Shipment Milestones</span>
        </h5>

        <div className="relative pl-4 space-y-4 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10 font-mono">
          {order.history.map((step, idx) => (
            <div key={idx} className="relative flex items-start gap-3 text-xs">
              <div className={`absolute -left-4 top-0.5 w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                step.completed 
                  ? 'bg-[#00FF94] border-[#00FF94] text-black' 
                  : 'bg-black border-white/20 text-slate-600'
              }`}>
                {step.completed && <CheckCircle2 className="w-2.5 h-2.5" />}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className={`font-bold uppercase ${step.completed ? 'text-white' : 'text-slate-500'}`}>
                    {step.status}
                  </span>
                  <span className="text-[11px] text-slate-500">{step.timestamp}</span>
                </div>
                <p className="text-[11px] text-slate-400">{step.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
