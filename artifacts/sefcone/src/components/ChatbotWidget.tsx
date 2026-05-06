import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCreateOpenaiConversation, useGetOpenaiConversation } from "@workspace/api-client-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial",
      role: "assistant",
      content: "Hello! I'm the Sefcone AI Assistant. How can I help you with your security needs today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const createConversation = useCreateOpenaiConversation();
  
  // Use get conversation to fetch history if conversationId exists
  const { data: conversationData } = useGetOpenaiConversation(
    conversationId as number,
    { query: { enabled: !!conversationId } }
  );

  useEffect(() => {
    if (conversationData?.messages && conversationData.messages.length > 0) {
      // Merge initial message with loaded messages
      const loadedMessages = conversationData.messages.map(m => ({
        id: m.id.toString(),
        role: m.role as "user" | "assistant",
        content: m.content
      }));
      
      setMessages([
        {
          id: "initial",
          role: "assistant",
          content: "Hello! I'm the Sefcone AI Assistant. How can I help you with your security needs today?"
        },
        ...loadedMessages
      ]);
    }
  }, [conversationData]);

  useEffect(() => {
    if (isOpen && !conversationId && !createConversation.isPending && !createConversation.isSuccess) {
      createConversation.mutate(
        { data: { title: "Customer Chat" } },
        {
          onSuccess: (data) => {
            setConversationId(data.id);
          }
        }
      );
    }
  }, [isOpen, conversationId, createConversation.isPending, createConversation.isSuccess]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || !conversationId) return;

    const userMessage: Message = { id: Date.now().toString(), role: "user", content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    const assistantMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: assistantMsgId, role: "assistant", content: "" }]);

    try {
      const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
      const response = await fetch(`${BASE}/api/openai/conversations/${conversationId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: userMessage.content }),
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');
          
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const dataStr = line.replace('data: ', '').trim();
              if (!dataStr) continue;
              
              try {
                const data = JSON.parse(dataStr);
                if (data.done) {
                  setIsTyping(false);
                  break;
                }
                if (data.content) {
                  setMessages(prev => prev.map(m => 
                    m.id === assistantMsgId ? { ...m, content: m.content + data.content } : m
                  ));
                }
              } catch (e) {
                console.error("Error parsing SSE data", e);
              }
            }
          }
        }
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      setIsTyping(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <Button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105"
            data-testid="button-chat-open"
          >
            <MessageSquare size={24} />
          </Button>
        )}

        {isOpen && (
          <div className="bg-white rounded-lg shadow-2xl w-80 sm:w-96 h-[500px] flex flex-col border border-gray-200 overflow-hidden" data-testid="chat-panel">
            <div className="bg-primary text-white p-4 flex items-center justify-between">
              <h3 className="font-bold text-lg">Sefcone AI Assistant</h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-white/80 transition-colors"
                data-testid="button-chat-close"
              >
                <X size={20} />
              </button>
            </div>

            <ScrollArea className="flex-1 p-4 bg-gray-50" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg text-sm ${
                        msg.role === "user"
                          ? "bg-primary text-white rounded-br-none"
                          : "bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-gray-200 text-gray-800 p-3 rounded-lg rounded-bl-none shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="p-3 bg-white border-t border-gray-200">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 focus-visible:ring-primary"
                  data-testid="input-chat-message"
                  disabled={!conversationId}
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  className="bg-primary hover:bg-primary/90 shrink-0"
                  disabled={!input.trim() || isTyping || !conversationId}
                  data-testid="button-chat-send"
                >
                  <Send size={18} />
                </Button>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
