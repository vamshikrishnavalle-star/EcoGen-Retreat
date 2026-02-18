import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Minimize2, User, Phone, CheckCircle, Loader2, Sparkles } from 'lucide-react';
import { GOOGLE_SCRIPT_URL } from '../constants';

interface Message {
  id: number;
  type: 'bot' | 'user';
  text: string;
  options?: string[];
}

interface LeadData {
  name: string;
  phone: string;
  query: string;
}

const FAQ_KEYWORDS: Record<string, string> = {
  price: "Our pricing is ₹15,000 per night for the entire villa (up to 15 guests), plus a ₹2,500 service fee. This includes exclusive access to the pool, kitchen, and all amenities.",
  cost: "The stay costs ₹15,000 per night + ₹2,500 service fee for the whole property.",
  food: "You can bring your own food or use our fully equipped kitchen. We can also connect you with local catering services for events.",
  kitchen: "Yes! We have a modern, fully equipped kitchen with a stove, fridge, microwave, and cookware available for your use.",
  pool: "Yes, we have a beautiful private swimming pool that is exclusively yours during the stay.",
  location: "We are located in Koheda(V), R.R. District, Telangana – right beside Anjali Film Studios. It's a peaceful spot just 10 mins from Ramoji Film City.",
  capacity: "The villa has 5 premium bedrooms and comfortably sleeps 10-15 guests overnight. For day events, we can host significantly more people.",
  guests: "Overnight stay capacity is 10-15 guests. For events/parties, please contact us for capacity details.",
  checkin: "Standard Check-in: 2:00 PM | Check-out: 11:00 AM. Flexible timings may be available upon request.",
  time: "Check-in is at 2:00 PM and Check-out is at 11:00 AM.",
  amenities: "Enjoy our private pool, fire camp, open lawn, indoor games, 5 AC bedrooms, spacious hall, and kitchen.",
  contact: "You can call us directly at +91 8106935999 or email ecogen9999@gmail.com.",
  wedding: "EcoGen is a perfect intimate wedding venue! With our open lawn and elegant villa, we host beautiful ceremonies. Would you like a callback to discuss packages?",
  events: "We host weddings, corporate retreats, birthday parties, and shoots. Let us know what you're planning!",
  photoshoot: "Yes! Our aesthetic interiors and lush outdoor spaces are very popular for pre-wedding and lifestyle photoshoots.",
  alcohol: "We allow alcohol consumption responsibly within the premises. Please ensure local laws and decorum are maintained.",
  pet: "We are pet-friendly! Please let us know in advance if you are bringing furry friends.",
  cancellation: "For cancellation policies, please contact our support team directly at +91 8106935999."
};

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      type: 'bot', 
      text: "Hello! Welcome to EcoGen Retreat. How can I help you plan your getaway?",
      options: ["💰 Pricing", "🏊 Amenities", "📅 Check Availability", "📞 Request Call Back"] 
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [leadStep, setLeadStep] = useState<'none' | 'name' | 'phone'>('none');
  const [leadData, setLeadData] = useState<LeadData>({ name: '', phone: '', query: '' });
  const [isSending, setIsSending] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSend = async (text: string = inputText) => {
    if (!text.trim()) return;

    // Add User Message
    const userMsg: Message = { id: Date.now(), type: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputText("");

    // Simulate Bot Thinking
    setTimeout(() => {
      processResponse(text);
    }, 600);
  };

  const processResponse = async (input: string) => {
    const lowerInput = input.toLowerCase();

    // CANCEL FLOW
    if (lowerInput === 'cancel' || lowerInput === 'stop') {
      setLeadStep('none');
      addBotMessage("Okay, let me know if you have other questions!", ["🏊 Amenities", "💰 Pricing"]);
      return;
    }

    // LEAD CAPTURE FLOW
    if (leadStep === 'name') {
      setLeadData(prev => ({ ...prev, name: input }));
      setLeadStep('phone');
      addBotMessage("Great! Please share your 10-digit phone number so we can reach you.");
      return;
    }

    if (leadStep === 'phone') {
      // Basic validation
      const phoneClean = input.replace(/\D/g, '');
      if (phoneClean.length < 10) {
        addBotMessage("That number seems a bit short. Please enter a valid 10-digit mobile number.");
        return;
      }
      setLeadData(prev => ({ ...prev, phone: input }));
      setLeadStep('none');
      await submitLead(leadData.name, input);
      return;
    }

    // TRIGGER LEAD CAPTURE
    if (lowerInput.includes("call") || lowerInput.includes("talk") || lowerInput.includes("speak") || lowerInput === "📞 request call back") {
      setLeadStep('name');
      addBotMessage("I'd be happy to arrange a callback. What is your name?");
      return;
    }

    if (lowerInput.includes("book") || lowerInput.includes("reserve") || lowerInput === "📅 check availability") {
       addBotMessage("You can view live availability and book your stay directly here:", ["Book Now"]);
       return;
    }

    // KEYWORD MATCHING
    let foundAnswer = null;
    for (const key in FAQ_KEYWORDS) {
      if (lowerInput.includes(key)) {
        foundAnswer = FAQ_KEYWORDS[key];
        break;
      }
    }

    if (foundAnswer) {
      addBotMessage(foundAnswer);
    } else {
      addBotMessage("I'm not quite sure about that. Would you like to speak to our team?", ["📞 Request Call Back", "🏊 Amenities", "💰 Pricing"]);
    }
  };

  const addBotMessage = (text: string, options?: string[]) => {
    setMessages(prev => [...prev, { id: Date.now(), type: 'bot', text, options }]);
  };

  const handleOptionClick = (option: string) => {
    if (option === "🔗 Go to Booking Page" || option === "Book Now") {
      window.location.hash = "#/booking";
      return;
    }
    handleSend(option);
  };

  const submitLead = async (name: string, phone: string) => {
    setIsSending(true);
    addBotMessage("Connecting to our server...");
    
    try {
      const payload = {
        action: 'contact',
        name: name,
        email: 'chatbot_lead@ecogen.com', 
        phone: phone,
        subject: 'Chatbot Lead Capture',
        message: 'User requested a callback via Chatbot conversation.'
      };

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload)
      });

      addBotMessage("✅ Received! We'll call you shortly.");
      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: "Anything else on your mind?", options: ["🏊 Amenities", "💰 Pricing", "📷 Photoshoot"] }]);
    } catch (error) {
      addBotMessage("⚠️ Network error. Please call us at +91 8106935999.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={toggleChat}
        className={`fixed bottom-6 right-6 z-[60] bg-forest text-white p-4 rounded-full shadow-2xl hover:bg-gold transition-all duration-300 hover:scale-110 flex items-center justify-center group ${isOpen ? 'opacity-0 pointer-events-none scale-0' : 'opacity-100 scale-100'}`}
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full animate-pulse"></span>
        <div className="absolute right-full mr-4 bg-white text-forest px-4 py-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-sm font-bold pointer-events-none origin-right transform scale-95 group-hover:scale-100">
          Chat with us!
        </div>
      </button>

      {/* Chat Window */}
      <div className={`fixed bottom-4 right-4 z-[60] w-[95vw] sm:w-[380px] bg-white rounded-[2rem] shadow-2xl overflow-hidden transition-all duration-500 origin-bottom-right flex flex-col border border-gray-100 ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-12 pointer-events-none'}`} style={{ maxHeight: '600px', height: '80vh' }}>
        
        {/* Header */}
        <div className="bg-forest p-5 flex justify-between items-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-forest to-[#1a2e25]"></div>
          <div className="relative flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/20">
                <Sparkles className="w-5 h-5 text-gold" />
             </div>
             <div>
                <h3 className="font-bold font-serif italic text-lg tracking-wide">EcoGen Concierge</h3>
                <p className="text-[10px] uppercase tracking-widest opacity-80 flex items-center gap-1.5 font-medium"><span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Always Active</p>
             </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="relative hover:bg-white/10 p-2 rounded-full transition"><Minimize2 className="w-5 h-5" /></button>
        </div>

        {/* Messages Area */}
        <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-sand/20 scrollbar-hide">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 fade-in duration-300`}>
              <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-[15px] leading-relaxed font-medium ${
                msg.type === 'user' 
                  ? 'bg-forest text-white rounded-tr-none' 
                  : 'bg-white text-charcoal border border-gray-100 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {messages.length > 0 && messages[messages.length - 1].options && (
            <div className="flex flex-wrap gap-2 mt-2 ml-1 animate-in fade-in duration-500 delay-150">
              {messages[messages.length - 1].options!.map((opt, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleOptionClick(opt)}
                  className="bg-white border border-gold/40 text-forestDeep text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl hover:bg-gold hover:text-white transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
          {isSending && (
            <div className="flex justify-start animate-in fade-in">
               <div className="bg-white p-3 px-4 rounded-2xl rounded-tl-none border border-gray-100 flex items-center gap-3 text-sm text-gray-500 shadow-sm">
                  <Loader2 className="w-4 h-4 animate-spin text-gold" /> 
                  <span className="text-xs font-bold uppercase tracking-wider">Processing...</span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100">
           <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2 relative"
           >
             <input 
               type="text" 
               className="flex-grow bg-sand/30 border border-transparent rounded-2xl px-5 py-3.5 focus:border-gold/30 focus:bg-white focus:ring-4 focus:ring-gold/10 outline-none text-charcoal font-medium placeholder:text-gray-400 transition-all text-sm"
               placeholder={leadStep === 'name' ? "Enter your name..." : leadStep === 'phone' ? "Enter phone number..." : "Ask us anything..."}
               value={inputText}
               onChange={(e) => setInputText(e.target.value)}
             />
             <button 
               type="submit" 
               disabled={!inputText.trim() || isSending}
               className="w-12 h-12 bg-forest text-white rounded-2xl flex items-center justify-center hover:bg-gold transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg active:scale-95"
             >
               <Send className="w-5 h-5 ml-0.5" />
             </button>
           </form>
           <div className="text-center mt-2">
             <span className="text-[9px] text-gray-300 uppercase tracking-widest font-black">Powered by EcoGen</span>
           </div>
        </div>
      </div>
    </>
  );
};

export default Chatbot;