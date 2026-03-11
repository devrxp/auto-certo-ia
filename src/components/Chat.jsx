import { AssistantRuntimeProvider, useLocalRuntime } from "@assistant-ui/react";
import { Thread, makeMarkdownText } from "@assistant-ui/react-ui";
import { useMemo, useState, useEffect } from "react";
import "@assistant-ui/react-ui/styles/index.css";
import "@assistant-ui/react-markdown/styles/dot.css";
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

// Markdown Renderer turbinado com Zoom nas imagens e correçao do DOM Nesting
const MarkdownText = makeMarkdownText({
  components: {
    // Resolve: "In HTML, <div> cannot be a descendant of <p>"
    // Omitimos a prop 'node' (injetada pelo react-markdown) para não poluir o DOM.
    p: ({ node, ...props }) => <div className="mb-4 leading-relaxed text-gray-700 my-1 font-medium" {...props} />,
    
    // Omitimos o 'node' também na img para o zoom funcionar sem quebrar a referência do Ref do Zoom
    img: ({ node, src, alt, ...props }) => (
      <span className="block my-5">
        <Zoom zoomMargin={20}>
          <img 
            src={src} 
            alt={alt || "Imagem de Automóvel"}
            className="rounded-xl shadow-md border border-gray-200 hover:ring-2 hover:ring-blue-400 cursor-zoom-in transition-all object-cover max-w-[90vw] md:max-w-[400px] max-h-[300px]"
            loading="lazy"
            {...props} 
          />
        </Zoom>
      </span>
    ),
  }
});

// Import the ready-to-use message components from assistant-ui
import { AssistantMessage, UserMessage } from '@assistant-ui/react-ui';

// Sub-componentes Customizados Decorativos
const MyAssistantMessage = () => {
  return (
    <div className="relative mb-6">
      <div className="flex gap-3 mt-4 mb-1 pl-1 items-center">
         <div className="font-bold text-sm text-gray-900 flex items-center gap-2">
           Bia 
           <span className="text-[10px] bg-blue-100/80 text-blue-700 font-bold px-2 py-0.5 rounded-full ring-1 ring-blue-500/20 uppercase tracking-widest shadow-sm">NeoDrive 🤖</span>
         </div>
      </div>
      <div className="pl-2">
         <AssistantMessage />
      </div>
    </div>
  );
};

const MyUserMessage = () => {
  return (
     <div className="relative mb-6 flex flex-col items-end">
      <div className="flex gap-2 mt-4 mb-2 pr-2 items-center flex-row-reverse">
         <div className="w-8 h-8 flex items-center justify-center bg-gray-200 text-gray-500 rounded-full shadow-sm ring-1 ring-gray-300/50">
           👤
         </div>
         <div className="font-semibold text-sm text-gray-700">Você</div>
      </div>
      <div className="pr-2 w-full flex justify-end">
         <UserMessage />
      </div>
    </div>
  );
};

// Avatar Customizado da IA
const AssistantAvatar = () => (
  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-sm text-sm shrink-0">
    🤖
  </div>
);

// Notícias de Mercado do Lado Direito
// Notícias de Mercado do Lado Direito
const NEWS_ITEMS = [
  {
    tag: "MERCADO AQUECIDO",
    title: "Vendas no Brasil Crescem 15%",
    content: "O Brasil registrou o maior aumento mundial na venda de veículos novos em 2024 com 15% de salto. Em 2025, o crescimento se mantém contínuo impulsionado por plataformas digitais e IA.",
    tagColor: "bg-blue-50 text-blue-700 ring-blue-500/30",
    blobColor: "bg-blue-200"
  },
  {
    tag: "TENDÊNCIAS",
    title: "Adoção de IA atinge 42%",
    content: "Pequenas e grandes concessionárias brasileiras já utilizam inteligência artificial. Cerca de 600 mil anúncios automotivos são monitorados diariamente para ditar o mercado.",
    tagColor: "bg-indigo-50 text-indigo-700 ring-indigo-500/30",
    blobColor: "bg-indigo-200"
  },
  {
    tag: "GESTÃO",
    title: "O Padrão Ouro das Franquias",
    content: "Redes consolidadas como a Vaapty agora exigem IA operando dentro do CRM para automatizar suporte e centralizar a gestão de dados das dezenas de concessionárias franqueadas.",
    tagColor: "bg-emerald-50 text-emerald-700 ring-emerald-500/30",
    blobColor: "bg-emerald-200"
  },
  {
    tag: "INOVAÇÃO",
    title: "Vendas e CRM no Piloto Automático",
    content: "As IAs já avaliam as condições de um carro usado apenas enviando fotos. O diagnóstico automatizado poupa tempo de mecânicos e gera orçamentos justos nos primeiros contatos.",
    tagColor: "bg-purple-50 text-purple-700 ring-purple-500/30",
    blobColor: "bg-purple-200"
  },
  {
    tag: "VANTAGEM",
    title: "Mais Lucro, Menos Gargalos",
    content: "A principal vantagem competitiva da IA atual é filtrar contatos na web, separando curiosos de reais compradores antes mesmo do vendedor humano tocar na conversa pelo WhatsApp.",
    tagColor: "bg-rose-50 text-rose-700 ring-rose-500/30",
    blobColor: "bg-rose-200"
  },
  {
    tag: "O FUTURO",
    title: "60% com Integração Smart",
    content: "Neste ano de 2025, inovações com Realidade Aumentada (AR) estão agilizando oficinas, e projeta-se que nos próximos 5 anos, mais da metade dos carros terão uma IA própria acoplada.",
    tagColor: "bg-cyan-50 text-cyan-700 ring-cyan-500/30",
    blobColor: "bg-cyan-200"
  }
];

