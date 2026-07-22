import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, FunctionDeclaration, Modality } from '@google/genai';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_FAQS, DEFAULT_AGENT_SETTINGS } from './src/data/mockData.js';

const currentFilename = typeof __filename !== 'undefined' ? __filename : '';
const currentDirname = typeof __dirname !== 'undefined' ? __dirname : process.cwd();

const app = express();
app.use(express.json({ limit: '10mb' }));

const PORT = 3000;

// Lazy initialize Gemini client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not defined in environment variables.');
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Function Declarations for Gemini Tool Calling
const searchProductsTool: FunctionDeclaration = {
  name: 'searchProducts',
  description: 'Search or filter the store product catalog by keyword, category, or maximum price.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: { type: Type.STRING, description: 'Search term or product keyword (e.g., headphones, smartwatch, keyboard)' },
      category: { type: Type.STRING, description: 'Product category: audio, wearables, accessories, home-tech, software' },
      maxPrice: { type: Type.NUMBER, description: 'Maximum budget or price cap' }
    },
    required: []
  }
};

const navigateToPageTool: FunctionDeclaration = {
  name: 'navigateToPage',
  description: 'Instantly navigate the customer on the host website to a specific page or product detail view.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      targetPage: { 
        type: Type.STRING, 
        description: 'Page identifier: home, shop, product-detail, cart, checkout, orders, returns, faq, tickets, admin-settings' 
      },
      productId: { type: Type.STRING, description: 'Optional product ID if navigating to product-detail' },
      message: { type: Type.STRING, description: 'Context message to show user upon navigation' }
    },
    required: ['targetPage']
  }
};

const lookupOrderTool: FunctionDeclaration = {
  name: 'lookupOrder',
  description: 'Look up live shipment tracking details, delivery timeline, and package location for an Order ID.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      orderId: { type: Type.STRING, description: 'The order reference ID (e.g. ORD-9281, ORD-4019, ORD-1102)' }
    },
    required: ['orderId']
  }
};

const generateReturnLabelTool: FunctionDeclaration = {
  name: 'generateReturnLabel',
  description: 'Generate an official Return Merchandise Authorization (RMA) shipping label with QR code for an eligible order.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      orderId: { type: Type.STRING, description: 'The order ID to return (e.g. ORD-4019)' },
      reason: { type: Type.STRING, description: 'Customer reason for return (e.g. wrong size, changed mind, defective)' }
    },
    required: ['orderId']
  }
};

const createSupportTicketTool: FunctionDeclaration = {
  name: 'createSupportTicket',
  description: 'Create a priority customer support escalation ticket for unresolved or complex inquiries.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      subject: { type: Type.STRING, description: 'Short summary of the ticket issue' },
      category: { type: Type.STRING, description: 'Category: Shipping, Refund, Technical, Billing, General' },
      userEmail: { type: Type.STRING, description: 'Customer contact email address' },
      message: { type: Type.STRING, description: 'Detailed issue description' },
      priority: { type: Type.STRING, description: 'Low, Medium, High, or Urgent' }
    },
    required: ['subject', 'message']
  }
};

const applyDiscountTool: FunctionDeclaration = {
  name: 'applyDiscountCode',
  description: 'Apply a promotional coupon code directly to the customer active shopping cart.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      code: { type: Type.STRING, description: 'Promo coupon code (e.g. WELCOME15, SAVE20, FREESHIP)' }
    },
    required: ['code']
  }
};

const fetchFAQTool: FunctionDeclaration = {
  name: 'getStoreFAQ',
  description: 'Search official store policies, warranties, shipping rates, and return rules.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      keyword: { type: Type.STRING, description: 'Topic or question keyword (e.g. warranty, shipping speed, international)' }
    }
  }
};

