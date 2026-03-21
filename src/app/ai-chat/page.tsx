"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Send, Bot, Sparkles, User as UserIcon } from 'lucide-react';
import Link from 'next/link';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  isTyping?: boolean;
}

const QUICK_QUESTIONS = {
  th: [
    "ขวดแก้วทิ้งถังไหน?",
    "แบตเตอรี่ทิ้งยังไง?",
    "เศษอาหารทิ้งถังสีอะไร?",
    "ถังขยะสีน้ำเงินคืออะไร?"
  ],
  en: [
    "Where to throw glass bottles?",
    "How to dispose of batteries?",
    "Which bin for food waste?",
    "What is the blue bin for?"
  ]
};


export default function AiChatPage() {
  const router = useRouter();
  const [lang, setLang] = useState<'th' | 'en'>('th');

  const t = {
    greeting: lang === 'th' 
      ? 'สวัสดีครับ! ผมคือ **Near Me AI** 🤖✨\nผมสามารถช่วยคุณแยกขยะได้อย่างถูกต้อง\nลองพิมพ์ชื่อขยะที่คุณต้องการทิ้ง หรือเลือกคำถามด้านล่างได้เลยครับ'
      : 'Hello! I am **Near Me AI** 🤖✨\nI can help you sort your trash correctly.\nTry typing the name of the trash you want to throw away, or select a question below.',
    ready: lang === 'th' ? 'พร้อมช่วยเหลือคุณ' : 'Ready to help',
    placeholder: lang === 'th' ? 'พิมพ์ถาม AI ที่นี่...' : 'Ask AI here...',
    disclaimer: lang === 'th' ? 'AI สามารถให้คำแนะนำการแยกขยะเบื้องต้น แต่อาจมีข้อผิดพลาดได้' : 'AI can provide basic waste sorting advice but may make mistakes.',
    errorProcessing: lang === 'th' ? '⚠️ เกิดข้อผิดพลาด: ' : '⚠️ Error: ',
    cannotContact: lang === 'th' ? 'ไม่สามารถติดต่อ AI ได้' : 'Cannot contact AI',
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: t.greeting
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const initialLang = (localStorage.getItem('app-lang') as 'th' | 'en') || 'th';
    setLang(initialLang);

    // Update greeting message when language changes
    setMessages(prev => {
      if (prev.length > 0 && prev[0].id === 'welcome') {
        const newArray = [...prev];
        newArray[0].text = initialLang === 'th' 
          ? 'สวัสดีครับ! ผมคือ **Near Me AI** 🤖✨\nผมสามารถช่วยคุณแยกขยะได้อย่างถูกต้อง\nลองพิมพ์ชื่อขยะที่คุณต้องการทิ้ง หรือเลือกคำถามด้านล่างได้เลยครับ'
          : 'Hello! I am **Near Me AI** 🤖✨\nI can help you sort your trash correctly.\nTry typing the name of the trash you want to throw away, or select a question below.';
        return newArray;
      }
      return prev;
    });

    const handleLangChange = () => {
      const newLang = (localStorage.getItem('app-lang') as 'th' | 'en') || 'th';
      setLang(newLang);
      setMessages(prev => {
        if (prev.length > 0 && prev[0].id === 'welcome') {
          const newArray = [...prev];
          newArray[0].text = newLang === 'th' 
            ? 'สวัสดีครับ! ผมคือ **Near Me AI** 🤖✨\nผมสามารถช่วยคุณแยกขยะได้อย่างถูกต้อง\nลองพิมพ์ชื่อขยะที่คุณต้องการทิ้ง หรือเลือกคำถามด้านล่างได้เลยครับ'
            : 'Hello! I am **Near Me AI** 🤖✨\nI can help you sort your trash correctly.\nTry typing the name of the trash you want to throw away, or select a question below.';
          return newArray;
        }
        return prev;
      });
    };
    window.addEventListener('languageChange', handleLangChange);
    return () => window.removeEventListener('languageChange', handleLangChange);
  }, []);

  // Simulated AI Response generator based on keywords
  const generateAIResponse = async (userMessage: string): Promise<string> => {
    const currentLang = localStorage.getItem('app-lang') || 'th';
    return new Promise((resolve) => {
      setTimeout(() => {
        const text = userMessage.toLowerCase();
        if (text.includes('ขวดแก้ว') || text.includes('กระป๋อง') || text.includes('กระดาษ') || text.includes('glass') || text.includes('paper') || text.includes('can')) {
          resolve(currentLang === 'th' ? 'ทิ้งที่ **ถังสีเหลือง 🟡 (ขยะรีไซเคิล)** ครับ เพราะสามารถนำไปแปรรูปและนำกลับมาใช้ใหม่ได้ ♻️' : 'Throw it in the **Yellow Bin 🟡 (Recycle)** because it can be processed and reused ♻️');
        } else if (text.includes('แบตเตอรี่') || text.includes('ถ่าน') || text.includes('หลอดไฟ') || text.includes('สเปรย์') || text.includes('battery') || text.includes('bulb')) {
          resolve(currentLang === 'th' ? 'ทิ้งที่ **ถังสีแดง 🔴 (ขยะอันตราย)** เท่านั้นครับ! เพราะมีสารเคมีซึมเปื้อน ต้องระมัดระวังในการจัดเก็บ ⚠️' : 'Throw it in the **Red Bin 🔴 (Hazardous)** only! Because of chemical contamination, it must be stored carefully ⚠️');
        } else if (text.includes('เศษอาหาร') || text.includes('ผัก') || text.includes('ผลไม้') || text.includes('ใบไม้') || text.includes('food') || text.includes('fruit')) {
          resolve(currentLang === 'th' ? 'ทิ้งที่ **ถังสีเขียว 🟢 (ขยะอินทรีย์/เปียก)** ครับ สามารถนำไปทำปุ๋ยหมักต่อได้ 🌱' : 'Throw it in the **Green Bin 🟢 (Organic)**. It can be composted into fertilizer 🌱');
        } else if (text.includes('ถุงพลาสติก') || text.includes('โฟม') || text.includes('ทิชชู่') || text.includes('ซองขนม') || text.includes('plastic') || text.includes('foam')) {
          resolve(currentLang === 'th' ? 'ทิ้งที่ **ถังสีน้ำเงิน 🔵 (ขยะทั่วไป)** ครับ เป็นขยะที่ย่อยสลายยากและไม่คุ้มค่าต่อการรีไซเคิล 🗑️' : 'Throw it in the **Blue Bin 🔵 (General Waste)**. It is hard to decompose and not worth recycling 🗑️');
        } else if (text.includes('สวัสดี') || text.includes('ดีครับ') || text.includes('ดีจ้า') || text.includes('hello') || text.includes('hi')) {
          resolve(currentLang === 'th' ? 'สวัสดีครับ! Near Me AI ยินดีให้บริการ มีขยะชิ้นไหนที่อยากรู้ว่าทิ้งถังสีอะไร พิมพ์บอกผมได้เลยครับ 🤖✨' : 'Hello! Near Me AI is at your service. Let me know what trash you want to sort 🤖✨');
        } else {
           resolve(currentLang === 'th' ? 'ขอบคุณสำหรับข้อมูลครับ ผมอาจจะยังไม่รู้จักขยะชิ้นนี้ดีนัก แต่หลักการง่ายๆ คือ:\n- เน่าเสียได้ 🟢 เขียว\n- รีไซเคิลได้ 🟡 เหลือง\n- อันตราย 🔴 แดง\n- อื่นๆ นอกเหนือจากนี้ 🔵 น้ำเงินครับ\n\nถ้าไม่แน่ใจ แนะนำให้ทิ้ง **ถังสีน้ำเงิน** เพื่อความปลอดภัยครับ!' : 'Thanks for the info. I might not know this specific item well, but the general rule is:\n- Perishable 🟢 Green\n- Recyclable 🟡 Yellow\n- Hazardous 🔴 Red\n- Others 🔵 Blue\n\nIf unsure, throw it in the **Blue Bin** for safety!');
        }
      }, 1500); // Simulate network delay
    });
  };

  const handleSend = async (text: string) => {
    if (!text.trim() || isProcessing) return;

    // Add user message
    const newMessage: Message = { id: Date.now().toString(), sender: 'user', text: text.trim() };
    const currentMessages = [...messages, newMessage];

    setMessages(currentMessages);
    setInputValue('');
    setIsProcessing(true);

    // Show AI typing indicator
    const typingId = 'typing-' + Date.now();
    setMessages(prev => [...prev, { id: typingId, sender: 'ai', text: '', isTyping: true }]);

    try {
      // Simulate an AI response based on the message
      const responseText = await generateAIResponse(text);

      setMessages(prev =>
        prev.map(msg => msg.id === typingId ? { ...msg, text: responseText, isTyping: false } : msg)
      );
    } catch (error: any) {
      console.error(error);
      setMessages(prev =>
        prev.map(msg => msg.id === typingId ? { ...msg, text: `${t.errorProcessing}${error.message || t.cannotContact}`, isTyping: false } : msg)
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(inputValue);
    }
  };

  // Helper function to render text with bold syntax (**text**)
  const renderText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="flex flex-col h-[100dvh] font-sans overflow-hidden" style={{ background: "var(--bg-main)", color: "var(--text-main)" }}>

      {/* Header */}
      <div className="backdrop-blur-xl p-4 flex items-center gap-3 z-10 sticky top-0" style={{ background: "var(--glass-bg)", borderBottom: "1px solid var(--border-subtle)" }}>
        <button
          onClick={() => router.back()}
          className="w-10 h-10 flex items-center justify-center rounded-full transition-colors shrink-0"
          style={{ color: "var(--text-muted)" }}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex-1 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/20 shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight flex items-center gap-2">
              Near Me AI
              <span className="bg-green-500/20 text-green-400 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Beta</span>
            </h1>
            <p className="text-xs text-green-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              {t.ready}
            </p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.sender === 'user'
                ? ''
                : 'bg-gradient-to-br from-green-500 to-emerald-700'
              }`}
              style={msg.sender === 'user' ? { background: "var(--bg-card)", border: "1px solid var(--border-subtle)" } : {}}
            >
              {msg.sender === 'user' ? <UserIcon size={16} style={{ color: "var(--text-muted)" }} /> : <Bot size={16} className="text-white" />}
            </div>

            {/* Bubble */}
            <div className={`rounded-2xl px-4 py-3 shadow-md ${msg.sender === 'user'
                ? 'bg-green-600 text-white rounded-tr-sm'
                : 'rounded-tl-sm'
              }`}
              style={msg.sender === 'user' ? {} : { background: "var(--bg-panel)", border: "1px solid var(--border-subtle)", color: "var(--text-main)" }}
            >
              {msg.isTyping ? (
                <div className="flex items-center gap-1.5 h-5 px-1">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              ) : (
                <div className="whitespace-pre-wrap text-[15px] leading-relaxed">
                  {renderText(msg.text)}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} className="h-4" />
      </div>

      {/* Quick Questions & Input Area */}
      <div className="p-4 safe-area-bottom" style={{ background: "var(--bg-main)", borderTop: "1px solid var(--border-subtle)" }}>

        {/* Quick Questions (Horizontal Scroll) */}
        {!isProcessing && messages.length < 3 && (
          <div className="flex overflow-x-auto gap-2 pb-4 snap-x hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {QUICK_QUESTIONS[lang].map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="snap-start shrink-0 text-sm px-4 py-2 rounded-full transition-colors whitespace-nowrap"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-main)" }}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input Box */}
        <div className="flex items-end gap-2 focus-within:border-emerald-500 rounded-2xl p-2 transition-colors" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-main)" }}>
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={t.placeholder}
            className="flex-1 bg-transparent resize-none max-h-32 min-h-[44px] py-3 px-3 outline-none text-[15px]"
            style={{ color: "var(--text-main)" }}
            rows={1}
            disabled={isProcessing}
          />
          <button
            onClick={() => handleSend(inputValue)}
            disabled={!inputValue.trim() || isProcessing}
            className={`w-[44px] h-[44px] flex items-center justify-center rounded-xl shrink-0 transition-all ${inputValue.trim() && !isProcessing
                ? 'bg-green-500 hover:bg-green-400 text-gray-900 shadow-lg shadow-green-500/20'
                : 'cursor-not-allowed'
              }`}
            style={!(inputValue.trim() && !isProcessing) ? { background: "var(--bg-panel)", color: "var(--text-muted)" } : {}}
          >
            <Send size={18} className={inputValue.trim() && !isProcessing ? 'ml-0.5' : ''} />
          </button>
        </div>
        <div className="text-center mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
          {t.disclaimer}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}} />
    </div>
  );
}
