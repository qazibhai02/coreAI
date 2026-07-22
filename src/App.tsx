import React, { useState } from 'react';
import { 
  PageId, Product, Order, CartItem, FAQItem, SupportTicket, 
  ChatMessage, AgentSettings, ActionData 
} from './types';
import { 
  INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_FAQS, 
  INITIAL_TICKETS, DEFAULT_AGENT_SETTINGS, PROMPT_SUGGESTIONS 
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { StoreFront } from './components/StoreFront';
import { AIAgentWidget } from './components/AIAgentWidget';
import { ReturnLabelModal } from './components/ReturnLabelModal';
import { TicketModal } from './components/TicketModal';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [products] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [cart, setCart] = useState<CartItem[]>([
    { product: INITIAL_PRODUCTS[0], quantity: 1 }
  ]);
  const [faqs] = useState<FAQItem[]>(INITIAL_FAQS);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(INITIAL_PRODUCTS[0]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number } | null>(null);

  // Agent Settings & Messages State
  const [agentSettings, setAgentSettings] = useState<AgentSettings>(DEFAULT_AGENT_SETTINGS);
  const [isWidgetOpen, setIsWidgetOpen] = useState<boolean>(true);
  const [isLoadingAI, setIsLoadingAI] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'agent',
      text: DEFAULT_AGENT_SETTINGS.welcomeMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: PROMPT_SUGGESTIONS
    }
  ]);

  // Modals state
  const [returnModalData, setReturnModalData] = useState<{
    orderId: string;
    rmaNumber: string;
    items: string[];
    qrCodeData: string;
  } | null>(null);

  const [isTicketModalOpen, setIsTicketModalOpen] = useState<boolean>(false);

  // Add item to cart
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  // Generate Return Label Trigger
  const handleGenerateReturnLabel = (orderId: string) => {
    const cleanId = orderId.toUpperCase();
    const targetOrder = orders.find(o => o.id === cleanId);
    const rma = `RMA-${Math.floor(100000 + Math.random() * 900000)}`;
    const itemsList = targetOrder ? targetOrder.items.map(i => i.product.name) : ['Order Package Items'];

    setReturnModalData({
      orderId: cleanId,
      rmaNumber: rma,
      items: itemsList,
      qrCodeData: `AURA-RMA-${cleanId}-${rma}`
    });
  };

  // Submit Ticket Trigger
  const handleCreateTicket = (ticketData: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>) => {
    const newTicket: SupportTicket = {
      ...ticketData,
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Open',
      createdAt: new Date().toLocaleString()
    };
    setTickets(prev => [newTicket, ...prev]);
  };

  // Main AI Messaging Handler
  const handleSendMessage = async (userText: string) => {
    if (!userText.trim() || isLoadingAI) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setIsLoadingAI(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          systemPromptCustom: agentSettings.systemPrompt,
          userContext: {
            currentPage,
            cartCount: cart.length,
            cartSummary: cart.map(c => ({ name: c.product.name, qty: c.quantity, price: c.product.price })),
            userEmail: 'ismail03098281018@gmail.com'
          }
        })
      });

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      const agentMessage: ChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: data.text,
        timestamp: data.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionData: data.actionData
      };

      setMessages(prev => [...prev, agentMessage]);

      // Auto-navigate page if agent triggered NAVIGATE tool call
      if (data.actionData && data.actionData.type === 'NAVIGATE' && agentSettings.autoNavigateOnToolCall) {
        const target = data.actionData.targetPage as PageId;
        setCurrentPage(target);
        if (data.actionData.productId) {
          const matchedProd = products.find(p => p.id === data.actionData.productId);
          if (matchedProd) setSelectedProduct(matchedProd);
        }
      }

      // Auto-apply discount if agent triggered DISCOUNT_APPLIED tool
      if (data.actionData && data.actionData.type === 'DISCOUNT_APPLIED' && data.actionData.discountPercent > 0) {
        setAppliedDiscount({
          code: data.actionData.code,
          percent: data.actionData.discountPercent
        });
      }

    } catch (err: any) {
      console.error('Error sending message to AI agent:', err);
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'agent',
          text: `⚠️ I encountered an issue processing your request: ${err.message || 'Please check your connection and try again.'}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleAskAIAboutProduct = (product: Product) => {
    setIsWidgetOpen(true);
    handleSendMessage(`Tell me more about ${product.name}, its warranty, specifications, and why I should buy it.`);
  };

  const handleAskAIAgent = (query: string) => {
    setIsWidgetOpen(true);
    handleSendMessage(query);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        cartCount={cart.reduce((a, c) => a + c.quantity, 0)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        openAgentWidget={() => setIsWidgetOpen(true)}
        isAgentActive={true}
      />

      {/* Main Website Pages */}
      <StoreFront
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        products={products}
        orders={orders}
        cart={cart}
        setCart={setCart}
        faqs={faqs}
        tickets={tickets}
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
        onAddToCart={handleAddToCart}
        onAskAIAboutProduct={handleAskAIAboutProduct}
        onGenerateReturnLabel={handleGenerateReturnLabel}
        onOpenTicketModal={() => setIsTicketModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        appliedDiscount={appliedDiscount}
        setAppliedDiscount={setAppliedDiscount}
        agentSettings={agentSettings}
        setAgentSettings={setAgentSettings}
        onOpenAgentWidget={() => setIsWidgetOpen(true)}
        onAskAIAgent={handleAskAIAgent}
      />

      {/* 24/7 AI Customer Support & Navigation Widget */}
      <AIAgentWidget
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoadingAI}
        isOpen={isWidgetOpen}
        setIsOpen={setIsWidgetOpen}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onAddToCart={handleAddToCart}
        onOpenReturnModal={(orderId, rmaNumber, items, qrCodeData) => {
          setReturnModalData({ orderId, rmaNumber, items, qrCodeData });
        }}
        agentSettings={agentSettings}
        promptSuggestions={PROMPT_SUGGESTIONS}
      />

      {/* Return Label QR Code Modal */}
      {returnModalData && (
        <ReturnLabelModal
          orderId={returnModalData.orderId}
          rmaNumber={returnModalData.rmaNumber}
          items={returnModalData.items}
          qrCodeData={returnModalData.qrCodeData}
          onClose={() => setReturnModalData(null)}
        />
      )}

      {/* Support Ticket Modal */}
      {isTicketModalOpen && (
        <TicketModal
          onClose={() => setIsTicketModalOpen(false)}
          onSubmitTicket={handleCreateTicket}
          userEmail="ismail03098281018@gmail.com"
        />
      )}

    </div>
  );
}
