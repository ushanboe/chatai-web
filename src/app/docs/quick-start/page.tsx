"use client";

import { ArrowLeft, Download, Share2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function DocViewPage() {
  const [copied, setCopied] = useState(false);

  function share() {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: "Quick Start Guide", url }).catch(() => null);
    } else {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-24">
      <div className="flex items-center justify-between mb-8">
        <Link href="/docs" className="inline-flex items-center gap-2 text-[#3b82f6] hover:text-[#60a5fa] text-sm font-medium transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Documentation
        </Link>
        <div className="flex gap-2">
          <a
            href="/docs/QUICK_START.pdf"
            download="QUICK_START.pdf"
            className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </a>
          <button
            onClick={share}
            className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            {copied ? "Copied!" : "Share"}
          </button>
        </div>
      </div>
      <h1 className="text-3xl font-black text-white mb-6">Quick Start Guide</h1>
      <div dangerouslySetInnerHTML={{ __html: `<p class="text-white/70 text-sm leading-relaxed mb-4"><em>Your pocket-powered AI companion for creative chats, writing, learning, and more.</em></p>
<hr class="border-white/10 my-6"/>
<h2 id="prerequisites-installation" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Prerequisites & Installation</h2>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Open the <strong class="text-white font-semibold">Google Play Store</strong> on your Android device.</li>
<li class="text-white/70 text-sm">Search for <strong class="text-white font-semibold">ChatAI</strong> and tap <strong class="text-white font-semibold">Install</strong>.</li>
<li class="text-white/70 text-sm">Once installed, open the app and create a free account (or sign in if you already have one).</li>
<li class="text-white/70 text-sm">Grant any requested permissions (microphone for Voice Input, internet for all AI features).</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="before-you-start" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Before You Start</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">Minimum device requirements for AI features:</strong></p>
<table class="w-full border-collapse my-4 text-sm"><thead><tr>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Requirement</th>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Minimum</th>
</tr></thead><tbody>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Android Version</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">8.0 (Oreo) or higher</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">RAM</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">3 GB</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Free Storage</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">200 MB</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Internet</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Required (cloud-based AI)</td>
</tr>
</tbody></table>
<blockquote class="border-l-2 border-[#3b82f6] pl-4 my-4 text-white/50 italic text-sm">⚠️ <strong class="text-white font-semibold">Important:</strong> ChatAI uses AI to generate responses, images, summaries, and writing suggestions. AI-generated content <strong class="text-white font-semibold">may contain errors, inaccuracies, or outdated information</strong>. Always review and verify anything important before relying on it.</blockquote>
<hr class="border-white/10 my-6"/>
<h2 id="your-first-5-minutes" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Your First 5 Minutes</h2>
<h3 id="1-pick-a-character-or-tool" class="text-lg font-bold text-white mt-8 mb-3">1. Pick a Character or Tool</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">From the <strong class="text-white font-semibold">Home screen</strong>, choose what you want to do:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Character Chat</strong> to have a conversation with a historical figure or business leader (try Einstein or Steve Jobs!).</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Writing Assistant</strong>, <strong class="text-white font-semibold">Image Generation</strong>, or any other tool tile to jump straight in.</li>
</ul>
<h3 id="2-start-a-conversation" class="text-lg font-bold text-white mt-8 mb-3">2. Start a Conversation</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Type your message in the text bar at the bottom, or tap the 🎤 <strong class="text-white font-semibold">microphone icon</strong> to use <strong class="text-white font-semibold">Voice Input</strong>.</li>
<li class="text-white/70 text-sm">Hit <strong class="text-white font-semibold">Send</strong> and watch your AI respond in seconds.</li>
</ul>
<h3 id="3-try-a-practical-tool" class="text-lg font-bold text-white mt-8 mb-3">3. Try a Practical Tool</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Web Search</strong> — Ask a current question and get an AI-summarised answer.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Smart Summary</strong> — Paste any long text and tap <em>Summarize</em> for a quick digest.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Language Tutor</strong> — Tell it which language you're learning and ask for a lesson or practice session.</li>
</ul>
<h3 id="4-branch-or-save-your-chat" class="text-lg font-bold text-white mt-8 mb-3">4. Branch or Save Your Chat</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Tap any message and select <strong class="text-white font-semibold">Branch Here</strong> to explore a different direction without losing your original conversation.</li>
<li class="text-white/70 text-sm">Tap the ⭐ <strong class="text-white font-semibold">star icon</strong> to save a favourite chat for quick access later.</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="tips-for-getting-the-most-out-of-chatai" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Tips for Getting the Most Out of ChatAI</h2>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Be specific with characters.</strong> Instead of <em>"Tell me about history,"</em> try <em>"As Winston Churchill, what advice would you give about leading through a crisis?"</em> — you'll get far richer, more engaging responses.</li>
</ul>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Use Conversation Branching freely.</strong> Made a wrong turn in a story or debate? Branch back to any point and try a different angle. It's like an undo button for your ideas.</li>
</ul>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Combine tools in one session.</strong> Draft a blog post with the <strong class="text-white font-semibold">Writing Assistant</strong>, then use <strong class="text-white font-semibold">Smart Summary</strong> to create a short social media caption from it — all without leaving the app.</li>
</ul>
<hr class="border-white/10 my-6"/>
<p class="text-white/70 text-sm leading-relaxed mb-4"><em>Need help? Tap the</em> ☰ <em>menu and select <strong class="text-white font-semibold">Help & Support</strong> to access FAQs and contact options.</em></p>` }} />
    </main>
  );
}
