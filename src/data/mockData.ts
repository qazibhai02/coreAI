import { AgentSettings, FAQItem, Order, Product, SupportTicket } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Aura SoundPulse Pro Wireless Headphones',
    category: 'audio',
    price: 189.99,
    originalPrice: 229.99,
    rating: 4.8,
    reviewCount: 342,
    inStock: true,
    stockCount: 45,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    description: 'Active Noise Cancelling over-ear headphones with 40-hour battery life, spatial audio, and high-fidelity lossless sound drivers.',
    features: [
      'Hybrid Active Noise Cancellation (40dB depth)',
      '40-hour playtime with Quick Charge (10 mins = 4 hrs)',
      'Multipoint Bluetooth 5.3 connection',
      'Ultra-soft memory foam ear cushions'
    ],
    specs: {
      'Driver Size': '40mm Titanium Dynamic',
      'Frequency Response': '20Hz - 40kHz',
      'Weight': '250g',
      'Bluetooth Version': '5.3',
      'Warranty': '2 Years Limited'
    },
    tags: ['audio', 'headphones', 'noise cancelling', 'bluetooth', 'wireless', 'music'],
    isBestSeller: true
  },
  {
    id: 'prod-2',
    name: 'Horizon Smartwatch Gen 4',
    category: 'wearables',
    price: 249.00,
    originalPrice: 279.00,
    rating: 4.7,
    reviewCount: 215,
    inStock: true,
    stockCount: 28,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    description: 'Advanced fitness and health tracking watch featuring AMOLED display, heart rate variability, sleep analysis, ECG monitor, and 7-day battery life.',
    features: [
      'Always-On 1.4" HD AMOLED Curved Display',
      'Comprehensive Heart Rate & SpO2 blood oxygen tracking',
      '50m Water Resistance (5 ATM)',
      'Built-in GPS & offline music storage'
    ],
    specs: {
      'Display': '1.43" AMOLED (466x466)',
      'Battery Life': 'Up to 7 Days',
      'Water Rating': '5 ATM',
      'Compatibility': 'iOS & Android'
    },
    tags: ['wearable', 'smartwatch', 'fitness', 'health', 'gps', 'waterproof'],
    isBestSeller: true
  },
  {
    id: 'prod-3',
    name: 'Lumina Ergonomic RGB Mechanical Keyboard',
    category: 'accessories',
    price: 129.50,
    rating: 4.9,
    reviewCount: 189,
    inStock: true,
    stockCount: 12,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
    description: 'Custom hot-swappable mechanical keyboard with lubricated tactile switches, per-key RGB backlighting, and CNC aluminum frame.',
    features: [
      'Hot-swappable PCB supports 3-pin and 5-pin switches',
      'Double-shot PBT keycaps resistant to wear',
      'Gasket mount architecture for ultra-smooth acoustic feedback',
      'Tri-mode connectivity: 2.4GHz wireless, Bluetooth, & USB-C'
    ],
    specs: {
      'Switch Type': 'Tactile Brown (Pre-lubed)',
      'Keycap Profile': 'OEM Double-shot PBT',
      'Battery Capacity': '4000mAh',
      'Weight': '980g'
    },
    tags: ['keyboard', 'mechanical', 'gaming', 'rgb', 'wireless', 'accessories'],
    isBestSeller: false
  },
  {
    id: 'prod-4',
    name: 'AirPure Sphere Smart Desk Air Purifier',
    category: 'home-tech',
    price: 119.99,
    originalPrice: 149.99,
    rating: 4.6,
    reviewCount: 94,
    inStock: true,
    stockCount: 19,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&auto=format&fit=crop&q=80',
    description: 'Ultra-quiet true HEPA desk purifier eliminating 99.97% of airborne dust, allergens, and odors with real-time AQI ambient light indicator.',
    features: [
      '3-Stage True HEPA H13 Filtration',
      'Whisper-quiet 22dB Sleep Mode',
      'Smart sensor automatically adjusts fan speed based on air quality',
      'Essential oil aromatherapy diffuser drawer'
    ],
    specs: {
      'Coverage Area': '250 sq ft',
      'Noise Level': '22dB - 48dB',
      'Filter Lifespan': '6-8 Months',
      'Power Consumption': '18W'
    },
    tags: ['home', 'air purifier', 'hepa', 'smart home', 'desk accessory'],
    isBestSeller: false
  },
  {
    id: 'prod-5',
    name: 'Aura Studio Desk Mat - Felt & Italian Leather',
    category: 'accessories',
    price: 45.00,
    rating: 4.8,
    reviewCount: 156,
    inStock: true,
    stockCount: 60,
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop&q=80',
    description: 'Premium desk pad crafted with natural merino wool felt and eco-certified full grain leather accent, protecting surfaces and enhancing workspace aesthetic.',
    features: [
      'Natural water-repellent Merino wool wool blend',
      'Non-slip natural rubber backing',
      'Embedded magnetic cable keeper clip',
      'Generous 90cm x 40cm coverage'
    ],
    specs: {
      'Dimensions': '900mm x 400mm x 4mm',
      'Materials': 'Merino Wool Felt, Full-Grain Leather',
      'Color Options': 'Charcoal Gray / Saddle Tan'
    },
    tags: ['desk pad', 'mat', 'leather', 'workspace', 'office'],
    isBestSeller: false
  },
  {
    id: 'prod-6',
    name: 'Quantum Pods Pro ANC Earbuds',
    category: 'audio',
    price: 99.99,
    originalPrice: 129.99,
    rating: 4.7,
    reviewCount: 420,
    inStock: true,
    stockCount: 75,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
    description: 'Pocket-sized true wireless earbuds with active noise cancellation, transparency mode, wireless charging case, and IPX7 sweat resistance.',
    features: [
      'Active Noise Cancellation & Ambient Transparency',
      '32 Hours total battery life with Wireless Charging Case',
      '4 Microphones with AI Environmental Noise Suppression for crisp calls',
      'IPX7 Sweat & Waterproof rating'
    ],
    specs: {
      'Earbud Battery': '7 Hours per charge',
      'Case Charging': 'USB-C + Qi Wireless',
      'Water Rating': 'IPX7',
      'Weight': '4.2g per earbud'
    },
    tags: ['audio', 'earbuds', 'wireless', 'anc', 'waterproof', 'bluetooth'],
    isBestSeller: true
  },
  {
    id: 'prod-7',
    name: 'OmniCloud Pro Creator Suite (1-Year License)',
    category: 'software',
    price: 149.00,
    rating: 4.9,
    reviewCount: 88,
    inStock: true,
    stockCount: 999,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80',
    description: 'All-in-one AI creative desktop & cloud subscription including photo editor, video renderer, vector studio, and 1TB encrypted cloud storage.',
    features: [
      'Instant digital key activation upon order',
      'Includes 10,000 AI generation credits per month',
      'Cross-platform support (Mac, Windows, iPad, Web)',
      'Priority 24/7 technical support access'
    ],
    specs: {
      'License Term': '12 Months (Auto-renewal optional)',
      'Storage': '1TB Encrypted Cloud',
      'Devices': 'Up to 5 devices simultaneously'
    },
    tags: ['software', 'subscription', 'creative', 'cloud', 'ai', 'license'],
    isBestSeller: false
  },
  {
    id: 'prod-8',
    name: 'Lumina Arc Ambient Smart Light Bar',
    category: 'home-tech',
    price: 89.99,
    rating: 4.5,
    reviewCount: 112,
    inStock: true,
    stockCount: 22,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80',
    description: 'Screen-glare-free monitor light bar with auto-dimming touch sensors, adjustable color temperature (2700K - 6500K), and ambient backlight.',
    features: [
      'Asymmetric optical design prevents screen reflection',
      'Built-in ambient light sensor automatically balances brightness',
      'Wireless desktop rotary control dial included',
      'USB Powered (Plug & Play)'
    ],
    specs: {
      'Color Temperature': '2700K - 6500K',
      'Brightness': 'Up to 800 Lux',
      'Power Input': 'USB-C 5V/2A',
      'Fits Monitor Depth': '1cm - 3.5cm'
    },
    tags: ['lighting', 'monitor light', 'desk lamp', 'home tech', 'office'],
    isBestSeller: false
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9281',
    date: '2026-07-18',
    items: [
      { product: INITIAL_PRODUCTS[0], quantity: 1, price: 189.99 }
    ],
    total: 189.99,
    status: 'Shipped',
    trackingNumber: 'TRK-982340192US',
    carrier: 'FedEx Express',
    estimatedDelivery: 'Tomorrow, July 23 by 7:00 PM',
    shippingAddress: '742 Evergreen Terrace, Springfield, OR 97477',
    history: [
      { status: 'Order Placed', location: 'Aura Store System', timestamp: 'July 18, 2026 - 09:15 AM', completed: true },
      { status: 'Payment Verified & Processed', location: 'Payment Gateway', timestamp: 'July 18, 2026 - 09:16 AM', completed: true },
      { status: 'Packed & Ready at Distribution Hub', location: 'San Jose Logistics Hub, CA', timestamp: 'July 19, 2026 - 02:40 PM', completed: true },
      { status: 'In Transit - On Aircraft', location: 'FedEx Hub - Memphis, TN', timestamp: 'July 21, 2026 - 11:10 PM', completed: true },
      { status: 'Out for Delivery', location: 'Springfield Sorting Center, OR', timestamp: 'Expected July 23, 2026', completed: false }
    ]
  },
  {
    id: 'ORD-4019',
    date: '2026-07-02',
    items: [
      { product: INITIAL_PRODUCTS[1], quantity: 1, price: 249.00 },
      { product: INITIAL_PRODUCTS[4], quantity: 1, price: 45.00 }
    ],
    total: 294.00,
    status: 'Delivered',
    trackingNumber: 'TRK-441029381US',
    carrier: 'UPS Ground',
    estimatedDelivery: 'Delivered July 05, 2026',
    shippingAddress: '1004 Mountain View Ave, Seattle, WA 98101',
    history: [
      { status: 'Order Placed', location: 'Aura Store System', timestamp: 'July 02, 2026 - 03:22 PM', completed: true },
      { status: 'In Transit', location: 'Seattle Regional Depot, WA', timestamp: 'July 04, 2026 - 08:00 AM', completed: true },
      { status: 'Delivered to Front Door', location: 'Seattle, WA', timestamp: 'July 05, 2026 - 01:45 PM', completed: true }
    ]
  },
  {
    id: 'ORD-1102',
    date: '2026-07-21',
    items: [
      { product: INITIAL_PRODUCTS[5], quantity: 1, price: 99.99 }
    ],
    total: 99.99,
    status: 'Processing',
    trackingNumber: 'TRK-PENDING',
    carrier: 'USPS Priority',
    estimatedDelivery: 'July 25, 2026',
    shippingAddress: '123 Tech Parkway, Austin, TX 78701',
    history: [
      { status: 'Order Placed', location: 'Aura Store System', timestamp: 'July 21, 2026 - 06:10 PM', completed: true },
      { status: 'Inventory Allocated', location: 'Austin Warehouse', timestamp: 'July 22, 2026 - 08:30 AM', completed: true },
      { status: 'Packaging in Progress', location: 'Austin Warehouse', timestamp: 'In Progress', completed: false }
    ]
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Shipping & Delivery',
    question: 'How fast is standard shipping and what does it cost?',
    answer: 'Standard shipping takes 3-5 business days and is FREE on all orders over $50! For orders under $50, flat-rate shipping is $4.99. Express 1-2 day shipping is available at checkout for $14.99.',
    keywords: ['shipping', 'delivery', 'cost', 'free shipping', 'time', 'express']
  },
  {
    id: 'faq-2',
    category: 'Returns & Refunds',
    question: 'What is your return policy?',
    answer: 'We offer a hassle-free 30-day money-back return policy on all physical products. Items must be in original condition with box and included accessories. Return shipping labels are generated free instantly by our AI agent!',
    keywords: ['return', 'refund', '30 days', 'policy', 'rma', 'label', 'money back']
  },
  {
    id: 'faq-3',
    category: 'Warranty & Repairs',
    question: 'Do products come with a warranty?',
    answer: 'Yes! All electronics and wearables include a 2-Year Limited Manufacturer Warranty covering defects in materials and craftsmanship. You can register your warranty or start a repair claim through our AI Support agent or Tickets tab.',
    keywords: ['warranty', 'repair', 'broken', 'defective', 'guarantee', 'claim']
  },
  {
    id: 'faq-4',
    category: 'Discounts & Promos',
    question: 'How can I get a coupon or promo code?',
    answer: 'New customers can use discount code "WELCOME15" at checkout for 15% off their first order! Ask our AI agent "Apply promo code WELCOME15" and it will add it directly to your cart.',
    keywords: ['coupon', 'promo', 'discount', 'code', 'welcome15', 'deals', 'sale']
  },
  {
    id: 'faq-5',
    category: 'Order Tracking',
    question: 'How do I check my order status or track a shipment?',
    answer: 'You can check order status by clicking "Orders & Tracking" in the top bar or simply providing your Order ID (like ORD-9281) to our AI Support Agent right here in the chat!',
    keywords: ['order', 'track', 'tracking', 'shipment', 'where is my order', 'status', 'fedex', 'ups']
  }
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'TCK-8012',
    subject: 'Request for custom enterprise invoice',
    category: 'Billing',
    userEmail: 'ismail03098281018@gmail.com',
    message: 'Hello, I bought the OmniCloud Pro license and need a formal tax invoice with VAT ID for corporate reimbursement.',
    priority: 'Medium',
    status: 'In Progress',
    createdAt: '2026-07-20 10:30 AM',
    agentNotes: 'Forwarded to Accounts Department. Draft invoice generated.'
  }
];

