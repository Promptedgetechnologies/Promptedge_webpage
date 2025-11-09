"""
AI Bot Module for PromptEdge
Enhanced chatbot with intelligent responses
"""
from typing import List, Dict
import re

class PromptEdgeBot:
    """AI Bot for handling customer inquiries"""
    
    def __init__(self):
        self.knowledge_base = self._load_knowledge_base()
    
    def _load_knowledge_base(self) -> Dict:
        """Load knowledge base"""
        return {
            "products": {
                "agents": {
                    "description": "PromptEdge Agents is a plug-and-play framework to build and deploy custom AI agents for enterprise use cases.",
                    "features": [
                        "Multi-agent workflows",
                        "Tool integration",
                        "Safety guardrails",
                        "Real-time observability"
                    ]
                },
                "data_intelligence": {
                    "description": "OCR + semantic processing that turns unstructured data (PDFs, docs, images) into searchable insights.",
                    "features": [
                        "Multi-source retrieval",
                        "Azure Cognitive Search compatible",
                        "Enterprise security",
                        "Real-time indexing"
                    ]
                },
                "core": {
                    "description": "Backend engine that integrates with APIs, CRMs, and databases for real-time automation.",
                    "features": [
                        "API integrations",
                        "CRM automation",
                        "Database connections",
                        "Real-time processing"
                    ]
                },
                "studio": {
                    "description": "No-code interface for businesses to design and deploy AI workflows easily (Coming Soon).",
                    "features": [
                        "Visual workflow builder",
                        "No coding required",
                        "One-click deployment",
                        "Pre-built templates"
                    ]
                }
            },
            "services": {
                "ai_automation": "Workflow bots using n8n, Python, LangChain. Custom RAG & LLM integrations, voice & chat agents, OCR + document intelligence.",
                "data_engineering": "Data extraction & processing with Azure/Pinecone, SQL/Text-to-SQL agents, dashboard & analytics automation.",
                "web_dev": "Responsive web portals, SaaS & CRM automation, API integrations, full-stack development.",
                "consulting": "AI strategy planning, cost optimization, model fine-tuning, technical architecture."
            },
            "pricing": "We offer flexible pricing based on your needs. Book a free demo to discuss custom pricing tailored to your requirements.",
            "demo": "Book a free demo by clicking 'Book a Free Demo' on our website. We'll schedule a personalized demonstration of our AI systems.",
            "contact": "Reach us at support@promptedgetechnologies.com. We're based in Hyderabad, India and respond within one business day.",
            "location": "Hyderabad, India"
        }
    
    def process_query(self, query: str, conversation_history: List[Dict] = None) -> str:
        """Process user query and generate response"""
        query_lower = query.lower()
        conversation_history = conversation_history or []
        
        # Product queries
        if any(word in query_lower for word in ["agent", "agents", "framework", "multi-agent"]):
            product = self.knowledge_base["products"]["agents"]
            response = f"{product['description']}\n\nKey features:\n"
            for feature in product["features"]:
                response += f"• {feature}\n"
            return response.strip()
        
        if any(word in query_lower for word in ["data intelligence", "ocr", "document", "pdf", "semantic"]):
            product = self.knowledge_base["products"]["data_intelligence"]
            response = f"{product['description']}\n\nKey features:\n"
            for feature in product["features"]:
                response += f"• {feature}\n"
            return response.strip()
        
        if any(word in query_lower for word in ["core", "backend", "api", "integration", "crm"]):
            product = self.knowledge_base["products"]["core"]
            response = f"{product['description']}\n\nKey features:\n"
            for feature in product["features"]:
                response += f"• {feature}\n"
            return response.strip()
        
        if "studio" in query_lower:
            product = self.knowledge_base["products"]["studio"]
            response = f"{product['description']}\n\nKey features:\n"
            for feature in product["features"]:
                response += f"• {feature}\n"
            return response.strip()
        
        # Service queries
        if any(word in query_lower for word in ["automation", "workflow", "bot", "n8n", "langchain"]):
            return self.knowledge_base["services"]["ai_automation"]
        
        if any(word in query_lower for word in ["data", "sql", "analytics", "dashboard", "pinecone"]):
            return self.knowledge_base["services"]["data_engineering"]
        
        if any(word in query_lower for word in ["web", "app", "development", "portal", "saas"]):
            return self.knowledge_base["services"]["web_dev"]
        
        if any(word in query_lower for word in ["consulting", "strategy", "fine-tuning", "architecture"]):
            return self.knowledge_base["services"]["consulting"]
        
        # Pricing
        if any(word in query_lower for word in ["price", "pricing", "cost", "costs", "plan"]):
            return self.knowledge_base["pricing"]
        
        # Demo
        if any(word in query_lower for word in ["demo", "demonstration", "book", "schedule", "free"]):
            return self.knowledge_base["demo"]
        
        # Contact
        if any(word in query_lower for word in ["contact", "email", "reach", "get in touch", "location"]):
            return self.knowledge_base["contact"]
        
        # Greeting
        if any(word in query_lower for word in ["hi", "hello", "hey", "greetings", "good morning", "good afternoon"]):
            return "Hello! I'm here to help you learn about PromptEdge's AI products, services, or book a demo. What would you like to know?"
        
        # Default
        return "I can help you with information about our products (Agents, Data Intelligence, Core, Studio), services (AI automation, data engineering, web development, consulting), pricing, or booking a demo. What interests you?"

