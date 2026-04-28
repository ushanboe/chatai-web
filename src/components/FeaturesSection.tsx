"use client";

import ScreenshotSlot from "./ScreenshotSlot";
import { motion } from "framer-motion";
import {
  Users,
  ImageIcon,
  PenLine,
  Globe,
  BookOpen,
  FileText,
} from "lucide-react";

const features = [
  {
    title: "Character Chat",
    accent: "#f73b3b",
    icon: Users,
    description:
      "Character Chat lets you have AI-powered conversations with persona-driven characters, including historical figures and business leaders. The AI adopts the personality, communication style, and knowledge context of the chosen character to deliver an immersive roleplay experience. You type your messages and the AI responds in character, maintaining a consistent persona throughout the conversation. This feature is designed for both entertainment and educational exploration, letting you engage with figures from history or industry in a dynamic dialogue format. Chat history is preserved so you can revisit and continue conversations at any time.",
    useCase:
      "A high school student preparing for a history exam wants to better understand Abraham Lincoln's views on leadership and democracy. She opens Character Chat, selects the Lincoln persona, and asks him questions directly — receiving contextual, in-character responses that make the material more engaging and memorable than reading a textbook.",
    screenshot:
      "Screenshot: An active Character Chat conversation screen showing a user message and an AI response styled as a historical figure, with the character's name and avatar displayed at the top.",
  },
  {
    title: "Image Generation",
    accent: "#6366f1",
    icon: ImageIcon,
    description:
      "Image Generation allows you to create AI-generated images directly within the ChatAI app by entering a text prompt describing what you want to see. The AI interprets your description and produces a visual output based on the prompt you provide. This feature is accessible without switching to a separate app, keeping your creative workflow in one place. You can use it to generate concept art, illustrative visuals, or creative imagery for personal projects. Generated images can be saved or used alongside other ChatAI tools for a combined creative experience.",
    useCase:
      "A blogger writing about futuristic cities wants a custom header image for her article but has no design budget. She opens Image Generation in ChatAI, types a detailed prompt describing a neon-lit skyline at dusk, and receives an AI-generated image she can use to visually enhance her post.",
    screenshot:
      "Screenshot: The Image Generation screen showing a text prompt input field at the bottom and a freshly generated AI image displayed prominently in the center of the screen.",
  },
  {
    title: "Text Writing Assistant",
    accent: "#8b5cf6",
    icon: PenLine,
    description:
      "The Text Writing Assistant is an AI-powered tool that helps you draft, refine, and improve written content. You provide a topic, a draft, or a set of instructions, and the AI generates or enhances text to match your needs. It can assist with a wide range of writing tasks including emails, essays, social media posts, creative writing, and professional documents. The assistant responds to your specific instructions, allowing you to iterate and adjust the output through follow-up prompts. This makes it a flexible tool for both starting from scratch and polishing existing content.",
    useCase:
      "A small business owner needs to write a professional follow-up email after a client meeting but struggles to find the right tone. He opens the Text Writing Assistant, describes the context and key points he wants to include, and receives a polished draft he can send with minor edits — saving him significant time and effort.",
    screenshot:
      "Screenshot: The Text Writing Assistant interface showing a user's writing prompt at the top and a multi-paragraph AI-generated text response below, with an input field at the bottom for follow-up instructions.",
  },
  {
    title: "Web Search",
    accent: "#06b6d4",
    icon: Globe,
    description:
      "The Web Search feature integrates internet search capabilities directly into ChatAI, allowing the AI to retrieve and present current information from the web within your conversation. Instead of switching between apps, you can ask questions that require up-to-date data and receive AI-processed results in a readable format. This extends the AI's knowledge beyond its training data, making it useful for queries about recent events, current prices, news, or other time-sensitive topics. Results are surfaced within the chat interface, keeping your workflow seamless. This feature requires an active internet connection to fetch live web data.",
    useCase:
      "A freelance journalist is researching a breaking news story and needs quick background facts. She uses ChatAI's Web Search to ask about recent developments on the topic and receives a concise AI-summarized response drawing on current web sources — without leaving the app to manually browse multiple pages.",
    screenshot:
      "Screenshot: A chat screen showing a user's search query followed by an AI response that includes web-sourced information, with visual indicators showing that web search was used.",
  },
  {
    title: "Language Learning",
    accent: "#10b981",
    icon: BookOpen,
    description:
      "The Language Learning feature provides an AI-powered tutor experience to help you study and practice foreign languages. The AI acts as an interactive tutor, engaging you in conversation, correcting mistakes, explaining grammar rules, and building vocabulary in a conversational format. You can practice writing in your target language and receive real-time feedback and explanations from the AI. This feature supports a self-paced learning approach where you guide the session based on what you want to focus on. It is suitable for learners at various stages who want conversational practice and guided instruction.",
    useCase:
      "A professional planning a business trip to Japan wants to practice conversational Japanese before she travels. She opens the Language Learning tutor in ChatAI, asks to practice ordering food in Japanese, and the AI walks her through vocabulary, corrects her phrasing, and engages her in a simulated dialogue — all within the app.",
    screenshot:
      "Screenshot: The Language Learning tutor chat screen showing a bilingual exchange between the user and the AI tutor, with corrections and explanations highlighted in the AI's responses.",
  },
  {
    title: "Smart Summary",
    accent: "#f59e0b",
    icon: FileText,
    description:
      "Smart Summary is an AI-powered tool that condenses long pieces of text into clear, concise summaries. You paste or input the content you want summarized — such as an article, document, report, or lengthy message — and the AI extracts the key points and presents them in a shorter, digestible format. This feature is designed to save time when dealing with large volumes of text by letting the AI do the reading and distillation for you. The output is a structured summary that captures the essential information from the source material. It is useful for research, staying informed, and processing documents quickly.",
    useCase:
      "A product manager receives a lengthy research report before a strategy meeting and has limited time to read it in full. He pastes the report into Smart Summary, and within moments the AI returns a concise breakdown of the key findings and recommendations — giving him the insight he needs to contribute meaningfully to the discussion.",
    screenshot:
      "Screenshot: The Smart Summary screen showing a large block of pasted input text on one side and a clean, bulleted AI-generated summary displayed below or alongside it.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative w-full bg-black py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/60">
            Features
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Everything you need,{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              all in one place
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/50">
            ChatAI brings together a powerful suite of AI tools so you can
            create, learn, search, and communicate without ever leaving the app.
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, __idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06]"
              >
                {/* Coloured top accent bar */}
                <div
                  className="h-1 w-full flex-shrink-0"
                  style={{ backgroundColor: feature.accent }}
                />

                <div className="flex flex-1 flex-col p-6">
                  {/* Icon + Title */}
                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: `${feature.accent}1a`,
                        border: `1px solid ${feature.accent}33`,
                      }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: feature.accent }}
                        strokeWidth={1.75}
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-white">
                      {feature.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mb-5 text-sm leading-relaxed text-white/55">
                    {feature.description}
                  </p>

                  {/* Screenshot placeholder */}
                  <ScreenshotSlot slot={`feature-${__idx}-card`} label={`Feature ${__idx + 1} screenshot`} />

                  {/* Use Case */}
                  <div
                    className="mt-auto rounded-xl p-4"
                    style={{
                      backgroundColor: `${feature.accent}0d`,
                      border: `1px solid ${feature.accent}22`,
                    }}
                  >
                    <p
                      className="mb-1.5 text-xs font-semibold uppercase tracking-widest"
                      style={{ color: feature.accent }}
                    >
                      Use Case
                    </p>
                    <p className="text-sm leading-relaxed text-white/60">
                      {feature.useCase}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}