import type { Metadata } from "next";
import "./globals.css";
import { Inter, JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-inter'});

const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "Ace Randyll Sabando | Developer Portfolio",
  description: "Education, GitHub activity, and contact information for Ace Randyll Sabando, an IT student seeking a 486-hour software development internship.",
};

// Apply the saved choice before paint on every route.
const themeScript = `
  (() => {
    function applyTheme() {
      let saved;
      try { saved = localStorage.getItem("portfolio-theme"); }
      catch { return document.documentElement.classList.add("dark"); }
      document.documentElement.classList.toggle("dark",
        saved !== "light");
    }
    applyTheme();
    window.addEventListener("storage", event => {
      if (event.key === "portfolio-theme" || event.key === null) applyTheme();
    });
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning className={cn("dark font-sans", inter.variable, jetBrainsMono.variable)}><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body>{children}</body></html>;
}
