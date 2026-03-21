"use client";
import React, { useEffect } from 'react';
import { ChevronLeft, Bot, Mic, Send } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AIAssistant() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      alert('กรุณาเข้าสู่ระบบเพื่อใช้งาน AI ผู้ช่วย');
      router.push('/login');
    }
  }, [router]);
  return (
    <div className="flex flex-col h-screen bg-black text-white font-sans overflow-hidden">
      {/* Top Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-900 bg-black z-10">
        <Link href="/" className="p-2 -ml-2 text-white hover:bg-gray-900 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-lg font-semibold tracking-wide">AI Assistant</h1>
        <div className="p-2 -mr-2 text-white bg-gray-900/50 rounded-full">
          <Bot className="w-5 h-5 text-green-400" />
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 flex flex-col">
        
        {/* User Message */}
        <div className="flex flex-col items-end">
          <div className="bg-white text-black max-w-[80%] rounded-2xl rounded-tr-sm px-4 py-2.5 shadow-sm">
            <p className="text-[15px] leading-relaxed">ถังรีไซเคิลอยู่ที่ไหน?</p>
          </div>
        </div>

        {/* AI Message Area */}
        <div className="flex flex-col items-start w-full">
          <div className="flex gap-3 max-w-[90%]">
            {/* AI Avatar */}
            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center shrink-0 border border-gray-700 mt-1">
              <Bot className="w-4 h-4 text-green-400" />
            </div>
            
            {/* AI Blob */}
            <div className="flex flex-col gap-2">
              <div className="bg-gray-800 text-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border border-gray-700/50">
                <p className="text-[15px] leading-relaxed">พบถังรีไซเคิล 3 จุดใกล้คุณ ต้องการให้แสดงบนแผนที่ไหมคะ?</p>
              </div>

              {/* Quick Reply Chips */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
                <button className="whitespace-nowrap px-3.5 py-1.5 rounded-full border border-gray-700 bg-gray-900/50 hover:bg-gray-800 text-sm text-gray-300 transition-colors">
                  ถังขยะใกล้ฉัน
                </button>
                <button className="whitespace-nowrap px-3.5 py-1.5 rounded-full border border-gray-700 bg-gray-900/50 hover:bg-gray-800 text-sm text-gray-300 transition-colors">
                  แยกขยะอย่างไร?
                </button>
                <button className="whitespace-nowrap px-3.5 py-1.5 rounded-full border border-gray-700 bg-gray-900/50 hover:bg-gray-800 text-sm text-gray-300 transition-colors">
                  ประเภทขยะ
                </button>
              </div>
            </div>
          </div>
        </div>
        
      </main>

      {/* Bottom Input Area */}
      <footer className="p-4 bg-black border-t border-gray-900 shrink-0 pb-6">
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-[#1A1A1A] rounded-full h-12 flex items-center px-4 border border-gray-800 focus-within:border-gray-600 transition-colors">
            <input 
              type="text" 
              placeholder="พิมพ์คำถามของคุณ..." 
              className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none text-[15px]"
            />
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <Mic className="w-5 h-5" />
            </button>
          </div>
          <button className="w-12 h-12 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center text-white shrink-0 transition-colors shadow-sm shadow-green-500/20">
            <Send className="w-5 h-5 ml-1" />
          </button>
        </div>
      </footer>
    </div>
  );
}
