import { NextRequest, NextResponse } from 'next/server';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatRequest {
  messages: Message[];
  visitor_id?: string;
}

// Enhanced knowledge base for PromptEdge Technologies
const knowledgeBase = {
  solutions: {
    'agentic orchestration': 'Our Agentic Orchestration platform enables multi-agent workflows with built-in tools, safety guardrails, and comprehensive observability. Perfect for complex business processes that require multiple AI agents working together.',
    'rag': 'RAG + Document Intelligence provides secure retrieval over PDFs, SharePoint, web content, and SQL databases. Fully compatible with Azure Cognitive Search and designed for enterprise security requirements.',
    'text-to-sql': 'Text-to-SQL Analytics converts natural language queries into insights across Azure SQL, Cosmos DB, and data warehouses. Empowers business users to query data without SQL knowledge.',
  },
  pricing: {
    growth: 'Growth plan: ₹14,999/month with 3 agents and 10,000 messages/month. Includes basic RAG and standard support.',
    enterprise: 'Enterprise plan: Custom pricing with unlimited agents, higher message limits, VNet options, dedicated support, and SLAs. Perfect for large organizations.',
    features: 'All plans include: Multi-agent orchestration, RAG over documents, Text-to-SQL, Security guardrails, Audit trails, and API access.',
  },
  industries: [
    'Manufacturing', 'BFSI', 'Energy & Utilities', 'Retail', 
    'Healthcare', 'Real Estate', 'EdTech', 'Public Sector'
  ],
  contact: {
    email: 'support@promptedgetechnologies.com',
    response: 'We typically reply within one business day. For urgent matters, please mention "urgent" in your message.',
  },
  security: [
    'VNet/Private networking support',
    'On-premise and Azure region deployments',
    'Role-based access control & SSO',
    'SOC2-ready practices',
    'PII redaction capabilities',
    'Comprehensive audit trails',
  ],
  deployment: 'You can launch in 2-4 weeks: Website chatbot with guardrails, Document Q&A over policy/SOP knowledge, or Text-to-SQL decision assistant for BI teams.',
};

// AI-powered response generation
function generateResponse(query: string, conversationHistory: Message[]): string {
  const lowerQuery = query.toLowerCase();
  
  // Pricing queries
  if (lowerQuery.includes('price') || lowerQuery.includes('cost') || lowerQuery.includes('pricing')) {
    if (lowerQuery.includes('enterprise') || lowerQuery.includes('custom')) {
      return knowledgeBase.pricing.enterprise;
    }
    if (lowerQuery.includes('growth') || lowerQuery.includes('starter')) {
      return knowledgeBase.pricing.growth;
    }
    return `${knowledgeBase.pricing.growth}\n\n${knowledgeBase.pricing.enterprise}\n\n${knowledgeBase.pricing.features}`;
  }
  
  // Demo queries
  if (lowerQuery.includes('demo') || lowerQuery.includes('book') || lowerQuery.includes('schedule')) {
    return `Happy to arrange a demo! You can:\n\n1. Click "Book a demo" in the navigation\n2. Email us at ${knowledgeBase.contact.email}\n3. Share your preferred date/time and I'll help coordinate\n\nWhat would you like to see in the demo?`;
  }
  
  // Contact queries
  if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('reach')) {
    return `You can reach us at ${knowledgeBase.contact.email}. ${knowledgeBase.contact.response}`;
  }
  
  // Solution-specific queries
  if (lowerQuery.includes('agent') || lowerQuery.includes('orchestration')) {
    return knowledgeBase.solutions['agentic orchestration'];
  }
  
  if (lowerQuery.includes('rag') || lowerQuery.includes('document') || lowerQuery.includes('retrieval')) {
    return knowledgeBase.solutions.rag;
  }
  
  if (lowerQuery.includes('sql') || lowerQuery.includes('analytics') || lowerQuery.includes('text-to-sql')) {
    return knowledgeBase.solutions['text-to-sql'];
  }
  
  // Security queries
  if (lowerQuery.includes('security') || lowerQuery.includes('secure') || lowerQuery.includes('soc') || lowerQuery.includes('vnet')) {
    return `We prioritize enterprise-grade security:\n\n${knowledgeBase.security.map(s => `• ${s}`).join('\n')}`;
  }
  
  // Industry queries
  if (lowerQuery.includes('industry') || lowerQuery.includes('sector') || lowerQuery.includes('serve')) {
    return `We serve multiple industries:\n\n${knowledgeBase.industries.map(i => `• ${i}`).join('\n')}\n\nWhich industry are you in? I can provide more specific information.`;
  }
  
  // Deployment queries
  if (lowerQuery.includes('deploy') || lowerQuery.includes('launch') || lowerQuery.includes('time') || lowerQuery.includes('week')) {
    return knowledgeBase.deployment;
  }
  
  // General greeting or fallback
  if (lowerQuery.includes('hi') || lowerQuery.includes('hello') || lowerQuery.includes('hey')) {
    return "Hello! I'm Prompt, your AI sales assistant. I can help you with:\n\n• Solutions and capabilities\n• Pricing information\n• Booking demos\n• Security and deployment\n• Industry-specific use cases\n\nWhat would you like to know?";
  }
  
  // Default intelligent response
  return `We specialize in enterprise-grade AI systems including:\n\n• **Agentic Orchestration** - Multi-agent workflows with tools and safety\n• **RAG + Document Intelligence** - Secure retrieval over documents and databases\n• **Text-to-SQL Analytics** - Natural language to insights\n\nAll designed for security, scale, and business outcomes. Would you like details on any specific solution, pricing, or to book a demo?`;
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();
    const { messages, visitor_id } = body;
    
    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages are required' },
        { status: 400 }
      );
    }
    
    // Get the last user message
    const lastMessage = messages[messages.length - 1];
    if (lastMessage.role !== 'user') {
      return NextResponse.json(
        { error: 'Last message must be from user' },
        { status: 400 }
      );
    }
    
    // Generate response using our knowledge base
    const response = generateResponse(lastMessage.text, messages);
    
    // Simulate realistic response time (can be removed for production)
    await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));
    
    return NextResponse.json({
      message: {
        role: 'assistant',
        text: response,
      },
      visitor_id: visitor_id || `visitor_${Date.now()}`,
    });
    
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Health check endpoint
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'PromptEdge Chat API',
    timestamp: new Date().toISOString(),
  });
}