// Tool Execution Logic
function executeLocalTool(name: string, args: any) {
  switch (name) {
    case 'searchProducts': {
      const q = (args.query || '').toLowerCase();
      const cat = (args.category || '').toLowerCase();
      const maxP = args.maxPrice || Infinity;

      const filtered = INITIAL_PRODUCTS.filter(p => {
        const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tags.some(t => t.includes(q));
        const matchesCat = !cat || p.category.toLowerCase() === cat;
        const matchesPrice = p.price <= maxP;
        return matchesQuery && matchesCat && matchesPrice;
      });

      return {
        actionData: { type: 'PRODUCT_SEARCH', products: filtered },
        toolResultSummary: `Found ${filtered.length} products matching search criteria.`
      };
    }

    case 'navigateToPage': {
      return {
        actionData: {
          type: 'NAVIGATE',
          targetPage: args.targetPage,
          productId: args.productId,
          message: args.message || `Navigating to ${args.targetPage}...`
        },
        toolResultSummary: `Successfully directed page navigation to ${args.targetPage}.`
      };
    }

    case 'lookupOrder': {
      const cleanId = (args.orderId || '').trim().toUpperCase();
      const order = INITIAL_ORDERS.find(o => o.id === cleanId || o.trackingNumber === cleanId);

      if (order) {
        return {
          actionData: { type: 'ORDER_STATUS', order },
          toolResultSummary: `Found Order ${order.id}: Status is ${order.status}, carrier ${order.carrier}, tracking ${order.trackingNumber}.`
        };
      } else {
        return {
          actionData: null,
          toolResultSummary: `No order found with ID ${cleanId}. Known test orders: ORD-9281, ORD-4019, ORD-1102.`
        };
      }
    }

    case 'generateReturnLabel': {
      const cleanId = (args.orderId || '').trim().toUpperCase();
      const order = INITIAL_ORDERS.find(o => o.id === cleanId);
      const rmaNumber = `RMA-${Math.floor(100000 + Math.random() * 900000)}`;
      const itemsList = order ? order.items.map(i => i.product.name) : ['Requested Order Items'];

      return {
        actionData: {
          type: 'RETURN_LABEL',
          orderId: cleanId,
          rmaNumber,
          items: itemsList,
          qrCodeData: `AURA-RETURN-${cleanId}-${rmaNumber}`
        },
        toolResultSummary: `Generated return label for Order ${cleanId}. RMA #: ${rmaNumber}. Free shipping return label created.`
      };
    }

    case 'createSupportTicket': {
      const ticket = {
        id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
        subject: args.subject || 'Customer Support Request',
        category: args.category || 'General',
        userEmail: args.userEmail || 'customer@example.com',
        message: args.message || '',
        priority: (args.priority || 'Medium') as any,
        status: 'Open' as const,
        createdAt: new Date().toLocaleString()
      };

      return {
        actionData: { type: 'TICKET_CREATED', ticket },
        toolResultSummary: `Created Support Ticket #${ticket.id}. Representative will follow up via email.`
      };
    }

    case 'applyDiscountCode': {
      const code = (args.code || '').trim().toUpperCase();
      let discount = 0;
      let message = '';

      if (code === 'WELCOME15') {
        discount = 15;
        message = '15% Discount code WELCOME15 successfully applied!';
      } else if (code === 'SAVE20') {
        discount = 20;
        message = 'VIP 20% Discount code SAVE20 applied!';
      } else if (code === 'FREESHIP') {
        discount = 10;
        message = 'Free Express Shipping credit applied!';
      } else {
        discount = 0;
        message = `Code '${code}' is invalid or expired. Try 'WELCOME15' for 15% off!`;
      }

      return {
        actionData: { type: 'DISCOUNT_APPLIED', code, discountPercent: discount, message },
        toolResultSummary: message
      };
    }

    case 'getStoreFAQ': {
      const kw = (args.keyword || '').toLowerCase();
      const matched = INITIAL_FAQS.filter(f => 
        !kw || f.question.toLowerCase().includes(kw) || f.answer.toLowerCase().includes(kw) || f.keywords.some(k => k.includes(kw))
      );

      return {
        actionData: { type: 'FAQ_RESULT', faqs: matched },
        toolResultSummary: `Found ${matched.length} store FAQs regarding '${kw}'.`
      };
    }

    default:
      return { actionData: null, toolResultSummary: 'Unknown function call executed.' };
  }
}

