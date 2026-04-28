import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LegalPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-24">
      <Link href="/" className="inline-flex items-center gap-2 text-[#3b82f6] hover:text-[#60a5fa] text-sm font-medium transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>
      <h1 className="text-3xl font-black text-white mb-6">Privacy Policy</h1>
      <div className="flex gap-3 mb-8"><a href="/docs/PRIVACY_POLICY.pdf" download="PRIVACY_POLICY.pdf" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">Download PDF</a></div>
      <div dangerouslySetInnerHTML={{ __html: `<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">Last updated: April 2026</strong></p>
<p class="text-white/70 text-sm leading-relaxed mb-4">Welcome to ChatAI, an app developed and operated by <strong class="text-white font-semibold">KangaBlue.au</strong>. We are committed to protecting your privacy and being transparent about how we handle your personal information. This Privacy Policy explains what data we collect, how we use it, and what rights you have regarding your information.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">Please read this policy carefully. By using ChatAI, you agree to the practices described below.</p>
<hr class="border-white/10 my-6"/>
<h2 id="1-what-information-we-collect" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">1. What Information We Collect</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">When you use ChatAI, we may collect the following types of information:</p>
<h3 id="information-you-provide-directly" class="text-lg font-bold text-white mt-8 mb-3">Information You Provide Directly</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Account details</strong> — such as your name, email address, and password when you create an account.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Profile information</strong> — any optional details you choose to add to your profile.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Chat content</strong> — the messages and prompts you submit when using the app.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Feedback and support requests</strong> — any communications you send to us directly.</li>
</ul>
<h3 id="information-collected-automatically" class="text-lg font-bold text-white mt-8 mb-3">Information Collected Automatically</h3>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Device information</strong> — including your device type, operating system, and unique device identifiers.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Usage data</strong> — such as the features you use, how often you use the app, and the time and date of your activity.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Log data</strong> — including IP addresses, error reports, and diagnostic information.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Cookies and similar technologies</strong> — small files used to remember your preferences and improve your experience.</li>
</ul>
<h3 id="information-we-do-not-collect" class="text-lg font-bold text-white mt-8 mb-3">Information We Do Not Collect</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">We do not collect sensitive personal information such as financial data, government identification numbers, or biometric data unless explicitly stated for a specific feature.</p>
<hr class="border-white/10 my-6"/>
<h2 id="2-how-we-use-your-information" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">2. How We Use Your Information</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">KangaBlue.au</strong> uses the information we collect for the following purposes:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">To provide and operate ChatAI</strong> — including processing your messages and delivering AI-generated responses.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">To manage your account</strong> — creating, maintaining, and securing your user account.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">To improve the app</strong> — analysing usage patterns to fix bugs, enhance features, and develop new functionality.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">To personalise your experience</strong> — tailoring content and features to suit your preferences.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">To communicate with you</strong> — sending important notices, updates, or responses to your support requests.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">To ensure safety and security</strong> — detecting and preventing fraud, abuse, or other harmful activity.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">To comply with legal obligations</strong> — meeting any requirements imposed by applicable laws and regulations.</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">We will never sell your personal information to third parties for their own marketing purposes.</p>
<hr class="border-white/10 my-6"/>
<h2 id="3-data-storage-and-security" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">3. Data Storage and Security</h2>
<h3 id="where-your-data-is-stored" class="text-lg font-bold text-white mt-8 mb-3">Where Your Data Is Stored</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">Your data may be stored on servers located in Australia or in other countries where our service providers operate. By using ChatAI, you acknowledge that your information may be transferred and stored outside your country of residence.</p>
<h3 id="how-we-protect-your-data" class="text-lg font-bold text-white mt-8 mb-3">How We Protect Your Data</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">KangaBlue.au</strong> takes data security seriously. We implement reasonable and appropriate technical and organisational measures to protect your information, including:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Encryption of data in transit using industry-standard protocols (such as TLS/HTTPS).</li>
<li class="text-white/70 text-sm">Secure storage practices for data at rest.</li>
<li class="text-white/70 text-sm">Access controls that limit who within our organisation can view your personal information.</li>
<li class="text-white/70 text-sm">Regular reviews of our security practices.</li>
</ul>
<h3 id="how-long-we-keep-your-data" class="text-lg font-bold text-white mt-8 mb-3">How Long We Keep Your Data</h3>
<p class="text-white/70 text-sm leading-relaxed mb-4">We retain your personal information only for as long as necessary to provide our services and meet our legal obligations. If you delete your account, we will remove or anonymise your data within a reasonable timeframe, unless we are required by law to retain it.</p>
<blockquote class="border-l-2 border-[#3b82f6] pl-4 my-4 text-white/50 italic text-sm"><strong class="text-white font-semibold">Please note:</strong> No method of data transmission or storage is 100% secure. While we do our best to protect your information, we cannot guarantee absolute security.</blockquote>
<hr class="border-white/10 my-6"/>
<h2 id="4-third-party-services" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">4. Third-Party Services</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">To operate ChatAI effectively, <strong class="text-white font-semibold">KangaBlue.au</strong> may share certain information with trusted third-party service providers. These may include:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">AI and cloud computing providers</strong> — to power the chat functionality and host the app.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Analytics providers</strong> — to help us understand how the app is used.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Customer support tools</strong> — to manage and respond to your enquiries.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Authentication services</strong> — to securely verify your identity when you log in.</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">These third parties are only permitted to use your information to perform services on our behalf and are required to keep your data confidential. We do not authorise them to use your data for their own independent purposes.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">We may also disclose your information if required to do so by law, or to protect the rights, property, or safety of <strong class="text-white font-semibold">KangaBlue.au</strong>, our users, or the public.</p>
<hr class="border-white/10 my-6"/>
<h2 id="5-children-s-privacy" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">5. Children's Privacy</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">ChatAI is not intended for use by children under the age of <strong class="text-white font-semibold">13 years</strong> (or a higher age if required by the laws of your country).</p>
<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">KangaBlue.au</strong> does not knowingly collect personal information from children. If we become aware that a child under the applicable minimum age has provided us with personal information, we will take prompt steps to delete that information from our systems.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">If you are a parent or guardian and believe your child has used ChatAI or provided us with their personal information without your consent, please contact us immediately at <strong class="text-white font-semibold">skippy@kangablue.au</strong>.</p>
<hr class="border-white/10 my-6"/>
<h2 id="6-your-rights" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">6. Your Rights</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">Depending on where you live, you may have certain rights regarding your personal information. These may include:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">The right to access</strong> — you can request a copy of the personal information we hold about you.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">The right to correction</strong> — you can ask us to correct any inaccurate or incomplete information.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">The right to deletion</strong> — you can request that we delete your personal information, subject to certain legal exceptions.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">The right to data portability</strong> — you may be able to request your data in a structured, machine-readable format.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">The right to withdraw consent</strong> — where we rely on your consent to process your data, you can withdraw it at any time.</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">The right to object</strong> — you may object to certain types of data processing in some circumstances.</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">To exercise any of these rights, please contact us at <strong class="text-white font-semibold">skippy@kangablue.au</strong>. We will respond to your request within a reasonable timeframe and in accordance with applicable law.</p>
<hr class="border-white/10 my-6"/>
<h2 id="7-contact-information" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">7. Contact Information</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4">If you have any questions, concerns, or requests regarding this Privacy Policy or the way <strong class="text-white font-semibold">KangaBlue.au</strong> handles your personal information, please get in touch with us:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Company:</strong> KangaBlue.au</li>
<li class="text-white/70 text-sm"><strong class="text-white font-semibold">Email:</strong> skippy@kangablue.au</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">We are happy to help and will do our best to respond promptly.</p>
<hr class="border-white/10 my-6"/>
<h2 id="8-changes-to-this-policy" class="text-xl font-bold text-white mt-10 mb-4 pb-2 border-b border-white/10">8. Changes to This Policy</h2>
<p class="text-white/70 text-sm leading-relaxed mb-4"><strong class="text-white font-semibold">KangaBlue.au</strong> may update this Privacy Policy from time to time to reflect changes in our practices, technology, or legal requirements.</p>
<p class="text-white/70 text-sm leading-relaxed mb-4">When we make changes, we will:</p>
<ul class="list-disc pl-6 mb-4 space-y-1">
<li class="text-white/70 text-sm">Update the <strong class="text-white font-semibold">"Last updated"</strong> date at the top of this policy.</li>
<li class="text-white/70 text-sm">Notify you of significant changes through the app or by email where appropriate.</li>
</ul>
<p class="text-white/70 text-sm leading-relaxed mb-4">We encourage you to review this policy periodically to stay informed about how we are protecting your information. Your continued use of ChatAI after any changes are posted means you accept the updated policy.</p>
<hr class="border-white/10 my-6"/>
<p class="text-white/70 text-sm leading-relaxed mb-4"><em>This Privacy Policy was prepared by <strong class="text-white font-semibold">KangaBlue.au</strong> and applies to the ChatAI application.</em></p>` }} />
    </main>
  );
}
