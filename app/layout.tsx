import { ThemeRegistry } from "@/presentation/theme/ThemeRegistry";
import type { Metadata } from "next";
import "@/presentation/styles/globals.css";

export const metadata: Metadata = {
  title: "Clean Architecture App",
  description: "Next.js app with Clean Architecture",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
