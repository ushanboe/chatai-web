import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LegalPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-24">
      <Link href="/" className="inline-flex items-center gap-2 text-[#3b82f6] hover:text-[#60a5fa] text-sm font-medium transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>
      <h1 className="text-3xl font-black text-white mb-6">Terms of Service</h1>
      <div className="flex gap-3 mb-8"><a href="/docs/TERMS_OF_SERVICE.pdf" download="TERMS_OF_SERVICE.pdf" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">Download PDF</a></div>
      <div dangerouslySetInnerHTML={{ __html: `<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">Last updated: April 2026</strong></p>
<hr class="border-white/10 my-6"/>
<h2 id="1-acceptance-of-terms" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">1. Acceptance of Terms</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">By downloading, accessing, or using the ChatAI app ("the App"), you agree to be bound by these Terms of Use ("Terms"). Please read them carefully before using the App.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">If you do not agree to these Terms, do not use the App.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">These Terms form a legally binding agreement between you and <strong class="text-white font-semibold">KangaBlue.au</strong>, the owner and operator of ChatAI. By continuing to use the App, you confirm that you are at least 13 years of age and have the legal capacity to enter into this agreement.</p>
<hr class="border-white/10 my-6"/>
<h2 id="2-use-of-the-app" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">2. Use of the App</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">KangaBlue.au</strong> grants you a limited, non-exclusive, non-transferable, and revocable licence to use ChatAI for your personal, non-commercial purposes, subject to these Terms.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">You may use the App to:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Interact with AI-powered chat features provided within the App</li>
<li class="text-white/70 text-sm">Access content, tools, and features made available by <strong class="text-white font-semibold">KangaBlue.au</strong></li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">You may <strong class="text-white font-semibold">not</strong> use the App to:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Violate any applicable local, national, or international laws or regulations</li>
<li class="text-white/70 text-sm">Attempt to gain unauthorised access to any part of the App or its underlying systems</li>
<li class="text-white/70 text-sm">Reverse engineer, decompile, or disassemble any part of the App</li>
<li class="text-white/70 text-sm">Use the App for any commercial purpose without prior written consent from <strong class="text-white font-semibold">KangaBlue.au</strong></li>
<li class="text-white/70 text-sm">Transmit spam, malware, or any other harmful or disruptive content</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">KangaBlue.au</strong> reserves the right to modify, suspend, or discontinue the App (or any part of it) at any time, with or without notice.</p>
<hr class="border-white/10 my-6"/>
<h2 id="3-user-responsibilities" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">3. User Responsibilities</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">You are solely responsible for your use of the App and any content you submit, share, or generate through it. By using ChatAI, you agree to:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Provide accurate information where required</li>
<li class="text-white/70 text-sm">Keep any account credentials confidential and notify <strong class="text-white font-semibold">KangaBlue.au</strong> immediately if you suspect unauthorised access to your account</li>
<li class="text-white/70 text-sm">Use the App in a manner that is respectful, lawful, and ethical</li>
<li class="text-white/70 text-sm">Not impersonate any person or entity, or misrepresent your affiliation with any person or entity</li>
<li class="text-white/70 text-sm">Not use the App to harass, abuse, threaten, or harm others</li>
<li class="text-white/70 text-sm">Not submit content that is defamatory, obscene, fraudulent, or otherwise objectionable</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">You acknowledge that AI-generated responses within ChatAI may not always be accurate, complete, or appropriate for your specific circumstances. You are responsible for independently verifying any information before relying on it.</p>
<hr class="border-white/10 my-6"/>
<h2 id="4-intellectual-property" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">4. Intellectual Property</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">All content, features, design elements, software, trademarks, logos, and other materials within the ChatAI app are the property of <strong class="text-white font-semibold">KangaBlue.au</strong> or its licensors, and are protected by applicable intellectual property laws.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">You are granted no ownership rights in the App or its content. Nothing in these Terms transfers any intellectual property rights to you.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">You may not copy, reproduce, distribute, modify, create derivative works from, or publicly display any part of the App without the prior written permission of <strong class="text-white font-semibold">KangaBlue.au</strong>.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">Any feedback, suggestions, or ideas you provide to <strong class="text-white font-semibold">KangaBlue.au</strong> regarding the App may be used by <strong class="text-white font-semibold">KangaBlue.au</strong> freely and without obligation or compensation to you.</p>
<hr class="border-white/10 my-6"/>
<h2 id="5-disclaimer-of-warranties" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">5. Disclaimer of Warranties</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">The ChatAI app is provided <strong class="text-white font-semibold">"as is"</strong> and <strong class="text-white font-semibold">"as available"</strong>, without warranties of any kind, either express or implied.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">To the fullest extent permitted by law, <strong class="text-white font-semibold">KangaBlue.au</strong> expressly disclaims all warranties, including but not limited to:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Implied warranties of merchantability, fitness for a particular purpose, and non-infringement</li>
<li class="text-white/70 text-sm">Any warranty that the App will be uninterrupted, error-free, or free of viruses or other harmful components</li>
<li class="text-white/70 text-sm">Any warranty regarding the accuracy, reliability, or completeness of any content or AI-generated responses within the App</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">Your use of the App is entirely at your own risk. <strong class="text-white font-semibold">KangaBlue.au</strong> does not guarantee that the App will meet your requirements or expectations.</p>
<hr class="border-white/10 my-6"/>
<h2 id="6-limitation-of-liability" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">6. Limitation of Liability</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">To the fullest extent permitted by applicable law, <strong class="text-white font-semibold">KangaBlue.au</strong> and its directors, employees, agents, and affiliates shall not be liable for any:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Indirect, incidental, special, consequential, or punitive damages</li>
<li class="text-white/70 text-sm">Loss of profits, data, goodwill, or business opportunities</li>
<li class="text-white/70 text-sm">Damages arising from your reliance on AI-generated content or information provided through the App</li>
<li class="text-white/70 text-sm">Damages resulting from unauthorised access to or alteration of your data</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">This limitation applies regardless of whether <strong class="text-white font-semibold">KangaBlue.au</strong> has been advised of the possibility of such damages, and regardless of the legal theory under which the claim is brought.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">In any case where liability cannot be fully excluded by law, the total liability of <strong class="text-white font-semibold">KangaBlue.au</strong> to you shall not exceed the amount you paid (if any) to use the App in the three (3) months preceding the event giving rise to the claim.</p>
<hr class="border-white/10 my-6"/>
<h2 id="7-termination" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">7. Termination</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">KangaBlue.au</strong> may suspend or terminate your access to the App at any time, with or without notice, if you breach these Terms or if <strong class="text-white font-semibold">KangaBlue.au</strong> decides to discontinue the App.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">You may stop using the App at any time. If you have an account, you may request deletion of your account by contacting us at <strong class="text-white font-semibold">skippy@kangablue.au</strong>.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">Upon termination:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Your right to use the App will immediately cease</li>
<li class="text-white/70 text-sm">Provisions of these Terms that by their nature should survive termination (including intellectual property, disclaimers, and limitation of liability) will continue to apply</li>
</ul>
<hr class="border-white/10 my-6"/>
<h2 id="8-contact-information" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">8. Contact Information</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">If you have any questions, concerns, or feedback regarding these Terms or the ChatAI app, please contact us at:</p>
<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">KangaBlue.au</strong></p>
<p class="text-white/70 text-sm leading-relaxed mb-4">📧 <a class="text-[#3b82f6] hover:underline" href="mailto:skippy@kangablue.au">skippy@kangablue.au</a></p>
<p class="text-white/70 text-sm leading-relaxed mb-4">We aim to respond to all enquiries in a timely manner.</p>
<hr class="border-white/10 my-6"/>
<p class="text-white/70 text-sm leading-relaxed mb-4"><em>These Terms of Use are governed by the laws applicable in the jurisdiction where <strong class="text-white font-semibold">KangaBlue.au</strong> operates. By using ChatAI, you consent to the exclusive jurisdiction of the courts in that jurisdiction for any disputes arising from these Terms.</em></p>` }} />
    </main>
  );
}
