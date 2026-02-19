import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agent Queue",
  description: "Personal task queue from pasted prompts"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
