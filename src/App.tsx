/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Key, 
  ShieldCheck, 
  Code2, 
  Terminal, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  BookOpen,
  Copy,
  Check,
  ChevronRight,
  Monitor,
  Cpu,
  Globe,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

// --- Constants & Types ---

type Section = 'overview' | 'setup' | 'examples' | 'security';

interface CodeSnippet {
  language: string;
  icon: React.ReactNode;
  code: string;
}

const CODE_SNIPPETS: Record<string, CodeSnippet> = {
  python: {
    language: 'Python',
    icon: <Cpu className="w-4 h-4" />,
    code: `from google import genai

client = genai.Client(api_key="YOUR_API_KEY")

response = client.models.generate_content(
    model="gemini-3-flash-preview", 
    contents="Explain how AI works in a few words"
)
print(response.text)`
  },
  javascript: {
    language: 'JavaScript',
    icon: <Globe className="w-4 h-4" />,
    code: `import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "YOUR_API_KEY" });

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Explain how AI works in a few words",
  });
  console.log(response.text);
}

main();`
  },
  go: {
    language: 'Go',
    icon: <Terminal className="w-4 h-4" />,
    code: `package main

import (
    "context"
    "fmt"
    "log"
    "google.golang.org/genai"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, &genai.ClientConfig{
        APIKey:  "YOUR_API_KEY",
        Backend: genai.BackendGeminiAPI,
    })
    if err != nil {
        log.Fatal(err)
    }

    result, err := client.Models.GenerateContent(
        ctx,
        "gemini-3-flash-preview",
        genai.Text("Explain how AI works in a few words"),
        nil,
    )
    if err != nil {
        log.Fatal(err)
    }
    fmt.Println(result.Text())
}`
  },
  curl: {
    language: 'cURL / REST',
    icon: <Terminal className="w-4 h-4" />,
    code: `curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent" \\
  -H 'Content-Type: application/json' \\
  -H "x-goog-api-key: YOUR_API_KEY" \\
  -X POST \\
  -d '{
    "contents": [
      {
        "parts": [
          {
            "text": "Explain how AI works in a few words"
          }
        ]
      }
    ]
  }'`
  }
};

// --- Components ---

