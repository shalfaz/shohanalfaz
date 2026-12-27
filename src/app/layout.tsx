import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Shohan Hossain Alfaz | Junior Software Engineer",
  description:
    "Portfolio of Shohan Hossain Alfaz, a junior software engineer building responsive React.js, Next.js, and TypeScript applications.",
  icons: {
    icon: "/images/shohanalfaz_favicon.jpg",
    shortcut: "/images/shohanalfaz_favicon.jpg",
    apple: "/images/shohanalfaz_favicon.jpg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="day" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('portfolio-theme');var themes=['day','night','ocean','sunset','forest'];document.documentElement.dataset.theme=themes.indexOf(t)!==-1?t:'day'}catch(e){document.documentElement.dataset.theme='day'}` }} />
      </head>
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
