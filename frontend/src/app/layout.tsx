import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ResumeAI — AI-Powered ATS Resume Analyzer",
  description:
    "Analyze your resume against job descriptions with AI. Get instant ATS compatibility scores, skill gap analysis, and actionable feedback powered by Gemini.",
  keywords: [
    "resume analyzer",
    "ATS score",
    "resume checker",
    "AI resume",
    "job match",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