const SidebarItem = ({ 
  id, 
  label, 
  icon: Icon, 
  active, 
  onClick 
}: { 
  id: Section; 
  label: string; 
  icon: any; 
  active: boolean; 
  onClick: (id: Section) => void 
}) => (
  <button
    onClick={() => onClick(id)}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      active 
        ? 'bg-zinc-900 text-white shadow-lg shadow-zinc-900/20' 
        : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
    }`}
  >
    <Icon className="w-5 h-5" />
    <span className="font-medium text-sm tracking-tight">{label}</span>
    {active && (
      <motion.div 
        layoutId="active-pill"
        className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400"
      />
    )}
  </button>
);

const CodeBlock = ({ snippet }: { snippet: CodeSnippet }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative rounded-xl border border-zinc-200 bg-zinc-50 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-200 bg-white">
        <div className="flex items-center gap-2 text-zinc-600">
          {snippet.icon}
          <span className="text-xs font-mono font-medium uppercase tracking-wider">{snippet.language}</span>
        </div>
        <button 
          onClick={handleCopy}
          className="p-1.5 rounded-md hover:bg-zinc-100 text-zinc-400 hover:text-zinc-900 transition-colors"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm font-mono text-zinc-800 leading-relaxed">
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
};

const SecurityCard = ({ title, description, icon: Icon, type = 'info' }: { title: string; description: string; icon: any; type?: 'info' | 'warning' | 'success' }) => {
  const colors = {
    info: 'border-blue-100 bg-blue-50/50 text-blue-900',
    warning: 'border-amber-100 bg-amber-50/50 text-amber-900',
    success: 'border-emerald-100 bg-emerald-50/50 text-emerald-900'
  };

  const iconColors = {
    info: 'text-blue-500',
    warning: 'text-amber-500',
    success: 'text-emerald-500'
  };

  return (
    <div className={`p-4 rounded-xl border ${colors[type]} flex gap-4`}>
      <div className={`mt-1 ${iconColors[type]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <h4 className="font-semibold text-sm mb-1">{title}</h4>
        <p className="text-sm opacity-80 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('overview');

  return (
    <div className="min-h-screen bg-[#F9F9F8] text-zinc-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center shadow-lg shadow-zinc-900/10">
              <Key className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Gemini API Key Master</h1>
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">Documentation & Utility</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="https://aistudio.google.com/app/apikey" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-900/10"
            >
              Get API Key <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12">
        {/* Sidebar */}
        <aside className="space-y-2">
          <SidebarItem 
            id="overview" 
            label="Overview" 
            icon={BookOpen} 
            active={activeSection === 'overview'} 
            onClick={setActiveSection} 
          />
          <SidebarItem 
            id="setup" 
            label="Environment Setup" 
            icon={Monitor} 
            active={activeSection === 'setup'} 
            onClick={setActiveSection} 
          />
          <SidebarItem 
            id="examples" 
            label="Code Examples" 
            icon={Code2} 
            active={activeSection === 'examples'} 
            onClick={setActiveSection} 
          />
          <SidebarItem 
            id="security" 
            label="Security Rules" 
            icon={ShieldCheck} 
            active={activeSection === 'security'} 
            onClick={setActiveSection} 
          />
          
          <div className="pt-8 mt-8 border-t border-zinc-200">
            <h3 className="px-4 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] mb-4">Resources</h3>
            <div className="space-y-1">
              <a href="https://ai.google.dev/gemini-api/docs" target="_blank" className="flex items-center gap-3 px-4 py-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
                <Globe className="w-4 h-4" /> Official Docs
              </a>
              <a href="https://aistudio.google.com" target="_blank" className="flex items-center gap-3 px-4 py-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
                <Cpu className="w-4 h-4" /> AI Studio
              </a>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {activeSection === 'overview' && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-bold tracking-tight text-zinc-900">Getting Started</h2>
                    <p className="text-lg text-zinc-600 leading-relaxed max-w-2xl">
                      To use the Gemini API, you need an API key. This guide helps you create, manage, and implement your keys securely.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-4">
                        <Key className="w-5 h-5 text-emerald-600" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">Create a Key</h3>
                      <p className="text-sm text-zinc-500 mb-4">Generate a new Gemini API key in Google AI Studio to start building.</p>
                      <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-emerald-600 text-sm font-semibold flex items-center gap-1 hover:underline">
                        Go to AI Studio <ChevronRight className="w-4 h-4" />
                      </a>
                    </div>
                    <div className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                        <Cpu className="w-5 h-5 text-blue-600" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">Cloud Projects</h3>
                      <p className="text-sm text-zinc-500 mb-4">Keys are associated with Google Cloud projects for billing and permissions.</p>
                      <a href="https://console.cloud.google.com" target="_blank" className="text-blue-600 text-sm font-semibold flex items-center gap-1 hover:underline">
                        Cloud Console <ChevronRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="prose prose-zinc max-w-none">
                    <h3 className="text-xl font-bold">Key Concepts</h3>
                    <ul className="space-y-2 text-zinc-600">
                      <li><strong>Default Project:</strong> New users get a default project and key automatically.</li>
                      <li><strong>Importing:</strong> You can import existing Cloud projects into AI Studio.</li>
                      <li><strong>Limitations:</strong> Max 10 projects created at once; max 100 keys displayed.</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeSection === 'setup' && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-bold tracking-tight text-zinc-900">Environment Setup</h2>
                    <p className="text-lg text-zinc-600 leading-relaxed">
                      Setting your API key as an environment variable is the recommended way to manage it locally.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
                      <div className="px-6 py-4 border-b border-zinc-200 flex items-center gap-2 bg-zinc-50">
                        <Terminal className="w-4 h-4 text-zinc-400" />
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">macOS / Linux (Zsh/Bash)</span>
                      </div>
                      <div className="p-6 space-y-4">
                        <p className="text-sm text-zinc-600">Add the following to your <code className="bg-zinc-100 px-1 rounded">~/.zshrc</code> or <code className="bg-zinc-100 px-1 rounded">~/.bashrc</code>:</p>
                        <div className="bg-zinc-900 rounded-lg p-4 font-mono text-sm text-zinc-300">
                          export GEMINI_API_KEY="your_api_key_here"
                        </div>
                        <p className="text-sm text-zinc-500 italic">Then run <code className="bg-zinc-100 px-1 rounded">source ~/.zshrc</code> to apply.</p>
                      </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
                      <div className="px-6 py-4 border-b border-zinc-200 flex items-center gap-2 bg-zinc-50">
                        <Monitor className="w-4 h-4 text-zinc-400" />
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Windows</span>
                      </div>
                      <div className="p-6 space-y-4">
                        <ol className="text-sm text-zinc-600 space-y-2 list-decimal ml-4">
                          <li>Search for "Environment Variables" in System Settings.</li>
                          <li>Click "Environment Variables" button.</li>
                          <li>Under "User variables", click "New...".</li>
                          <li>Name: <code className="bg-zinc-100 px-1 rounded">GEMINI_API_KEY</code></li>
                          <li>Value: <code className="bg-zinc-100 px-1 rounded">your_api_key_here</code></li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'examples' && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-bold tracking-tight text-zinc-900">Code Examples</h2>
                    <p className="text-lg text-zinc-600 leading-relaxed">
                      Implementation examples for various languages and platforms.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {Object.values(CODE_SNIPPETS).map((snippet) => (
                      <CodeBlock key={snippet.language} snippet={snippet} />
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'security' && (
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-bold tracking-tight text-zinc-900">Security Best Practices</h2>
                    <p className="text-lg text-zinc-600 leading-relaxed">
                      Treat your Gemini API key like a password. Compromised keys can lead to quota abuse and data access.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <SecurityCard 
                      type="warning"
                      icon={AlertTriangle}
                      title="Never Commit to Source Control"
                      description="Do not check your API key into Git, GitHub, or any other version control system. Use .env files and add them to .gitignore."
                    />
                    <SecurityCard 
                      type="warning"
                      icon={Lock}
                      title="Avoid Client-Side Exposure"
                      description="Keys in client-side code (JavaScript/TypeScript in browser) can be extracted. Always prefer server-side implementation."
                    />
                    <SecurityCard 
                      type="success"
                      icon={ShieldCheck}
                      title="Restrict Your Keys"
                      description="Limit key usage to specific IP addresses, referrers, or APIs in the Google Cloud Console to minimize potential damage."
                    />
                    <SecurityCard 
                      type="info"
                      icon={CheckCircle2}
                      title="Regular Audits"
                      description="Periodically review your active keys and rotate them to ensure your projects remain secure."
                    />
                  </div>

                  <div className="p-6 rounded-2xl bg-zinc-900 text-white space-y-4">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-6 h-6 text-emerald-400" />
                      <h3 className="text-xl font-bold">The Golden Rule</h3>
                    </div>
                    <p className="text-zinc-400 leading-relaxed">
                      The most secure way to use your API key is to call the Gemini API from a <span className="text-white font-semibold">server-side application</span> where the key can be kept confidential.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-zinc-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50 grayscale">
            <Key className="w-5 h-5" />
            <span className="font-bold tracking-tight">Gemini API Key Master</span>
          </div>
          <p className="text-sm text-zinc-400">
            Based on the official Google Gemini API Documentation.
          </p>
          <div className="flex gap-6">
            <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">API Keys</a>
            <a href="https://ai.google.dev/gemini-api/docs" target="_blank" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
