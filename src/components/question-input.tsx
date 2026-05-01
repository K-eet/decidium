"use client";

import { useState } from "react";

interface QuestionInputProps {
  onSubmit?: (question: string) => void;
}

export default function QuestionInput({ onSubmit }: QuestionInputProps) {
  const [question, setQuestion] = useState("");
  const [mode, setMode] = useState<"blind" | "aware">("blind");

  function handleSubmit() {
    if (onSubmit && question.trim()) {
      onSubmit(question.trim());
    }
  }

  return (
    <>
      <div className="border border-ink mb-5">
        <div className="bg-ink text-paper px-3 py-1.5 text-[10px] uppercase tracking-widest font-bold font-body">
          Your question
        </div>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full bg-transparent border-none px-3.5 py-4 font-display italic text-xl text-ink resize-none outline-none min-h-[88px] leading-relaxed placeholder:text-ink-faint"
          placeholder="What should I consider before accepting a job offer abroad?"
        />
        <div className="border-t border-rule px-3 py-2 flex gap-4 items-center">
          <button className="text-[10px] uppercase tracking-widest text-ink-dim hover:text-ink underline underline-offset-2 font-body transition-colors duration-150">
            + Attachments
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6 pb-4 border-b border-rule">
        <div className="flex items-center gap-4">
          <span className="text-[10px] uppercase tracking-widest text-ink-dim font-body">Mode</span>
          <div className="flex border border-ink">
            <button
              onClick={() => setMode("blind")}
              className={`px-3.5 py-1.5 text-[10px] uppercase tracking-widest font-mono transition-colors duration-150 ${
                mode === "blind"
                  ? "bg-ink text-paper"
                  : "bg-transparent text-ink-dim hover:text-ink"
              }`}
            >
              Blind
            </button>
            <button
              onClick={() => setMode("aware")}
              className={`px-3.5 py-1.5 text-[10px] uppercase tracking-widest font-mono transition-colors duration-150 ${
                mode === "aware"
                  ? "bg-ink text-paper"
                  : "bg-transparent text-ink-dim hover:text-ink"
              }`}
            >
              Aware
            </button>
          </div>
        </div>
        <button
          onClick={handleSubmit}
          className="font-display italic text-sm font-bold bg-ink text-paper px-7 py-2.5 hover:opacity-85 transition-opacity duration-150"
        >
          Consult the council →
        </button>
      </div>
    </>
  );
}
