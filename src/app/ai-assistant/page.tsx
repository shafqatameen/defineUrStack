"use client";

import React, { useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { useBuilderStore } from "@/modules/builder/store";
import { Send, Bot, User, CheckCircle2, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default function AIAssistantPage() {
  const setStack = useBuilderStore((state) => state.setStack);

  const [localInput, setLocalInput] = React.useState("");

  const { messages, sendMessage, status } = useChat({
    api: "/api/chat",

    onToolCall: async ({ toolCall }) => {
      if (toolCall.toolName === 'applyStack') {
        const { frontend, backend, database, orm } = toolCall.args as any;
        // Dispatch to global store
        await setStack('frontend', frontend.toLowerCase());
        await setStack('backend', backend.toLowerCase());
        await setStack('database', database.toLowerCase());
        await setStack('orm', orm.toLowerCase());
        
        return "Stack applied successfully to the visual builder!";
      }
    }
  });

  const isLoading = status === 'submitted' || status === 'streaming';

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="container mx-auto py-10 px-4 max-w-4xl h-[calc(100vh-2rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
          <Bot className="w-8 h-8 text-primary" />
          AI Stack Recommender
        </h1>
        <p className="text-muted-foreground mt-2">
          Describe your project idea, and our AI Architect will recommend the perfect stack and auto-configure your visual builder.
        </p>
      </div>

      {/* Chat Area */}
      <Card className="flex-1 bg-white border border-border shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col overflow-hidden rounded-2xl">
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-neutral-200 scrollbar-track-transparent">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Bot className="w-8 h-8 text-primary" />
              </div>
              <p className="text-xl font-bold text-foreground">Hello! What are we building today?</p>
              <p className="text-sm text-muted-foreground mt-2">E.g., "I want to build a social media app for pets"</p>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex gap-4 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
              )}
              
              <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-neutral-50 border border-neutral-100 text-foreground'}`}>
                {m.content}
                
                {m.toolInvocations?.map((toolInvocation) => {
                  if (toolInvocation.toolName === 'applyStack' && toolInvocation.state === 'result') {
                    const args = toolInvocation.args as any;
                    return (
                      <div key={toolInvocation.toolCallId} className="mt-4 p-4 rounded-xl bg-primary/10 border border-primary/30 flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-primary font-bold">
                          <CheckCircle2 className="w-5 h-5" />
                          Stack Configured Successfully!
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm text-neutral-300">
                          <div><span className="text-neutral-500">Frontend:</span> {args.frontend}</div>
                          <div><span className="text-neutral-500">Backend:</span> {args.backend}</div>
                          <div><span className="text-neutral-500">Database:</span> {args.database}</div>
                          <div><span className="text-neutral-500">ORM:</span> {args.orm}</div>
                        </div>
                        <Link href="/builder" className="inline-flex items-center justify-center mt-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-semibold transition-colors w-fit">
                          View in Builder <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </div>
                    )
                  }
                  return null;
                })}
              </div>

              {m.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-neutral-600" />
                </div>
              )}
            </div>
          ))}
          {isLoading && messages[messages.length - 1]?.role !== 'assistant' && (
            <div className="flex gap-4 justify-start">
               <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-primary animate-pulse" />
                </div>
                <div className="bg-neutral-50 border border-neutral-100 rounded-2xl p-4 text-muted-foreground shadow-sm">
                  Thinking...
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border bg-neutral-50/50">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (!localInput.trim() || isLoading) return;
              sendMessage({ role: 'user', content: localInput });
              setLocalInput("");
            }} 
            className="flex gap-3"
          >
            <input
              type="text"
              value={localInput}
              onChange={(e) => setLocalInput(e.target.value)}
              placeholder="Describe your app idea..."
              className="flex-1 bg-white border border-neutral-200 text-foreground rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <button
              type="submit"
              disabled={isLoading || !localInput.trim()}
              className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl px-4 py-3 transition-colors flex items-center justify-center"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </Card>
    </div>
  );
}
