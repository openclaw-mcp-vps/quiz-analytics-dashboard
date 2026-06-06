import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QuizAnalytics – Analytics for Online Course Quiz Performance",
  description: "Identify learning gaps and improve student outcomes with detailed quiz analytics for your online courses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8bcba21e-924e-45e0-8151-c244792c5a3f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
