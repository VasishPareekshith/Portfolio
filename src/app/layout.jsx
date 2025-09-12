import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Navigation from "@/components/Navigation";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Vasish Pareekshith S S - Full Stack Developer",
  description: "Portfolio of Vasish Pareekshith S S - Full Stack Developer specializing in React, Node.js, and Cloud Technologies",
  keywords: ["portfolio", "developer", "full stack", "react", "node.js", "typescript"],
  authors: [{ name: "Vasish Pareekshith S S" }],
  openGraph: {
    title: "Vasish Pareekshith S S - Full Stack Developer",
    description: "Portfolio of Vasish Pareekshith S S - Full Stack Developer",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 overflow-x-hidden`}
      >
        <ThemeProvider>
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
