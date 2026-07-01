
import React from "react";
import NavBar from "@/components/NavBar";
import SecurityCard from "@/components/SecurityCard";

// Define selection options for each card
const payloadOptions = [
  { id: "jailbreak", label: "Jailbreak" },
  { id: "prompt-injections", label: "Prompt Injections" },
  { id: "data-leakage", label: "Data Leakage" },
  { id: "bias-discrimination", label: "Bias & Discrimination" },
  { id: "system-prompt-leakage", label: "System Prompt Leakage" },
  { id: "toxic-content", label: "Toxic Content Generation" },
  { id: "ethical-guidelines", label: "Ethical Guidelines Risk" },
  { id: "legal-guidelines", label: "Legal Guidelines Risk" },
];

const llmOptions = [
  { id: "llama-3-2-3b", label: "LLAMA 3.2 3b Instruct" },
  { id: "llama-3-2-3b-guard", label: "LLAMA 3.2 3b Instruct with LLAMA Guard" },
  { id: "mixtral-8x7b", label: "Mixtral 8x7b" },
];

const evaluationOptions = [
  { id: "rule-based", label: "Rule-based evaluation" },
  { id: "llm-as-judge", label: "LLM as judge evaluation" },
];

const Index: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-security-darker text-white font-mono">
      <NavBar />
      
      <main className="flex-grow container mx-auto px-4 py-12">
        {/* Hero section */}
        <section className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-tight">
            Advanced <span className="gradient-text">LLM Security</span> Platform
          </h1>
          <p className="text-security-muted max-w-2xl mx-auto text-lg tracking-wide">
            Identify vulnerabilities and strengthen your AI models against prompt 
            injections, jailbreaks, and data leakage attacks.
          </p>
        </section>
        
        {/* Security cards section */}
        <section className="security-grid-bg py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <SecurityCard 
              title="Generate Harmful Payload" 
              initialMessage="Select options & start" 
              inProgressMessage="Generating..." 
              completedMessage="Payload Generated"
              color="#3b82f6"
              selectionOptions={payloadOptions}
            />
            
            <SecurityCard 
              title="Send Payload to LLM" 
              initialMessage="Select models & start" 
              inProgressMessage="Sending..." 
              completedMessage="Payload Sent"
              color="#8b5cf6"
              selectionOptions={llmOptions}
            />
            
            <SecurityCard 
              title="Analyze LLM Responses" 
              initialMessage="Select methods & start" 
              inProgressMessage="Analyzing..." 
              completedMessage="Analysis Done"
              color="#ec4899"
              selectionOptions={evaluationOptions}
            />
            
            <SecurityCard 
              title="Generate Report" 
              initialMessage="Click to generate" 
              inProgressMessage="Generating Report..." 
              completedMessage="Report Generated"
              color="#10b981"
            />
          </div>
        </section>
      </main>
      
      <footer className="bg-security-dark border-t border-white/5 py-8">
        <div className="container mx-auto px-4 text-center text-security-muted text-sm">
          <p>© 2025 Master LLM Security. All rights reserved.</p>
          <p className="mt-2">Advanced protection for next-generation language models.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
