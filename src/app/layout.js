import { Inter } from "next/font/google";
import "./globals.css";

/*
 * Root layout: wraps EVERY page. Next.js puts each page.js inside {children} here.
 * It only sets up the <html> tag, the font and the global CSS; the sidebar is in AppShell.
 */

// The FlowOui font. Next downloads it at build time and exposes it as the CSS variable
// --font-inter, which tokens.css uses in --font-sans.
const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

// The browser tab title and description for search engines
export const metadata = {
    title: "FlowOui",
    description: "Your visa application, step by step.",
};

export default function RootLayout({ children }) {
    return (
        // suppressHydrationWarning: browser extensions (e.g. QuillBot, Grammarly) add their own
        // attributes to <html> before React loads, which React would report as a mismatch.
        // It only affects this one tag's attributes, not the page inside it.
        <html lang="en" className={inter.variable} suppressHydrationWarning>
            <body>{children}</body>
        </html>
    );
}
