import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kenny Antonio | Développeur Full-Stack",
  description:
    "Portfolio de Kenny Antonio, développeur Full-Stack spécialisé en React, Next.js et Node.js.",
  keywords: [
    "Développeur Full Stack",
    "React",
    "Next.js",
    "Portfolio développeur",
    "Stage informatique",
    "Alternance informatique",
  ],
  authors: [{ name: "Kenny Antonio" }],
  openGraph: {
    title: "Kenny Antonio | Portfolio",
    description:
      "Découvrez mes projets, compétences et contactez-moi pour une collaboration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
