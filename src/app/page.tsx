"use client";

import PromptChat from "../../components/PromptChat";
import CalendarPicker from "../../components/CalendarPicker";
import TimeSlotPicker from "../../components/TimeSlotPicker";
import { useState, useEffect } from "react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [demoForm, setDemoForm] = useState({ 
    name: "", 
    email: "", 
    company: "", 
    phone: "",
    message: "" 
  });
  const [currentStep, setCurrentStep] = useState<"date" | "time" | "details">("date");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
    setCurrentStep("time");
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setCurrentStep("details");
  };

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const bookingData = {
      ...demoForm,
      date: selectedDate?.toISOString() || "",
      time: selectedTime || "",
    };
    
    try {
      // Try Python backend first (default), fallback to alert
      const pythonBackendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001";
      const usePythonBackend = process.env.NEXT_PUBLIC_USE_PYTHON_BACKEND !== "false";
      const apiUrl = usePythonBackend 
        ? `${pythonBackendUrl}/api/demo/booking`
        : null;
      
      if (apiUrl) {
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookingData),
        });
        
        if (response.ok) {
          const data = await response.json();
          alert(data.message || `Thank you ${demoForm.name}! Your free demo is scheduled for ${selectedDate?.toLocaleDateString()} at ${selectedTime}.`);
        } else {
          throw new Error("Booking failed");
        }
      } else {
        // Fallback to local alert
        alert(`Thank you ${demoForm.name}! Your free demo is scheduled for ${selectedDate?.toLocaleDateString()} at ${selectedTime}. We'll send a confirmation to ${demoForm.email}.`);
      }
      
      setShowDemoModal(false);
      setDemoForm({ name: "", email: "", company: "", phone: "", message: "" });
      setSelectedDate(null);
      setSelectedTime(null);
      setCurrentStep("date");
    } catch (error) {
      console.error("Booking error:", error);
      alert("There was an error booking your demo. Please try again or contact us at support@promptedgetechnologies.com");
    }
  };

  return (
    <main className="relative bg-black text-white overflow-hidden">
      <PromptChat />
      
      {/* Hero Section */}
      <section id="hero" className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden pt-24">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#1CE783]/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        {/* Data flow lines */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1CE783" stopOpacity="0" />
                <stop offset="50%" stopColor="#1CE783" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#1CE783" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M 0 200 Q 300 100 600 200 T 1200 200" fill="none" stroke="url(#lineGradient)" strokeWidth="2" className="animate-pulse" />
            <path d="M 0 400 Q 400 300 800 400 T 1200 400" fill="none" stroke="url(#lineGradient)" strokeWidth="2" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
            <path d="M 0 600 Q 500 500 1000 600 T 1200 600" fill="none" stroke="url(#lineGradient)" strokeWidth="2" className="animate-pulse" style={{ animationDelay: '1s' }} />
          </svg>
        </div>

        {/* Navigation */}
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-black/40 backdrop-blur-sm'
        }`}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1CE783] to-green-400 flex items-center justify-center">
                <span className="text-black font-bold text-xs">PE</span>
              </div>
              <span className="font-semibold text-lg tracking-tight">PromptEdge</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#products" onClick={(e) => handleSmoothScroll(e, "products")} className="text-white/70 hover:text-white transition-colors text-sm">Products</a>
              <a href="#services" onClick={(e) => handleSmoothScroll(e, "services")} className="text-white/70 hover:text-white transition-colors text-sm">Services</a>
              <a href="#industries" onClick={(e) => handleSmoothScroll(e, "industries")} className="text-white/70 hover:text-white transition-colors text-sm">Industries</a>
              <a href="#contact" onClick={(e) => handleSmoothScroll(e, "contact")} className="text-white/70 hover:text-white transition-colors text-sm">Contact</a>
            </nav>
            <button
              onClick={() => setShowDemoModal(true)}
              className="px-4 py-2 rounded-lg border border-white/20 hover:border-[#1CE783] hover:bg-[#1CE783]/10 transition-all text-sm"
            >
              Book Free Demo
            </button>
          </div>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center mt-16">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 leading-[1.1]">
            Reimagining Work with{" "}
            <span className="bg-gradient-to-r from-white via-[#1CE783] to-white bg-clip-text text-transparent">
              Autonomous AI Systems
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto leading-relaxed">
            PromptEdge builds next-generation AI infrastructure that helps businesses deploy intelligent agents, automate workflows, and make data-driven decisions effortlessly.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setShowDemoModal(true)}
              className="px-8 py-4 rounded-lg bg-[#1CE783] text-black font-semibold hover:bg-[#1CE783]/90 transition-all"
            >
              Book a Free Demo
            </button>
            <a
              href="#products"
              onClick={(e) => handleSmoothScroll(e, "products")}
              className="px-8 py-4 rounded-lg border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all"
            >
              Explore Our Products
            </a>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-32 relative">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-bold mb-8">Our Vision</h2>
            <p className="text-xl md:text-2xl text-white/70 leading-relaxed mb-6">
              We believe the future of business runs on autonomous systems — where AI agents can understand, decide, and act.
            </p>
            <p className="text-xl md:text-2xl text-white/70 leading-relaxed">
              Our mission is to bridge the gap between human intent and machine execution — through intelligent, adaptive, and trustworthy AI systems.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-32 relative border-t border-white/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">Our Products</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: "PromptEdge Agents",
                description: "A plug-and-play framework to build and deploy custom AI agents for enterprise use cases.",
                status: "Available"
              },
              {
                name: "PromptEdge Data Intelligence",
                description: "OCR + semantic processing layer that turns unstructured data (PDFs, docs, images) into searchable insights.",
                status: "Available"
              },
              {
                name: "PromptEdge Core",
                description: "A backend engine that integrates with APIs, CRMs, and databases for real-time automation.",
                status: "Available"
              },
              {
                name: "PromptEdge Studio",
                description: "A no-code interface for businesses to design and deploy AI workflows easily.",
                status: "Coming Soon"
              },
            ].map((product) => (
              <div
                key={product.name}
                className="p-8 rounded-2xl border border-white/10 hover:border-[#1CE783]/50 hover:bg-white/5 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold">{product.name}</h3>
                  {product.status === "Coming Soon" && (
                    <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-white/60">
                      Coming Soon
                    </span>
                  )}
                </div>
                <p className="text-white/60 leading-relaxed">{product.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 relative border-t border-white/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">Services Provided</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "AI & Automation",
                services: [
                  "Workflow Bots (n8n, Python, LangChain)",
                  "Custom RAG & LLM Integrations",
                  "Voice & Chat Agents",
                  "OCR + Document Intelligence"
                ]
              },
              {
                title: "Data & Engineering",
                services: [
                  "Data Extraction & Processing",
                  "SQL/Text-to-SQL Agents",
                  "Dashboard & Analytics Automation",
                  "Azure/Pinecone Integration"
                ]
              },
              {
                title: "Web & App Development",
                services: [
                  "Responsive Web Portals",
                  "SaaS & CRM Automation",
                  "API Integrations",
                  "Full-Stack Development"
                ]
              },
              {
                title: "AI Consulting",
                services: [
                  "AI Strategy Planning",
                  "Cost Optimization",
                  "Model Fine-tuning",
                  "Technical Architecture"
                ]
              },
            ].map((category) => (
              <div
                key={category.title}
                className="p-6 rounded-2xl border border-white/10 hover:border-[#1CE783]/50 hover:bg-white/5 transition-all"
              >
                <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                <ul className="space-y-3">
                  {category.services.map((service) => (
                    <li key={service} className="flex items-start gap-2 text-sm text-white/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#1CE783] mt-2 flex-shrink-0" />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section id="technology" className="py-32 relative border-t border-white/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-center">How It Works</h2>
          <p className="text-xl text-white/60 text-center max-w-3xl mx-auto mb-16">
            Our systems combine AI reasoning, data intelligence, and workflow automation to create self-learning environments.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Multi-Agent Framework (Reasoning + Planning)",
              "Adaptive Knowledge Layer (RAG + Vector Search)",
              "Human-in-the-Loop feedback learning",
              "Cloud-native scaling (Azure / AWS / GCP ready)",
            ].map((item) => (
              <div
                key={item}
                className="p-6 rounded-xl border border-white/10 hover:border-[#1CE783]/30 hover:bg-white/5 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#1CE783] mt-2 flex-shrink-0" />
                  <p className="text-white/80 leading-relaxed">{item}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Architecture Diagram */}
          <div className="mt-16 p-8 rounded-2xl border border-white/10 bg-white/5">
            <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap">
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-[#1CE783]/20 flex items-center justify-center mb-2 mx-auto">
                  <svg className="w-8 h-8 text-[#1CE783]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-sm text-white/60">User</p>
              </div>
              <div className="text-[#1CE783]">→</div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-[#1CE783]/20 flex items-center justify-center mb-2 mx-auto">
                  <svg className="w-8 h-8 text-[#1CE783]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <p className="text-sm text-white/60">AI Layer</p>
              </div>
              <div className="text-[#1CE783]">→</div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-[#1CE783]/20 flex items-center justify-center mb-2 mx-auto">
                  <svg className="w-8 h-8 text-[#1CE783]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                </div>
                <p className="text-sm text-white/60">Data Layer</p>
              </div>
              <div className="text-[#1CE783]">→</div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-[#1CE783]/20 flex items-center justify-center mb-2 mx-auto">
                  <svg className="w-8 h-8 text-[#1CE783]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm text-white/60">Output</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-32 relative border-t border-white/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center">Industries We're Transforming</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                industry: "Banking & Finance",
                useCase: "Intelligent bots for document handling & customer support."
              },
              {
                industry: "Manufacturing",
                useCase: "Predictive AI for process optimization."
              },
              {
                industry: "Real Estate",
                useCase: "Property insights and lead automation."
              },
              {
                industry: "Recruitment",
                useCase: "Smart candidate matching and outreach AI."
              },
            ].map((item) => (
              <div
                key={item.industry}
                className="p-8 rounded-2xl border border-white/10 hover:border-[#1CE783]/50 hover:bg-white/5 transition-all"
              >
                <h3 className="text-2xl font-bold mb-3">{item.industry}</h3>
                <p className="text-white/60 leading-relaxed">{item.useCase}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative border-t border-white/10 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-bold mb-12">About Us</h2>
          <div className="space-y-8 text-white/70 text-lg leading-relaxed">
            <p>
              We're a new-age AI startup from India, building intelligent systems for the real world.
            </p>
            <p>
              PromptEdge aims to democratize enterprise-grade AI by offering accessible, reliable, and adaptive solutions for companies of all sizes.
            </p>
            <p>
              Our team blends deep technical expertise with practical understanding of business workflows.
            </p>
            <p className="text-white/60">
              🌍 Hyderabad, India
            </p>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="py-32 relative border-t border-white/10 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">Join Us</h2>
          <p className="text-xl text-white/70 mb-6 leading-relaxed">
            We're building the future of intelligent automation.
          </p>
          <p className="text-xl text-white/70 mb-8 leading-relaxed">
            If you're passionate about AI, data, or system design — we'd love to hear from you.
          </p>
          <a
            href="mailto:support@promptedgetechnologies.com"
            className="inline-block px-8 py-4 rounded-lg border border-white/20 hover:border-[#1CE783] hover:bg-[#1CE783]/10 transition-all"
          >
            📧 support@promptedgetechnologies.com
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative border-t border-white/10 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">Let's Build Together</h2>
          <p className="text-xl text-white/70 mb-12 leading-relaxed">
            Whether you're a business, investor, or developer — reach out to collaborate on next-gen AI systems.
          </p>
          <div className="space-y-6">
            <div>
              <a
                href="mailto:support@promptedgetechnologies.com"
                className="text-xl text-[#1CE783] hover:text-[#1CE783]/80 transition-colors"
              >
                📧 support@promptedgetechnologies.com
              </a>
            </div>
            <div className="text-white/60">
              🌍 Hyderabad, India
            </div>
            <div className="flex gap-6 justify-center pt-4">
              <a href="#" className="text-white/60 hover:text-[#1CE783] transition-colors">LinkedIn</a>
              <a href="#" className="text-white/60 hover:text-[#1CE783] transition-colors">GitHub</a>
              <a href="#" className="text-white/60 hover:text-[#1CE783] transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1CE783] to-green-400 flex items-center justify-center">
                <span className="text-black font-bold text-xs">PE</span>
              </div>
              <span className="font-semibold">PromptEdge</span>
            </div>
            <div className="text-sm text-white/60">
              © 2025 PromptEdge Technologies
            </div>
          </div>
        </div>
      </footer>

      {/* Free Demo Booking Modal */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md" onClick={() => {
          setShowDemoModal(false);
          setCurrentStep("date");
          setSelectedDate(null);
          setSelectedTime(null);
        }}>
          <div className="bg-black border border-white/10 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-10">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h2 className="text-4xl font-bold text-white">Book a Free Demo</h2>
                  <p className="text-white/60 mt-2 text-lg">Schedule a personalized demonstration of our AI systems</p>
                </div>
                <button
                  onClick={() => {
                    setShowDemoModal(false);
                    setCurrentStep("date");
                    setSelectedDate(null);
                    setSelectedTime(null);
                  }}
                  className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors border border-white/10"
                >
                  ✕
                </button>
              </div>

              <div className="flex items-center justify-center mb-10">
                <div className="flex items-center gap-6">
                  {[
                    { step: "date", label: "Date", number: 1 },
                    { step: "time", label: "Time", number: 2 },
                    { step: "details", label: "Details", number: 3 },
                  ].map((s, idx) => (
                    <div key={s.step} className="flex items-center gap-6">
                      <div className="flex flex-col items-center">
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg transition-all shadow-lg ${
                          currentStep === s.step || (s.step === "time" && selectedDate) || (s.step === "details" && selectedTime)
                            ? "bg-[#1CE783] text-black scale-110"
                            : "bg-white/10 text-white/60"
                        }`}>
                          {s.number}
                        </div>
                        <span className="text-sm text-white/60 mt-3 font-semibold">{s.label}</span>
                      </div>
                      {idx < 2 && <div className="w-16 h-1 bg-white/10 rounded-full" />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-h-[450px]">
                {currentStep === "date" && (
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-8">Select a Date</h3>
                    <CalendarPicker
                      selectedDate={selectedDate}
                      onDateSelect={handleDateSelect}
                    />
                  </div>
                )}

                {currentStep === "time" && selectedDate && (
                  <div>
                    <div className="mb-8">
                      <button
                        onClick={() => {
                          setCurrentStep("date");
                          setSelectedTime(null);
                        }}
                        className="text-[#1CE783] hover:text-[#1CE783]/80 font-semibold mb-3 text-lg"
                      >
                        ← Change date
                      </button>
                      <h3 className="text-2xl font-bold text-white mb-2">Select a Time</h3>
                      <p className="text-white/60 text-lg">
                        Selected: {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                    <TimeSlotPicker
                      selectedDate={selectedDate}
                      selectedTime={selectedTime}
                      onTimeSelect={handleTimeSelect}
                    />
                  </div>
                )}

                {currentStep === "details" && selectedDate && selectedTime && (
                  <div>
                    <div className="mb-8">
                      <button
                        onClick={() => {
                          setCurrentStep("time");
                        }}
                        className="text-[#1CE783] hover:text-[#1CE783]/80 font-semibold mb-3 text-lg"
                      >
                        ← Change time
                      </button>
                      <h3 className="text-2xl font-bold text-white mb-2">Your Information</h3>
                      <p className="text-white/60 text-lg">
                        Demo scheduled for {selectedDate.toLocaleDateString()} at {selectedTime}
                      </p>
                    </div>
                    <form onSubmit={handleDemoSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-white mb-3">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={demoForm.name}
                          onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                          className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-[#1CE783] focus:outline-none transition-colors text-lg"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-bold text-white mb-3">Email *</label>
                          <input
                            type="email"
                            required
                            value={demoForm.email}
                            onChange={(e) => setDemoForm({ ...demoForm, email: e.target.value })}
                            className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-[#1CE783] focus:outline-none transition-colors text-lg"
                            placeholder="john@company.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-white mb-3">Phone</label>
                          <input
                            type="tel"
                            value={demoForm.phone}
                            onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                            className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-[#1CE783] focus:outline-none transition-colors text-lg"
                            placeholder="+91 1234567890"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-white mb-3">Company</label>
                        <input
                          type="text"
                          value={demoForm.company}
                          onChange={(e) => setDemoForm({ ...demoForm, company: e.target.value })}
                          className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-[#1CE783] focus:outline-none transition-colors text-lg"
                          placeholder="Your Company"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-white mb-3">Additional Notes</label>
                        <textarea
                          value={demoForm.message}
                          onChange={(e) => setDemoForm({ ...demoForm, message: e.target.value })}
                          rows={5}
                          className="w-full px-5 py-4 rounded-xl border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-[#1CE783] focus:outline-none transition-colors resize-none text-lg"
                          placeholder="Tell us about your requirements or use cases..."
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full px-8 py-5 rounded-xl bg-[#1CE783] text-black font-bold hover:bg-[#1CE783]/90 transition-all shadow-xl hover:shadow-2xl hover:scale-105 text-lg"
                      >
                        Confirm Booking
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
