import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Inno-Mation | Gagnez 5h/semaine avec 10 actions simples",
    description: "Checklist gratuite pour les dirigeants de TPE/PME. Identifiez les tâches à automatiser et reprenez le contrôle sur votre agenda.",
    openGraph: {
        title: "Inno-Mation | Gagnez 5h/semaine",
        description: "Checklist gratuite pour les dirigeants de TPE/PME",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
