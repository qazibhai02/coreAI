export type PageId =
  | 'home'
  | 'shop'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'orders'
  | 'returns'
  | 'faq'
  | 'tickets'
  | 'admin-settings'
  | 'analytics';

export interface Product {
  id: string;
  name: string;
  category: 'audio' | 'wearables' | 'accessories' | 'home-tech' | 'software';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  image: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  tags: string[];
  isBestSeller?: boolean;
}

export interface OrderItem {
  product: Product;
  quantity: number;
  price: number;
}

export interface OrderHistoryEvent {
  status: string;
  location: string;
  timestamp: string;
  completed: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Returned' | 'Cancelled';
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;
  shippingAddress: string;
  history: OrderHistoryEvent[];
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  keywords: string[];
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  userEmail: string;
  message: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
  agentNotes?: string;
}

export type ActionData =
  | { type: 'PRODUCT_SEARCH'; products: Product[] }
  | { type: 'NAVIGATE'; targetPage: PageId; productId?: string; message?: string }
  | { type: 'ORDER_STATUS'; order: Order }
  | { type: 'RETURN_LABEL'; orderId: string; rmaNumber: string; items: string[]; qrCodeData: string }
  | { type: 'DISCOUNT_APPLIED'; code: string; discountPercent: number; message: string }
  | { type: 'TICKET_CREATED'; ticket: SupportTicket }
  | { type: 'FAQ_RESULT'; faqs: FAQItem[] };

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'system';
  text: string;
  timestamp: string;
  suggestions?: string[];
  actionData?: ActionData;
  rating?: 'up' | 'down';
  audioUrl?: string;
  isStreaming?: boolean;
}

export interface AgentSettings {
  agentName: string;
  avatarUrl: string;
  welcomeMessage: string;
  systemPrompt: string;
  primaryColor: string;
  position: 'bottom-right' | 'bottom-left';
  autoNavigateOnToolCall: boolean;
  enableVoiceResponse: boolean;
  enableProactiveGreeting: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