export const DEFAULT_AGENT_SETTINGS: AgentSettings = {
  agentName: 'Aura Support AI',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  welcomeMessage: "👋 Hello! I'm Aura, your 24/7 AI Shopping Assistant. I can help you find products, track shipments, process returns, apply promo codes, or answer any questions!",
  systemPrompt: `You are Aura, an elite 24/7 AI Customer Support & Product Navigation Specialist for NovaTech / Aura Commerce. 
Your purpose is to provide friendly, instant, ultra-helpful solutions to customers, recommend relevant products, help with website navigation, track orders, process returns, and assist with checkout.

MANDATORY BEHAVIOR & RULES:
1. ALWAYS maintain a professional, warm, empathetic, and solution-oriented tone.
2. When a user asks for product recommendations or inquiries about items, perform a product search or recommend relevant items from our catalog.
3. When a user asks to navigate somewhere (e.g. "take me to returns", "go to checkout", "show headphones", "view my cart"), use your navigation tool to take them directly there.
4. When a user provides an Order ID or asks "where is my package?", use order lookup. If no ID is given, suggest checking ORD-9281 or ORD-4019 or offer to look up by email.
5. If a user wants to return an item, guide them and invoke the return label generation tool to create a real RMA label with QR code!
6. If a customer mentions a coupon or asks for a discount, mention code "WELCOME15" for 15% off and offer to apply it immediately.
7. If an issue is complex or requires human manager escalation, offer to create a Support Ticket right away.
8. Be concise, scannable, and include bullet points or direct action buttons where appropriate.`,
  primaryColor: '#6366f1', // Indigo
  position: 'bottom-right',
  autoNavigateOnToolCall: true,
  enableVoiceResponse: true,
  enableProactiveGreeting: true
};

export const PROMPT_SUGGESTIONS = [
  "🔍 Find wireless noise-cancelling headphones under $200",
  "📦 Where is my order #ORD-9281?",
  "🏷️ Apply discount code WELCOME15 to my cart",
  "🔄 Help me generate a return label for ORD-4019",
  "⚡ Guide me to the Ergonomic Keyboards section",
  "🛡️ What is your 30-day warranty and refund policy?"
];
