import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus-jakarta" });

export const metadata: Metadata = {
  title: {
    default: "LinguaLearn - Islamic Studies Academy",
    template: "%s | LinguaLearn",
  },
  description:
    "Discover Islamic knowledge and strengthen your Deen. Structured courses in Aqeedah, Fiqh, Arabic, Tajweed, Hadith, Tafsir, Seerah and more with video lectures, proctored exams, and verified certificates.",
  keywords: [
    "Islamic studies",
    "online academy",
    "Quran",
    "Arabic",
    "Aqeedah",
    "Fiqh",
    "Tajweed",
    "Hadith",
    "Tafsir",
    "Seerah",
    "Islamic education",
    "online learning",
  ],
  openGraph: {
    title: "LinguaLearn - Islamic Studies Academy",
    description:
      "Structured online courses in Islamic sciences with video lectures, proctored exams, and verified certificates.",
    type: "website",
    locale: "en_US",
    siteName: "LinguaLearn",
  },
  twitter: {
    card: "summary_large_image",
    title: "LinguaLearn - Islamic Studies Academy",
    description:
      "Structured online courses in Islamic sciences with video lectures, proctored exams, and verified certificates.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.className} ${plusJakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
