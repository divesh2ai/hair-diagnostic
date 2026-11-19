import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Fraunces,
  Noto_Sans_Devanagari,
  Noto_Sans_Gurmukhi,
  Noto_Sans_Telugu,
  Plus_Jakarta_Sans,
  Inter,
  DM_Serif_Display,
} from "next/font/google";
import { Toaster } from "@/components/ui/toast";
import { AssistantCompanionProvider } from "@/components/assistant/AssistantCompanion";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Editorial display serif for the immersive patient-education narrative.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  // Italic is used for clinician names on the clinic landing page.
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Display accent for the Doctor workspace. Loaded here because next/font must
// run at the root, but APPLIED only inside the scoped doctor token layer
// (styles/doctor-tokens.css) — no other surface changes typeface because this
// exists. Used sparingly: the leading clinical headline.
const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Devanagari coverage for the Hindi patient assessment. None of the fonts above
// ship Devanagari glyphs, so without this the browser silently falls back to a
// system face (Nirmala UI / Noto) with different metrics and inconsistent
// matra rendering. Appended *after* the Latin faces in every stack (see
// globals.css) so Latin text keeps its existing typography and only Devanagari
// codepoints fall through to this face.
const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Gurmukhi coverage for the Punjabi patient assessment. Punjabi is written in
// Gurmukhi, a different Unicode block from Devanagari, so the Hindi/Marathi
// face above does not cover it — without this, Punjabi silently falls back to a
// system face (Raavi / Nirmala UI) with inconsistent matra placement. Appended
// *after* the Latin + Devanagari faces in every stack (see globals.css) so only
// Gurmukhi codepoints fall through to it.
const notoGurmukhi = Noto_Sans_Gurmukhi({
  variable: "--font-gurmukhi",
  subsets: ["gurmukhi", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Telugu coverage for the Telugu patient assessment. Telugu is its own Unicode
// block with heavy use of conjuncts and vowel signs, so correct glyph shaping
// matters; relying on the OS fallback (Gautami / Noto) leaves rendering
// inconsistent across devices. Appended after the other faces so only Telugu
// codepoints resolve to it.
const notoTelugu = Noto_Sans_Telugu({
  variable: "--font-telugu",
  subsets: ["telugu", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HairOS — AI Hair & Scalp Healthcare",
  description: "Clinical assessment, AI orchestration, and personalized recovery reports.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${jakarta.variable} ${inter.variable} ${dmSerifDisplay.variable} ${notoDevanagari.variable} ${notoGurmukhi.variable} ${notoTelugu.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AssistantCompanionProvider>
          {children}
          <Toaster />
        </AssistantCompanionProvider>
      </body>
    </html>
  );
}