function NewsPanel() {
  const [currentNews, setCurrentNews] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentNews((prev) => (prev + 1) % NEWS_ITEMS.length);
    }, 8000); // Rota a cada 8 segundos
    return () => clearInterval(timer);
  }, []);

  const news = NEWS_ITEMS[currentNews];

  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] relative overflow-hidden flex flex-col transition-all min-h-[420px] group flex-1">
      {/* Elementos Decorativos de Fundo */}
      <div className="absolute -right-20 -top-20 w-56 h-56 bg-slate-50 rounded-full blur-3xl opacity-70 group-hover:opacity-100 transition-opacity duration-700"></div>
      <div className={`absolute -left-10 bottom-0 w-48 h-48 ${news.blobColor} rounded-full blur-3xl opacity-[0.25] transition-colors duration-700`}></div>
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Cabeçalho do Card */}
        <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H15"></path></svg>
            </div>
            <div>
              <h3 className="font-extrabold text-[15px] text-gray-900 uppercase tracking-widest leading-none">Radar IA</h3>
              <p className="text-[11px] text-gray-500 font-bold mt-1.5 uppercase tracking-wide">Atualizações do Mercado</p>
            </div>
          </div>
          <span className="flex h-3 w-3 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
          </span>
        </div>
        
        {/* Conteúdo da Notícia */}
        <div className="flex-1 flex flex-col justify-center min-h-[180px]">
          <span className={`inline-block px-3.5 py-1 ${news.tagColor} ring-1 ring-inset text-[11px] font-extrabold rounded-full w-max mb-5 uppercase tracking-widest shadow-sm transition-colors duration-500`}>
            {news.tag}
          </span>
          <h4 className="font-extrabold text-gray-900 mb-4 text-[22px] leading-snug tracking-tight">
            {news.title}
          </h4>
          <p className="text-gray-600 text-[15px] leading-relaxed whitespace-pre-wrap font-medium">
            {news.content}
          </p>
        </div>

        {/* Rodapé do Card (Navegação) */}
        <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
          <div className="flex gap-2">
            {NEWS_ITEMS.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentNews(idx)}
                className={`h-2 rounded-full transition-all duration-500 ${idx === currentNews ? 'w-8 bg-blue-600' : 'w-2.5 bg-gray-200 hover:bg-gray-300'}`}
                aria-label={`Ir para notícia ${idx + 1}`}
              />
            ))}
          </div>
          <a href="#" className="text-[11px] font-extrabold text-blue-600 hover:text-blue-800 transition-colors uppercase tracking-widest flex items-center gap-1.5">
            Fontes <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </a>
        </div>
      </div>
    </div>
  );
}



const WEBHOOK_URL = 'https://webhook.digitalautomation.com.br/webhook/6a6f24bb-355b-4207-b61a-69905ccb4a7d/chat';

function getSessionId() {
  const key = 'ac_session_id';
  let id = sessionStorage.getItem(key);
  if (!id) { 
    id = 'ac-' + Math.random().toString(36).slice(2) + Date.now().toString(36); 
    sessionStorage.setItem(key, id); 
  }
  return id;
}

const SESSION_ID = getSessionId();