// API Health
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Main Chat Endpoint with Gemini 3.6 Flash & Tool Calling
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, userContext, systemPromptCustom } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.status(500).json({
        error: 'Gemini API Key is not configured. Please add GEMINI_API_KEY in Secrets.'
      });
    }

    const systemInstruction = systemPromptCustom || DEFAULT_AGENT_SETTINGS.systemPrompt + `\n\nCURRENT CUSTOMER CONTEXT:
Active Page: ${userContext?.currentPage || 'home'}
Cart Items Count: ${userContext?.cartCount || 0}
Active Cart Items: ${JSON.stringify(userContext?.cartSummary || [])}
Sample Test Order IDs: ORD-9281 (Shipped), ORD-4019 (Delivered), ORD-1102 (Processing)
User Email: ${userContext?.userEmail || 'ismail03098281018@gmail.com'}`;

    // Format chat contents for Gemini API
    const formattedContents = (messages || []).map((m: any) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    // Perform call to Gemini 3.6 Flash
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
        tools: [
          {
            functionDeclarations: [
              searchProductsTool,
              navigateToPageTool,
              lookupOrderTool,
              generateReturnLabelTool,
              createSupportTicketTool,
              applyDiscountTool,
              fetchFAQTool
            ]
          }
        ]
      }
    });

    let agentResponseText = response.text || '';
    let actionDataResponse: any = null;

    // Handle tool execution if Gemini returned function calls
    const functionCalls = response.functionCalls;
    if (functionCalls && functionCalls.length > 0) {
      const modelContent = response.candidates?.[0]?.content;
      const functionResponseParts = functionCalls.map((call) => {
        console.log(`[Gemini Tool Call]: ${call.name}`, call.args);
        const toolResult = executeLocalTool(call.name, call.args);
        if (toolResult.actionData) {
          actionDataResponse = toolResult.actionData;
        }
        return {
          functionResponse: {
            name: call.name,
            response: { result: toolResult.toolResultSummary, data: toolResult.actionData }
          }
        };
      });

      if (modelContent) {
        const secondTurnResponse = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: [
            ...formattedContents,
            modelContent,
            {
              role: 'user',
              parts: functionResponseParts
            }
          ],
          config: { systemInstruction }
        });

        if (secondTurnResponse.text) {
          agentResponseText = secondTurnResponse.text;
        }
      }
    }

    if (!agentResponseText) {
      agentResponseText = "I'm here to assist you 24/7! How can I help you find products, track an order, or assist with your shopping today?";
    }

    res.json({
      text: agentResponseText,
      actionData: actionDataResponse,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    res.status(500).json({
      error: error.message || 'Failed to process AI support request.'
    });
  }
});

// Text-to-Speech endpoint using gemini-3.1-flash-tts-preview
app.post('/api/tts', async (req, res) => {
  try {
    const { text, voice } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.status(500).json({ error: 'Gemini API key missing' });
    }

    const ttsResponse = await ai.models.generateContent({
      model: 'gemini-3.1-flash-tts-preview',
      contents: [{ parts: [{ text: `Say clearly: ${text.slice(0, 300)}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice || 'Kore' }
          }
        }
      }
    });

    const base64Audio = ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({ audioUrl: `data:audio/wav;base64,${base64Audio}` });
    } else {
      res.status(500).json({ error: 'Failed to generate TTS audio data.' });
    }
  } catch (err: any) {
    console.error('Error in /api/tts:', err);
    res.status(500).json({ error: err.message || 'TTS generation failed' });
  }
});

// Vite Development or Production Server Integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 OmniSupport 24/7 AI Agent Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
