import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../theme.css";

export const metadata: Metadata = {
  title: "Abdul Rehman — Backend & AI Engineer",
  description:
    "Backend & AI Engineer building real-time voice AI agents, multi-tenant SaaS, and fintech platforms.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
