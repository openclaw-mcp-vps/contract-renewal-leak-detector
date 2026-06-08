import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contract Renewal Leak Detector — Never Miss a Renewal Deadline",
  description: "AI-powered contract scanning that extracts renewal dates and sends automated alerts before you lose money on auto-renewals."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="74e1598a-d64c-4490-89a3-b894a1a0b877"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
