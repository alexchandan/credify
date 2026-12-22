import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { TopProgressBar } from "@/components/ui/TopProgressBar";
import {
  AUTH_USER_SNAPSHOT_COOKIE,
  decodeAuthUserSnapshot,
} from "@/lib/authUserSnapshot";

const themeScript = [
  "(() => {",
  "try {",
  'const storedTheme = localStorage.getItem("credify-theme");',
  "const isDark = storedTheme",
  '  ? storedTheme === "dark"',
  '  : window.matchMedia("(prefers-color-scheme: dark)").matches;',
  'document.documentElement.classList.toggle("dark", isDark);',
  'document.documentElement.style.colorScheme = isDark ? "dark" : "light";',
  "const themeMeta = document.querySelector('meta[name=\"theme-color\"]');",
  'if (themeMeta) themeMeta.setAttribute("content", isDark ? "#191D17" : "#F6F5EF");',
  "} catch {}",
  "})();",
].join("");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F5EF" },
    { media: "(prefers-color-scheme: dark)", color: "#191D17" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Credify | Recruitment & job discovery",
    template: "%s | Credify",
  },
  description:
    "Discover published opportunities, review company profiles, and manage applications on Credify.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialUser = decodeAuthUserSnapshot(
    cookieStore.get(AUTH_USER_SNAPSHOT_COOKIE)?.value,
  );

  return (
    <html lang="en-IN" suppressHydrationWarning className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-background text-foreground relative min-h-full">
        <TopProgressBar />
        <AuthProvider initialUser={initialUser}>{children}</AuthProvider>
      </body>
    </html>
  );
}
