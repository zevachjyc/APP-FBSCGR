import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, Sparkles, Loader2, Info } from 'lucide-react';
import { analyzeProcessData } from '../services/geminiService';
import { Message } from '../types';
import ReactMarkdown from 'react-markdown';

export default function AssistantIA() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hola, soy el Asistente de IA del Fondo de Bienestar Social. ¿En qué proceso administrativo o misional puedo apoyarte hoy?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await analyzeProcessData(input);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Hubo un error al procesar tu solicitud.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full max-w-4xl mx-auto p-8"
      id="assistant-ia-container"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl text-white">
              <Bot size={28} />
            </div>
            SIA Assistant
          </h2>
          <p className="text-slate-500 mt-1">IA Generativa para procesos del Fondo de Bienestar Social.</p>
        </div>
        <div className="bg-slate-100 p-4 rounded-2xl max-w-sm flex gap-3">
          <Info size={18} className="text-blue-600 shrink-0" />
          <p className="text-[10px] text-slate-600 italic">
            Este modelo analiza datos misionales, normativas de CGR y políticas de Cero Papel para brindarte recomendaciones eficientes.
          </p>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 p-8 overflow-y-auto mb-6 space-y-6"
      >
        <AnimatePresence>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                m.role === 'user' ? 'bg-slate-900 text-white' : 'bg-blue-600 text-white'
              }`}>
                {m.role === 'user' ? <User size={18} /> : <Sparkles size={18} />}
              </div>
              <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
                m.role === 'user' 
                  ? 'bg-slate-900 text-slate-100 rounded-tr-none' 
                  : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
              }`}>
                <div className="text-sm prose prose-slate">
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center animate-pulse">
                <Loader2 size={18} className="animate-spin" />
             </div>
             <div className="bg-white p-4 rounded-2xl border border-slate-100">
               <p className="text-xs text-slate-400 font-medium italic">Analizando normativa y datos...</p>
             </div>
          </div>
        )}
      </div>

      <div className="relative group">
        <input 
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Pregunta sobre créditos, bienestar o normativa de CGR..."
          className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 pr-16 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 transition-all"
        />
        <button 
          id="send-button"
          onClick={handleSend}
          className="absolute right-3 top-2.5 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-md"
        >
          <Send size={20} />
        </button>
      </div>
    </motion.div>
  );
}
