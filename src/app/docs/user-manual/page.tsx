"use client";

import { ArrowLeft, Download, Share2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function DocViewPage() {
  const [copied, setCopied] = useState(false);

  function share() {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: "User Manual", url }).catch(() => null);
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
            href="/docs/USER_MANUAL.pdf"
            download="USER_MANUAL.pdf"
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
      <h1 className="text-3xl font-black text-white mb-6">User Manual</h1>
      <div dangerouslySetInnerHTML={{ __html: `<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">Version 1.0</strong></p>
<p class="text-white/70 text-sm leading-relaxed mb-4"><em>Your intelligent companion for creativity, learning, and productivity</em></p>
<hr class="border-white/10 my-6"/>
<h2 id="table-of-contents" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Table of Contents</h2>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#overview">Overview</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#system-requirements">System Requirements</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#important-ai-disclaimer">Important: AI Disclaimer</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#getting-started">Getting Started</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#character-chat">Character Chat</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#image-generation">Image Generation</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#text-writing-assistant">Text Writing Assistant</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#web-search">Web Search</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#language-learning">Language Learning</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#smart-summary">Smart Summary</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#chat-history--favorites">Chat History & Favorites</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#voice-input">Voice Input</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#conversation-branching">Conversation Branching</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#settings--configuration">Settings & Configuration</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#troubleshooting">Troubleshooting</a></li>
<li class="text-white/70 text-sm"><a class="text-[#3b82f6] hover:underline" href="#faq">FAQ</a></li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="overview" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Overview</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">Welcome to <strong class="text-white font-semibold">ChatAI</strong> — a powerful, personality-driven AI application that combines engaging character roleplay with a full suite of practical productivity and creative tools. Whether you want to have a conversation with a historical figure, generate stunning images, improve your writing, or learn a new language, ChatAI brings it all together in one seamless experience on your Android device.</p>
<h3 id="what-chatai-can-do" class="text-lg font-bold text-white mt-8 mb-3">What ChatAI Can Do</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Engage with iconic personas</strong> — Chat with historical figures, world leaders, scientists, artists, and business icons through realistic, AI-powered character simulations.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Create visual content</strong> — Generate original images from text descriptions using state-of-the-art AI image models.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Enhance your writing</strong> — Draft, edit, rewrite, and polish any kind of text with an intelligent writing assistant.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Search the web</strong> — Get up-to-date information from the internet without leaving the app.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Learn languages</strong> — Practice conversation, grammar, vocabulary, and pronunciation with a personalized AI tutor.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Summarize content</strong> — Instantly condense long articles, documents, or conversations into clear, concise summaries.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Stay organized</strong> — Save favorite conversations, review your chat history, and branch conversations to explore different directions.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Speak naturally</strong> — Use your voice to interact with the app hands-free.</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">ChatAI is powered by cloud-based AI APIs, meaning the heavy processing happens on remote servers, keeping your device running smoothly while delivering high-quality results.</p>
<hr class="border-white/10 my-6"/>
<h2 id="system-requirements" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">System Requirements</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">Because ChatAI relies on cloud-based AI APIs for its core features, most processing is handled remotely. However, your device still needs to meet the following minimum specifications to run the app reliably and access all AI features.</p>
<h3 id="android-requirements" class="text-lg font-bold text-white mt-8 mb-3">Android Requirements</h3>
<table class="w-full border-collapse my-4 text-sm"><thead><tr>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Requirement</th>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Minimum</th>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Recommended</th>
</tr></thead><tbody>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Operating System</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Android 9.0 (Pie)</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Android 12.0 or higher</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">RAM</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">3 GB</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">6 GB or more</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Free Storage</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">500 MB</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">1 GB or more</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Internet Connection</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">4G LTE / Wi-Fi</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Wi-Fi or 5G</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Processor</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Quad-core 1.8 GHz</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Octa-core 2.4 GHz or higher</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Screen Resolution</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">720p (HD)</td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">1080p (Full HD) or higher</td>
</tr>
</tbody></table>
<h3 id="additional-notes" class="text-lg font-bold text-white mt-8 mb-3">Additional Notes</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Internet access is required</strong> for all AI features. ChatAI cannot generate responses, images, or summaries without an active internet connection.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Voice Input</strong> requires a working microphone and may require granting microphone permissions in your device settings.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Image Generation</strong> downloads image files to your device; ensure you have sufficient free storage for saving generated images.</li>
<li class="text-white/70 text-sm">Devices running Android versions below 9.0 are not supported and may experience crashes or missing features.</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="important-ai-disclaimer" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Important: AI Disclaimer</h2>
<blockquote class="border-l-2 border-[#3b82f6] pl-4 my-4 text-white/50 italic text-sm">⚠️ <strong class="text-white font-semibold">Please read this section carefully before using ChatAI.</strong></blockquote>
<p class="text-white/70 text-sm leading-relaxed mb-4">ChatAI uses advanced artificial intelligence and large language model (LLM) technology to generate text, images, and other content. By using this app, you acknowledge and agree to the following:</p>
<h3 id="accuracy-reliability" class="text-lg font-bold text-white mt-8 mb-3">Accuracy & Reliability</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">AI-generated content may contain errors, inaccuracies, or outdated information.</strong> The AI does not have perfect knowledge and can occasionally produce incorrect or misleading responses, even when stated with apparent confidence.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Character personas are simulations, not real people.</strong> Conversations with historical figures, business leaders, or other personas are AI-generated interpretations and do not represent the actual views, words, or intentions of those individuals.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Web search results are retrieved and summarized by AI.</strong> While the app attempts to surface accurate information, search summaries may not fully reflect the original source material.</li>
</ul>
<h3 id="not-professional-advice" class="text-lg font-bold text-white mt-8 mb-3">Not Professional Advice</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">ChatAI is <strong class="text-white font-semibold">not a substitute for professional advice</strong> of any kind, including but not limited to medical, legal, financial, psychological, or educational advice.</li>
<li class="text-white/70 text-sm">Do <strong class="text-white font-semibold">not</strong> make important life decisions based solely on AI-generated content from this app.</li>
<li class="text-white/70 text-sm">Always <strong class="text-white font-semibold">consult a qualified professional</strong> for matters that require expert guidance.</li>
</ul>
<h3 id="verification" class="text-lg font-bold text-white mt-8 mb-3">Verification</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Always verify critical information</strong> from authoritative, primary sources before acting on it.</li>
<li class="text-white/70 text-sm">For health-related queries, consult a licensed medical professional.</li>
<li class="text-white/70 text-sm">For legal or financial matters, consult a licensed attorney or financial advisor.</li>
</ul>
<h3 id="content-responsibility" class="text-lg font-bold text-white mt-8 mb-3">Content Responsibility</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Users are responsible for how they use AI-generated content.</li>
<li class="text-white/70 text-sm">The app includes content filters, but AI outputs can occasionally be unexpected. If you encounter harmful or inappropriate content, use the in-app reporting feature.</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="getting-started" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Getting Started</h2>
<h3 id="downloading-and-installing-chatai" class="text-lg font-bold text-white mt-8 mb-3">Downloading and Installing ChatAI</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Open the <strong class="text-white font-semibold">Google Play Store</strong> on your Android device.</li>
<li class="text-white/70 text-sm">Search for <strong class="text-white font-semibold">"ChatAI"</strong> in the search bar.</li>
<li class="text-white/70 text-sm">Tap the <strong class="text-white font-semibold">Install</strong> button on the ChatAI app listing.</li>
<li class="text-white/70 text-sm">Wait for the download and installation to complete.</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Open</strong> to launch the app.</li>
</ul>
<h3 id="creating-an-account" class="text-lg font-bold text-white mt-8 mb-3">Creating an Account</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">On the welcome screen, tap <strong class="text-white font-semibold">Sign Up</strong>.</li>
<li class="text-white/70 text-sm">Enter your <strong class="text-white font-semibold">email address</strong> and create a <strong class="text-white font-semibold">password</strong>, or sign in using your Google account by tapping <strong class="text-white font-semibold">Continue with Google</strong>.</li>
<li class="text-white/70 text-sm">Verify your email address by clicking the link sent to your inbox.</li>
<li class="text-white/70 text-sm">Complete your profile by entering a display name (optional).</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Get Started</strong> to enter the main app.</li>
</ul>
<h3 id="signing-in-to-an-existing-account" class="text-lg font-bold text-white mt-8 mb-3">Signing In to an Existing Account</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Open ChatAI and tap <strong class="text-white font-semibold">Sign In</strong>.</li>
<li class="text-white/70 text-sm">Enter your registered email and password, or tap <strong class="text-white font-semibold">Continue with Google</strong>.</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Sign In</strong> to access your account.</li>
</ul>
<h3 id="navigating-the-app" class="text-lg font-bold text-white mt-8 mb-3">Navigating the App</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">The main interface is organized around a bottom navigation bar with the following sections:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Home</strong> — Quick access to all features and recent activity.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Chat</strong> — Access Character Chat and your conversation list.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Create</strong> — Image Generation and Text Writing Assistant tools.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Learn</strong> — Language Learning tutor.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">History</strong> — Chat History, Favorites, and saved content.</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="character-chat" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Character Chat</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">Character Chat is one of ChatAI's most distinctive features. It allows you to have immersive, realistic conversations with AI-powered personas based on historical figures, business leaders, scientists, artists, philosophers, and more.</p>
<h3 id="starting-a-character-chat" class="text-lg font-bold text-white mt-8 mb-3">Starting a Character Chat</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">From the <strong class="text-white font-semibold">Home</strong> screen or the <strong class="text-white font-semibold">Chat</strong> tab, tap <strong class="text-white font-semibold">Character Chat</strong>.</li>
<li class="text-white/70 text-sm">Browse the character library by scrolling through the available personas, or use the <strong class="text-white font-semibold">Search</strong> bar to find a specific character by name.</li>
<li class="text-white/70 text-sm">Tap a character's card to view their profile, including a brief biography and suggested conversation topics.</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Start Chat</strong> to begin the conversation.</li>
</ul>
<h3 id="browsing-characters" class="text-lg font-bold text-white mt-8 mb-3">Browsing Characters</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">Characters are organized into the following categories:</p>
<table class="w-full border-collapse my-4 text-sm"><thead><tr>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Category</th>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Examples</th>
</tr></thead><tbody>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Historical Figures</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Cleopatra, Leonardo da Vinci, Abraham Lincoln</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Scientists & Inventors</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Marie Curie, Nikola Tesla, Albert Einstein</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Business Leaders</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Historical and modern entrepreneurial personas</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Philosophers</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Socrates, Aristotle, Friedrich Nietzsche</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Artists & Writers</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">William Shakespeare, Frida Kahlo, Mark Twain</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">World Leaders</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Winston Churchill, Napoleon Bonaparte</td>
</tr>
</tbody></table>
<h3 id="chatting-with-a-character" class="text-lg font-bold text-white mt-8 mb-3">Chatting with a Character</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Type your message in the text input field at the bottom of the screen and tap the <strong class="text-white font-semibold">Send</strong> button (arrow icon).</li>
<li class="text-white/70 text-sm">The character will respond in a style and voice consistent with their known personality, historical context, and documented beliefs.</li>
<li class="text-white/70 text-sm">You can ask the character questions about their life, work, opinions, and era.</li>
<li class="text-white/70 text-sm">Use the <strong class="text-white font-semibold">Voice Input</strong> button (microphone icon) to speak your message instead of typing.</li>
</ul>
<h3 id="tips-for-better-character-conversations" class="text-lg font-bold text-white mt-8 mb-3">Tips for Better Character Conversations</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Provide context</strong> — Tell the character what era you are speaking from or what topic you want to explore.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Ask open-ended questions</strong> — Questions like "What do you think about modern technology?" yield richer responses than yes/no questions.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Challenge their ideas</strong> — Characters are designed to engage in debate and defend their perspectives.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Use follow-up questions</strong> — Build on previous responses to deepen the conversation.</li>
</ul>
<h3 id="character-chat-limitations" class="text-lg font-bold text-white mt-8 mb-3">Character Chat Limitations</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Characters are AI simulations and do not represent the real views of actual people.</li>
<li class="text-white/70 text-sm">Historical accuracy is approximated; the AI may occasionally fill in gaps with plausible but unverified information.</li>
<li class="text-white/70 text-sm">Characters do not have knowledge of events that occurred after their historical period unless the conversation context provides that information.</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="image-generation" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Image Generation</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">The Image Generation feature allows you to create original, AI-generated images from text descriptions (called "prompts"). You can generate artwork, illustrations, concept images, and more.</p>
<h3 id="generating-an-image" class="text-lg font-bold text-white mt-8 mb-3">Generating an Image</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">From the <strong class="text-white font-semibold">Home</strong> screen or the <strong class="text-white font-semibold">Create</strong> tab, tap <strong class="text-white font-semibold">Image Generation</strong>.</li>
<li class="text-white/70 text-sm">In the prompt field, type a detailed description of the image you want to create.</li>
<li class="text-white/70 text-sm">(Optional) Select a <strong class="text-white font-semibold">Style</strong> from the style selector below the prompt field (e.g., Photorealistic, Watercolor, Oil Painting, Anime, Sketch, Digital Art).</li>
<li class="text-white/70 text-sm">(Optional) Adjust the <strong class="text-white font-semibold">Aspect Ratio</strong> using the ratio selector (Square, Portrait, Landscape).</li>
<li class="text-white/70 text-sm">Tap the <strong class="text-white font-semibold">Generate</strong> button.</li>
<li class="text-white/70 text-sm">Wait a few seconds while the image is created. A progress indicator will display during generation.</li>
<li class="text-white/70 text-sm">Your generated image will appear on screen.</li>
</ul>
<h3 id="writing-effective-prompts" class="text-lg font-bold text-white mt-8 mb-3">Writing Effective Prompts</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">The quality of your generated image depends heavily on how you describe it. Here are some tips:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Be specific</strong> — Instead of "a dog," try "a golden retriever puppy sitting in a sunlit meadow, surrounded by wildflowers."</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Include style details</strong> — Add artistic style references such as "in the style of impressionist painting" or "cinematic lighting."</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Describe the mood</strong> — Words like "dramatic," "peaceful," "mysterious," or "vibrant" help set the tone.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Mention colors</strong> — Specify dominant colors if they are important to your vision.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Add composition details</strong> — Describe perspective, such as "close-up portrait," "wide-angle landscape," or "bird's eye view."</li>
</ul>
<h3 id="saving-and-sharing-images" class="text-lg font-bold text-white mt-8 mb-3">Saving and Sharing Images</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Tap the <strong class="text-white font-semibold">Download</strong> icon below the generated image to save it to your device's photo gallery.</li>
<li class="text-white/70 text-sm">Tap the <strong class="text-white font-semibold">Share</strong> icon to share the image directly to other apps on your device.</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Regenerate</strong> to create a new variation using the same prompt.</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Edit Prompt</strong> to modify your description and generate a new image.</li>
</ul>
<h3 id="image-generation-settings" class="text-lg font-bold text-white mt-8 mb-3">Image Generation Settings</h3>
<table class="w-full border-collapse my-4 text-sm"><thead><tr>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Setting</th>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Description</th>
</tr></thead><tbody>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Style</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Choose an artistic style for the output</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Aspect Ratio</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Set the image dimensions (Square 1:1, Portrait 3:4, Landscape 16:9)</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Quality</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Select Standard or High Quality (High Quality may take longer)</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Number of Images</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Generate 1 to 4 images at once for comparison</td>
</tr>
</tbody></table>
<h3 id="content-policy" class="text-lg font-bold text-white mt-8 mb-3">Content Policy</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Image Generation is subject to content moderation filters.</li>
<li class="text-white/70 text-sm">Requests for violent, explicit, hateful, or otherwise harmful imagery will be declined.</li>
<li class="text-white/70 text-sm">Attempts to generate realistic images of real, living individuals may be restricted.</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="text-writing-assistant" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Text Writing Assistant</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">The Text Writing Assistant helps you draft, edit, improve, and transform written content. It is useful for emails, essays, reports, social media posts, creative writing, and much more.</p>
<h3 id="accessing-the-writing-assistant" class="text-lg font-bold text-white mt-8 mb-3">Accessing the Writing Assistant</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">From the <strong class="text-white font-semibold">Home</strong> screen or the <strong class="text-white font-semibold">Create</strong> tab, tap <strong class="text-white font-semibold">Writing Assistant</strong>.</li>
<li class="text-white/70 text-sm">The Writing Assistant interface opens with a large text area and a toolbar of writing actions.</li>
</ul>
<h3 id="writing-modes" class="text-lg font-bold text-white mt-8 mb-3">Writing Modes</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">The Writing Assistant offers several modes to suit different tasks:</p>
<table class="w-full border-collapse my-4 text-sm"><thead><tr>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Mode</th>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">What It Does</th>
</tr></thead><tbody>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Draft</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Generate new content from a brief description or outline</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Edit</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Improve grammar, clarity, and style of existing text</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Rewrite</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Rephrase your text while preserving the original meaning</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Expand</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Add more detail and depth to short or sparse content</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Shorten</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Condense lengthy text into a more concise version</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Tone Adjust</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Change the tone of your text (Formal, Casual, Persuasive, Friendly)</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Translate</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Convert your text into another language</td>
</tr>
</tbody></table>
<h3 id="using-draft-mode" class="text-lg font-bold text-white mt-8 mb-3">Using Draft Mode</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Select <strong class="text-white font-semibold">Draft</strong> from the mode selector.</li>
<li class="text-white/70 text-sm">In the input field, describe what you want to write. For example: <em>"Write a professional email declining a meeting invitation politely."</em></li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Generate</strong>.</li>
<li class="text-white/70 text-sm">Review the generated draft in the output area.</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Copy</strong> to copy the text, <strong class="text-white font-semibold">Edit</strong> to make manual changes, or <strong class="text-white font-semibold">Refine</strong> to ask the AI to adjust the output.</li>
</ul>
<h3 id="using-edit-mode" class="text-lg font-bold text-white mt-8 mb-3">Using Edit Mode</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Select <strong class="text-white font-semibold">Edit</strong> from the mode selector.</li>
<li class="text-white/70 text-sm">Paste or type the text you want to improve into the input field.</li>
<li class="text-white/70 text-sm">Optionally, add specific instructions such as "Fix grammar errors" or "Make this more formal."</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Improve</strong>.</li>
<li class="text-white/70 text-sm">Review the edited version. Changes may be highlighted for easy comparison.</li>
</ul>
<h3 id="saving-your-work" class="text-lg font-bold text-white mt-8 mb-3">Saving Your Work</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Tap the <strong class="text-white font-semibold">Save</strong> icon (floppy disk icon) to save your writing session to your Chat History.</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Export</strong> to copy the text to your clipboard or share it with another app.</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="web-search" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Web Search</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">The Web Search feature allows you to search the internet and receive AI-summarized answers directly within ChatAI, without needing to open a browser.</p>
<h3 id="performing-a-web-search" class="text-lg font-bold text-white mt-8 mb-3">Performing a Web Search</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">From the <strong class="text-white font-semibold">Home</strong> screen or any chat interface, tap the <strong class="text-white font-semibold">Web Search</strong> icon (globe icon) in the toolbar, or navigate to <strong class="text-white font-semibold">Web Search</strong> from the Home menu.</li>
<li class="text-white/70 text-sm">Type your search query in the search bar.</li>
<li class="text-white/70 text-sm">Tap the <strong class="text-white font-semibold">Search</strong> button or press Enter on your keyboard.</li>
<li class="text-white/70 text-sm">ChatAI will retrieve relevant web results and present an AI-generated summary at the top, followed by a list of source links.</li>
</ul>
<h3 id="understanding-search-results" class="text-lg font-bold text-white mt-8 mb-3">Understanding Search Results</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">Search results are presented in two parts:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">AI Summary</strong> — A concise, plain-language answer synthesized from multiple web sources. This appears at the top of the results.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Source Links</strong> — A list of the web pages used to generate the summary. Tap any link to open the full article in your device's browser.</li>
</ul>
<h3 id="using-web-search-within-a-chat" class="text-lg font-bold text-white mt-8 mb-3">Using Web Search Within a Chat</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">While chatting with a character or using another feature, you can trigger a web search inline by typing <code class="bg-white/10 px-1.5 py-0.5 rounded text-xs text-[#3b82f6]">/search</code> followed by your query.</li>
<li class="text-white/70 text-sm">Example: <code class="bg-white/10 px-1.5 py-0.5 rounded text-xs text-[#3b82f6]">/search What is the current population of Tokyo?</code></li>
<li class="text-white/70 text-sm">The search result will be inserted directly into the conversation.</li>
</ul>
<h3 id="important-notes-about-web-search" class="text-lg font-bold text-white mt-8 mb-3">Important Notes About Web Search</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Web Search requires an active internet connection.</li>
<li class="text-white/70 text-sm">AI summaries are generated automatically and may not perfectly represent the source material. Always check the original sources for critical information.</li>
<li class="text-white/70 text-sm">Search results reflect publicly available web content at the time of the query.</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="language-learning" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">Language Learning</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">The Language Learning feature provides a personalized AI tutor to help you practice and improve your skills in a wide range of languages. Whether you are a complete beginner or an advanced learner, the tutor adapts to your level.</p>
<h3 id="supported-languages" class="text-lg font-bold text-white mt-8 mb-3">Supported Languages</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">ChatAI supports language learning for a broad range of languages, including but not limited to:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Spanish, French, German, Italian, Portuguese</li>
<li class="text-white/70 text-sm">Mandarin Chinese, Japanese, Korean</li>
<li class="text-white/70 text-sm">Arabic, Hindi, Russian</li>
<li class="text-white/70 text-sm">Dutch, Swedish, Polish, Turkish</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">To see the full list of supported languages, tap <strong class="text-white font-semibold">Browse All Languages</strong> in the Language Learning section.</p>
<h3 id="starting-a-language-learning-session" class="text-lg font-bold text-white mt-8 mb-3">Starting a Language Learning Session</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">From the <strong class="text-white font-semibold">Home</strong> screen or the <strong class="text-white font-semibold">Learn</strong> tab, tap <strong class="text-white font-semibold">Language Learning</strong>.</li>
<li class="text-white/70 text-sm">Select the language you want to learn from the language list.</li>
<li class="text-white/70 text-sm">Choose your <strong class="text-white font-semibold">proficiency level</strong>:<br/>- Beginner<br/>- Elementary<br/>- Intermediate<br/>- Advanced</li>
<li class="text-white/70 text-sm">Select a <strong class="text-white font-semibold">learning focus</strong>:<br/>- Conversation Practice<br/>- Grammar & Structure<br/>- Vocabulary Building<br/>- Reading & Comprehension<br/>- Listening & Pronunciation</li>
<li class="text-white/70 text-sm">Tap <strong class="text-white font-semibold">Start Session</strong> to begin.</li>
</ul>
<h3 id="learning-activities" class="text-lg font-bold text-white mt-8 mb-3">Learning Activities</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">During a session, the AI tutor may engage you with a variety of activities:</p>
<table class="w-full border-collapse my-4 text-sm"><thead><tr>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Activity Type</th>
<th class="text-left px-3 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs">Description</th>
</tr></thead><tbody>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Conversation Practice</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Free-form dialogue in your target language with corrections and feedback</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Vocabulary Drills</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Flashcard-style exercises to learn and reinforce new words</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Grammar Exercises</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Fill-in-the-blank and sentence construction tasks</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Translation Challenges</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Translate sentences from your native language to the target language</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Pronunciation Feedback</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Speak a phrase using Voice Input and receive feedback on your pronunciation</td>
</tr>
<tr>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs"><strong class="text-white font-semibold">Role-Play Scenarios</strong></td>
<td class="px-3 py-2 border border-white/10 text-white/70 text-xs">Practice real-world situations like ordering food, asking for directions, or job interviews</td>
</tr>
</tbody></table>
<h3 id="getting" class="text-lg font-bold text-white mt-8 mb-3">Getting</h3>` }} />
    </main>
  );
}
