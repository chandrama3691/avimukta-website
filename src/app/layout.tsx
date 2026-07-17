import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Avimukta | Pure Varanasi Immersion",
  description: "Curated experiential journeys through Kashi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}