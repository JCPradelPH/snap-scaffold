import type { Metadata } from "next";
import { ThemeRegistry } from "../theme/ThemeRegistry";
import "../styles/globals.css";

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