export default function Chat({ onLogout }) {
  // Configurando runtime local com webhooks customizados!
  const runtime = useLocalRuntime(useMemo(() => {
    return {
      async *run({ messages }) {
        const lastMessage = messages[messages.length - 1];
        let chatInput = "";
        
        // Extrair texto formatado de dentro do content array
        for (const part of lastMessage.content) {
          if (part.type === "text") {
            chatInput += part.text;
          }
        }

        if (!chatInput.trim()) return { content: [] };
        
        try {
          const res = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chatInput: chatInput.trim(), sessionId: SESSION_ID }),
          });

          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();

          let reply = '';
          if (Array.isArray(data)) {
            reply = data[0]?.output ?? data[0]?.message ?? data[0]?.text ?? JSON.stringify(data[0]);
          } else {
            reply = data.output ?? data.message ?? data.text ?? data.response ?? (typeof data === 'string' ? data : JSON.stringify(data));
          }

          // Converte links brutos de imagem para Markdown dinamicamente caso o bot esqueça a tag
          const IMAGE_REGEX = /(?<!\()(https?:\/\/[^\s]+?\.(?:jpg|jpeg|png|webp|avif|gif)(?:\?[^\s]*)?)(?!\))/gi;
          reply = reply.replace(IMAGE_REGEX, '![]($1)');

          let currentReply = "";
          // Acelerar um pouco para a demonstração ser fluida: joga blocos sequenciais
          for (let i = 0; i < reply.length; i += 2) {
            currentReply += reply.slice(i, i + 2);
            yield { 
               content: [{ type: "text", text: currentReply }] 
            };
            // micro-pausa de 12ms para o visual "typing humano"
            await new Promise(r => setTimeout(r, 12));
          }
        } catch(err) {
           console.error("Assistant Hook Error:", err);
           yield { content: [{ type: "text", text: "Desculpe, tive um problema de conexão com a IA. Tente novamente! 😅" }] };
        }
      }
    };
  }, []));

  return (
    <div className="h-screen w-full flex flex-col bg-slate-50/50 overflow-hidden font-sans">
      
      {/* Header Estilizado AutoCerto */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm relative z-10 w-full shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg text-2xl">
            🤖
          </div>
          <div>
            <h2 className="text-gray-900 font-extrabold text-lg leading-tight tracking-tight">AutoCerto AI</h2>
            <p className="text-sm text-green-500 font-medium flex items-center gap-1.5 mt-0.5">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
              Bia Operacional
            </p>
          </div>
        </div>
        <button 
          onClick={onLogout} 
          className="px-5 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-xl text-sm font-semibold transition-all shadow-sm flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Encerrar Sessão
        </button>
      </div>

      {/* Grid Principal - 2 Colunas (Chat na esquerda, Cockpit na Direita) */}
      <div className="flex-1 w-full max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-6 lg:gap-8 overflow-hidden min-h-0">
        
        {/* Coluna Esquerda: CHAT */}
        <div className="flex-[2] bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col overflow-hidden relative min-h-0">
           <AssistantRuntimeProvider runtime={runtime}>
             <Thread 
                welcome={{ 
                  message: "# Bem-vindo ao Sistema AutoCerto 👋\n\nSou a **Bia**, assistente de inteligência artificial de concessionárias automotivas.\n\nComo posso acelerar suas negociações ou ajudar com seus fluxos de atendimento ou simulações financeiras hoje?"
                }}
                assistantMessage={{ components: { Text: MarkdownText, Avatar: AssistantAvatar } }} 
             />
           </AssistantRuntimeProvider>
        </div>

        {/* Coluna Direita: PAINEL DE NOTÍCIAS */}
        <div className="hidden lg:flex flex-col flex-1 max-w-[480px] gap-6 overflow-y-auto no-scrollbar pb-6 pr-2">
           <NewsPanel />
           
           {/* Card Especial: Insight de Mercado */}
           <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-8 shadow-lg shadow-blue-500/20 text-white flex flex-col relative overflow-hidden shrink-0">
               {/* Decorações do insight */}
               <div className="absolute right-0 top-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
               <div className="absolute left-0 bottom-0 w-24 h-24 bg-blue-400/30 rounded-full blur-2xl -ml-10 -mb-10"></div>
               
               <h3 className="relative font-extrabold text-white pb-4 mb-4 border-b border-blue-500/30 flex items-center gap-3 text-lg">
                  <svg className="w-7 h-7 text-blue-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  Visão de Especialistas
               </h3>
               
               <p className="relative text-blue-50 font-medium leading-relaxed text-[16px]">
                  "Empresas que integram inteligência artificial nas vendas alcançam <strong className="text-white bg-blue-500/20 px-1 py-0.5 rounded">taxas de conversão até 3x mais altas</strong>, automatizando agendamentos e enviando cotações num piscar de olhos."
               </p>
           </div>
        </div>
      </div>
    </div>
  );
}
