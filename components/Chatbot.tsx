import React, { useState, useEffect, useRef } from 'react';
import { X, Send, MessageSquare, Sparkles } from 'lucide-react';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}

const INITIAL_SUGGESTIONS = [
    "Gdje je moja narudžba?",
    "Koja je politika povrata?",
    "Dostavljate li međunarodno?",
    "Koji su sastojci proizvoda?"
];

export const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showLauncher, setShowLauncher] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Pozdrav. Ja sam Maison digitalni asistent. Kako vam mogu pomoći na vašem putovanju danas?",
            sender: 'bot',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    // Handle Scroll Activation
    useEffect(() => {
        const handleScroll = () => {
            // Activate after scrolling past Hero (approx 800px or window height)
            if (window.scrollY > window.innerHeight * 0.8) {
                setShowLauncher(true);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSendMessage = (text: string) => {
        if (!text.trim()) return;

        // User Message
        const newUserMsg: Message = {
            id: Date.now().toString(),
            text: text,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, newUserMsg]);
        setInputValue("");
        setIsTyping(true);

        // Simulate Bot Response
        setTimeout(() => {
            const botResponse = generateResponse(text);
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const generateResponse = (input: string): Message => {
        const lowerInput = input.toLowerCase();
        let responseText = "Hvala na upitu. Naš tim će vas kontaktirati uskoro za detaljnije informacije.";

        if (lowerInput.includes("narudžba") || lowerInput.includes("status") || lowerInput.includes("gdje")) {
            responseText = "Status vaše narudžbe možete provjeriti u sekciji 'Moj Račun' ili putem emaila koji ste primili prilikom potvrde.";
        } else if (lowerInput.includes("povrat") || lowerInput.includes("reklamacija")) {
            responseText = "Prihvaćamo povrat u roku od 30 dana od primitka, pod uvjetom da proizvod nije otvoren. Molimo kontaktirajte support@maison.com.";
        } else if (lowerInput.includes("dostava") || lowerInput.includes("međunarodno") || lowerInput.includes("šaljete")) {
            responseText = "Dostavljamo globalno. Za narudžbe iznad 200€ dostava je besplatna. Vrijeme isporuke je 2-5 radnih dana.";
        } else if (lowerInput.includes("sastojci") || lowerInput.includes("krema") || lowerInput.includes("zlato")) {
            responseText = "Naši proizvodi koriste 24-karatno koloidno zlato i rijetke alpske biljke za maksimalnu regeneraciju. Detaljan popis sastojaka dostupan je na stranici proizvoda.";
        }

        return {
            id: (Date.now() + 1).toString(),
            text: responseText,
            sender: 'bot',
            timestamp: new Date()
        };
    };

    const handleInputKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSendMessage(inputValue);
        }
    };

    if (!showLauncher) return null;

    return (
        <>
            {/* Launcher Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-6 right-6 z-[9990] w-14 h-14 rounded-full bg-maison-gold text-maison-charcoal flex items-center justify-center shadow-2xl hover:scale-105 hover:bg-[#FFF0D4] transition-all duration-300 border border-white/20 group hover:cursor-pointer"
                    aria-label="Open Support Chat"
                >
                    <MessageSquare className="w-6 h-6 group-hover:hidden" />
                    <Sparkles className="w-6 h-6 hidden group-hover:block animate-pulse" />

                    {/* Unread Indicator (Visual Flair) */}
                    <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#E6C68B] rounded-full animate-ping"></span>
                    <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#E6C68B] rounded-full"></span>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div
                    role="dialog"
                    aria-label="Support Chat"
                    className="fixed bottom-6 right-6 z-[9990] w-[350px] md:w-[380px] h-[600px] max-h-[80vh] bg-[#F9F7F5] shadow-2xl flex flex-col overflow-hidden border border-[#E6C68B]/30 animate-fade-in-up font-sans"
                >

                    {/* Header */}
                    <div className="bg-[#1C120F] p-5 flex justify-between items-center text-[#E6C68B] relative overflow-hidden">
                        {/* Header Background Decoration */}
                        <div className="absolute top-[-50%] right-[-10%] w-24 h-24 bg-[#D48C45]/20 rounded-full blur-xl pointer-events-none"></div>

                        <div className="flex items-center gap-3 relative z-10">
                            <div className="relative">
                                <div className="w-2.5 h-2.5 bg-[#D48C45] rounded-full animate-pulse"></div>
                                <div className="absolute inset-0 w-2.5 h-2.5 bg-[#D48C45] rounded-full animate-ping opacity-75"></div>
                            </div>
                            <div>
                                <h3 className="font-serif text-lg tracking-wide font-medium text-[#F7F2EA]">Maison Concierge</h3>
                                <p className="text-[10px] uppercase tracking-[0.2em] opacity-60">Uvijek Dostupan</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close Chat"
                            className="text-[#F7F2EA]/60 hover:text-[#F7F2EA] transition-colors p-1 hover:bg-white/10 rounded-full cursor-pointer relative z-10"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-5 bg-[#F9F7F5] scrollbar-thin scrollbar-thumb-[#E6C68B]/20 scrollbar-track-transparent">
                        <div className="space-y-4">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[85%] p-4 text-sm leading-relaxed shadow-sm ${msg.sender === 'user'
                                            ? 'bg-[#1C120F] text-[#F7F2EA]'
                                            : 'bg-white text-[#1C120F] border border-[#E6C68B]/10'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}

                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white border border-[#E6C68B]/10 p-4 shadow-sm flex gap-1.5 items-center">
                                        <span className="w-1.5 h-1.5 bg-[#9C7A48] rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                                        <span className="w-1.5 h-1.5 bg-[#9C7A48] rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></span>
                                        <span className="w-1.5 h-1.5 bg-[#9C7A48] rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggested Questions (only show if few messages to clean up UI) */}
                        {messages.length < 3 && !isTyping && (
                            <div className="mt-8">
                                <p className="text-[10px] uppercase tracking-widest text-[#A89F91] mb-3 text-center">Predloženo</p>
                                <div className="flex flex-col gap-2">
                                    {INITIAL_SUGGESTIONS.map((suggestion, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleSendMessage(suggestion)}
                                            className="text-left text-xs p-3 bg-white border border-[#E6C68B]/10 hover:border-[#E6C68B]/40 hover:bg-[#F7F2EA] text-[#1C120F] transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
                                        >
                                            {suggestion}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-[#E6C68B]/10">
                        <div className="relative flex items-center">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleInputKeyPress}
                                placeholder="Napišite poruku..."
                                className="w-full bg-[#F9F7F5] text-[#1C120F] text-sm placeholder-[#A89F91] py-3 pl-4 pr-12 border border-transparent focus:border-[#E6C68B] focus:outline-none transition-all"
                            />
                            <button
                                onClick={() => handleSendMessage(inputValue)}
                                disabled={!inputValue.trim()}
                                className="absolute right-2 p-2 bg-[#1C120F] text-[#E6C68B] hover:bg-[#D48C45] hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};


